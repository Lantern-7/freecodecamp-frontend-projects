import { describe, expect, it, vi } from 'vitest';
import {
  LINE_COORDINATES,
  WINNING_LINES,
  formatMoveCoord,
  getAvailableMoves,
  getBestMove,
  getOpponent,
  getWinnerInfo,
  isBoardFull,
  isGameOver,
  minimax,
} from '../utils/gameLogic';

describe('gameLogic pure helpers', () => {
  it('defines 8 winning lines paired 1-to-1 with normalized SVG coordinates', () => {
    expect(WINNING_LINES).toHaveLength(8);
    expect(LINE_COORDINATES).toHaveLength(8);

    for (const coords of LINE_COORDINATES) {
      expect(coords.x1).toBeGreaterThanOrEqual(0);
      expect(coords.x1).toBeLessThanOrEqual(100);
      expect(coords.y1).toBeGreaterThanOrEqual(0);
      expect(coords.y1).toBeLessThanOrEqual(100);
      expect(coords.x2).toBeGreaterThanOrEqual(0);
      expect(coords.x2).toBeLessThanOrEqual(100);
      expect(coords.y2).toBeGreaterThanOrEqual(0);
      expect(coords.y2).toBeLessThanOrEqual(100);
    }
  });

  it('returns the opposing player mark', () => {
    expect(getOpponent('X')).toBe('O');
    expect(getOpponent('O')).toBe('X');
  });

  it('detects winners across all 8 winning lines with matching lineIndex', () => {
    WINNING_LINES.forEach(([a, b, c], expectedIndex) => {
      const board = Array(9).fill(null);
      board[a] = 'X';
      board[b] = 'X';
      board[c] = 'X';

      const info = getWinnerInfo(board);
      expect(info).toEqual({
        winner: 'X',
        line: [a, b, c],
        lineIndex: expectedIndex,
      });
    });

    const oWinBoard = [
      'X', 'O', 'X',
      null, 'O', 'X',
      null, 'O', null,
    ];
    expect(getWinnerInfo(oWinBoard)).toEqual({
      winner: 'O',
      line: [1, 4, 7],
      lineIndex: 4,
    });
  });

  it('returns null when there is no winner', () => {
    const emptyBoard = Array(9).fill(null);
    const drawBoard = [
      'X', 'O', 'X',
      'X', 'O', 'O',
      'O', 'X', 'X',
    ];

    expect(getWinnerInfo(emptyBoard)).toBeNull();
    expect(getWinnerInfo(drawBoard)).toBeNull();
  });

  it('detects full boards, draws, and game-over states accurately', () => {
    const drawBoard = [
      'X', 'O', 'X',
      'X', 'O', 'O',
      'O', 'X', 'X',
    ];
    expect(getAvailableMoves(drawBoard)).toEqual([]);
    expect(isBoardFull(drawBoard)).toBe(true);
    expect(isGameOver(drawBoard)).toBe(true);

    const inProgress = [
      'X', null, 'O',
      null, 'X', null,
      null, null, null,
    ];
    expect(getAvailableMoves(inProgress)).toEqual([1, 3, 5, 6, 7, 8]);
    expect(isBoardFull(inProgress)).toBe(false);
    expect(isGameOver(inProgress)).toBe(false);
  });

  it('formats cell indices into R1·C1 through R3·C3 coordinates', () => {
    expect(formatMoveCoord(0)).toBe('R1·C1');
    expect(formatMoveCoord(4)).toBe('R2·C2');
    expect(formatMoveCoord(8)).toBe('R3·C3');
    expect(formatMoveCoord(-1)).toBe('');
    expect(formatMoveCoord(9)).toBe('');
  });
});

describe('Alpha-Beta Minimax and getBestMove', () => {
  it('takes an immediate winning move when available', () => {
    // O can win immediately at index 8 (bottom-right diagonal 0, 4, 8)
    const board = [
      'O', 'X', 'X',
      null, 'O', null,
      'X', null, null,
    ];

    expect(getBestMove(board, 'O', 'hard')).toBe(8);
  });

  it('blocks an immediate opponent winning threat', () => {
    // X threatens win at index 2 (top row 0, 1, 2)
    const board = [
      'X', 'X', null,
      'O', null, null,
      null, null, null,
    ];

    expect(getBestMove(board, 'O', 'hard')).toBe(2);
  });

  it('prefers faster wins (higher depth-adjusted score) over slower wins', () => {
    // X wins immediately at index 2 (depth 0 -> score 10),
    // while index 6 only sets up a later win
    const board = [
      'X', 'X', null,
      'O', 'O', null,
      null, null, null,
    ];

    const scoreImmediateWin = minimax([...board.slice(0, 2), 'X', ...board.slice(3)], 0, false, 'X', 'O');
    expect(scoreImmediateWin).toBe(10);
    expect(getBestMove(board, 'X', 'hard')).toBe(2);
  });

  it('returns -1 when no moves remain', () => {
    const fullBoard = [
      'X', 'O', 'X',
      'X', 'O', 'O',
      'O', 'X', 'X',
    ];
    expect(getBestMove(fullBoard, 'X', 'hard')).toBe(-1);
  });

  it('supports easy and medium difficulty modes', () => {
    const board = [
      'X', null, null,
      null, 'O', null,
      null, null, null,
    ];

    const randomSpy = vi.spyOn(Math, 'random');
    randomSpy.mockReturnValue(0); // Picks first available move in easy mode
    expect(getBestMove(board, 'O', 'easy')).toBe(1);

    // Medium mode with Math.random() < 0.45 takes the random move (index 1)
    randomSpy.mockReturnValue(0.1);
    expect(getBestMove(board, 'O', 'medium')).toBe(1);

    randomSpy.mockRestore();
  });

  it('computes optimal Bolt (3-piece) moves by accounting for piece expiration', () => {
    // O has 3 pieces at [3, 4, 8]; placing at 5 removes 3 and wins? No, 3+4+5 would lose 3!
    // Instead, O at [1, 4, 6] with 7 empty: placing at 7 removes 1, keeping [4, 6, 7] (not a win),
    // while O at [0, 3, 4] with 5 empty: placing at 5 removes 0, leaving [3, 4, 5] -> immediate win!
    const board = [
      'O', 'X', 'X',
      'O', 'O', null,
      null, null, 'X',
    ];
    const queues = {
      X: [1, 2, 8],
      O: [0, 3, 4],
    };

    expect(getBestMove(board, 'O', 'hard', { variant: 'bolt', queues })).toBe(5);
  });
});