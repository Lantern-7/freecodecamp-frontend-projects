import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('App integration', () => {
  afterEach(() => {
    vi.useRealTimers();
    window.localStorage.clear();
  });

  it('toggles theme between light and dark and persists to localStorage', () => {
    render(<App />);

    const themeButton = screen.getByRole('button', { name: /switch to dark theme/i });
    fireEvent.click(themeButton);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(window.localStorage.getItem('ttt-theme')).toBe('dark');

    const lightButton = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(lightButton);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    expect(window.localStorage.getItem('ttt-theme')).toBe('light');
  });

  it('toggles sound preference and persists to localStorage', () => {
    render(<App />);

    const soundButton = screen.getByRole('button', { name: /enable sound effects/i });
    fireEvent.click(soundButton);

    expect(soundButton).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem('ttt-sound')).toBe('true');
  });

  it('reveals AI difficulty and side selectors on the setup overview screen', () => {
    render(<App />);

    expect(screen.getByText(/choose your rules & opponent/i)).toBeInTheDocument();
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
    expect(screen.queryByText(/difficulty/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /vs computer/i }));

    expect(screen.getByText(/difficulty/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /unbeatable/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /play as o \(2nd\)/i })).toBeInTheDocument();
  });

  it('navigates from setup to board, opens scoreboard modal on win, and supports Play Again / Change Settings', () => {
    vi.useFakeTimers();
    const { container } = render(<App />);

    // 1. Setup screen -> click Continue to Game
    fireEvent.click(screen.getByRole('button', { name: /continue to game/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const squares = screen.getAllByRole('gridcell');
    // X wins top row: 0, 3, 1, 4, 2
    fireEvent.click(squares[0]);
    fireEvent.click(squares[3]);
    fireEvent.click(squares[1]);
    fireEvent.click(squares[4]);
    fireEvent.click(squares[2]);

    expect(container.querySelector('.winner-message')).toHaveTextContent('Winner: X');

    // Scoreboard modal opens after 650ms animation delay
    act(() => {
      vi.advanceTimersByTime(650);
    });

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByLabelText(/streak and win-rate stats/i)).toHaveTextContent('100%');
    expect(JSON.parse(window.localStorage.getItem('ttt-scores'))).toEqual({
      X: 1,
      O: 0,
      draw: 0,
    });
    expect(JSON.parse(window.localStorage.getItem('ttt-streaks'))).toEqual({
      current: 1,
      best: 1,
      lastWinner: 'X',
    });

    // Clear scoreboard inside modal
    fireEvent.click(screen.getByRole('button', { name: /clear scoreboard/i }));
    expect(JSON.parse(window.localStorage.getItem('ttt-scores'))).toEqual({
      X: 0,
      O: 0,
      draw: 0,
    });

    // Play Again resets the board and closes the modal
    fireEvent.click(screen.getByRole('button', { name: /play again/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    screen.getAllByRole('gridcell').forEach((sq) => expect(sq).toHaveTextContent(''));

    // Change Settings returns to Overview screen
    fireEvent.click(screen.getByRole('button', { name: /change settings/i }));
    expect(screen.getByText(/choose your rules & opponent/i)).toBeInTheDocument();
  });
});
