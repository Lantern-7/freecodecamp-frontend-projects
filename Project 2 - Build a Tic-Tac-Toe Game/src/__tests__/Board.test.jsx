import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Board } from '../components/Board';

function getSquares() {
  return screen.getAllByRole('gridcell');
}

describe('Board component', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the freeCodeCamp board contract with 9 squares and a reset button', () => {
    const { container } = render(<Board />);

    expect(container.querySelector('.board')).toBeInTheDocument();
    const squares = container.querySelectorAll('.square');
    expect(squares).toHaveLength(9);
    squares.forEach((sq) => expect(sq).toHaveTextContent(''));

    const resetButton = container.querySelector('#reset');
    expect(resetButton).toBeInTheDocument();
    expect(resetButton).toHaveTextContent(/reset/i);
  });

  it('alternates X and O turns, detects an X win, and fires onGameEnd once', () => {
    const onGameEnd = vi.fn();
    const { container } = render(<Board onGameEnd={onGameEnd} />);
    const squares = getSquares();

    // X: 0, O: 3, X: 1, O: 4, X: 2 (top row win)
    fireEvent.click(squares[0]);
    fireEvent.click(squares[3]);
    fireEvent.click(squares[1]);
    fireEvent.click(squares[4]);
    fireEvent.click(squares[2]);

    const winnerMsg = container.querySelector('.winner-message');
    expect(winnerMsg).toHaveTextContent('Winner: X');
    expect(onGameEnd).toHaveBeenCalledTimes(1);
    expect(onGameEnd).toHaveBeenCalledWith({
      outcome: 'X',
      line: [0, 1, 2],
    });
  });

  it('outputs "Winner: None" on a full-board draw and disables Undo once finished', () => {
    const onGameEnd = vi.fn();
    const { container } = render(<Board onGameEnd={onGameEnd} />);
    const squares = getSquares();

    // Draw sequence:
    // X(0), O(1), X(2), O(4), X(3), O(5), X(7), O(6), X(8)
    // Board:
    // X O X
    // X O O
    // O X X
    const sequence = [0, 1, 2, 4, 3, 5, 7, 6, 8];
    sequence.forEach((idx) => fireEvent.click(squares[idx]));

    expect(container.querySelector('.winner-message')).toHaveTextContent('Winner: None');
    expect(onGameEnd).toHaveBeenCalledTimes(1);
    expect(onGameEnd).toHaveBeenCalledWith({
      outcome: 'draw',
      line: null,
    });

    const undoButton = screen.getByRole('button', { name: /undo/i });
    expect(undoButton).toBeDisabled();
  });

  it('resets the board, clears marks, and resets winner message when #reset is clicked', () => {
    const { container } = render(<Board />);
    const squares = getSquares();

    fireEvent.click(squares[0]);
    fireEvent.click(squares[1]);
    expect(squares[0]).toHaveTextContent('X');
    expect(squares[1]).toHaveTextContent('O');

    const resetButton = container.querySelector('#reset');
    fireEvent.click(resetButton);

    getSquares().forEach((sq) => expect(sq).toHaveTextContent(''));
    expect(container.querySelector('.winner-message')).toHaveTextContent('');
  });

  it('supports time-travel move inspection and branching from an earlier move', () => {
    render(<Board />);
    const squares = getSquares();

    fireEvent.click(squares[0]); // Move #1: X @ R1·C1
    fireEvent.click(squares[4]); // Move #2: O @ R2·C2

    const historyPanel = screen.getByLabelText(/move history/i);
    const step1Button = within(historyPanel).getByRole('button', { name: /#1 · X @ R1·C1/i });
    fireEvent.click(step1Button);

    expect(screen.getByText(/inspecting move #1 of 2/i)).toBeInTheDocument();
    expect(getSquares()[4]).toHaveTextContent('');

    const branchButton = screen.getByRole('button', { name: /play from move #1/i });
    fireEvent.click(branchButton);

    // Next move after branching from #1 should be O
    fireEvent.click(getSquares()[1]);
    expect(getSquares()[1]).toHaveTextContent('O');
  });

  it('schedules an AI move after 520ms when human plays O in AI mode', async () => {
    vi.useFakeTimers();
    render(<Board mode="ai" difficulty="hard" humanMark="O" />);

    // X (AI) moves first after 520ms delay
    await act(async () => {
      vi.advanceTimersByTime(520);
    });

    const squaresAfterAi = getSquares();
    const xCount = squaresAfterAi.filter((sq) => sq.textContent === 'X').length;
    expect(xCount).toBe(1);
  });

  it('supports keyboard shortcuts 1-9, Z to undo, and R to reset', async () => {
    const user = userEvent.setup();
    render(<Board />);

    // Press '1' -> places X in square 0
    await user.keyboard('1');
    expect(getSquares()[0]).toHaveTextContent('X');

    // Press '2' -> places O in square 1
    await user.keyboard('2');
    expect(getSquares()[1]).toHaveTextContent('O');

    // Press 'z' -> undoes square 1
    await user.keyboard('z');
    expect(getSquares()[1]).toHaveTextContent('');

    // Press 'r' -> resets entire board
    await user.keyboard('r');
    expect(getSquares()[0]).toHaveTextContent('');
  });

  it('enforces Bolt (3-piece) mode by expiring and removing the oldest mark on the 4th move', () => {
    render(<Board variant="bolt" />);
    const squares = getSquares();

    // X: 0, O: 1, X: 4, O: 2, X: 6, O: 3 -> now X has 3 pieces [0, 4, 6] and it is X's turn
    [0, 1, 4, 2, 6, 3].forEach((idx) => fireEvent.click(squares[idx]));

    // Square 0 (X's oldest piece) should be marked as expiring
    expect(squares[0]).toHaveClass('is-expiring');

    // X places 4th piece at index 8 -> square 0 vanishes, leaving X at [4, 6, 8]
    fireEvent.click(squares[8]);
    expect(squares[0]).toHaveTextContent('');
    expect(squares[8]).toHaveTextContent('X');
  });
});