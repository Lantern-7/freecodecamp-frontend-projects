import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('App integration', () => {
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

  it('updates scoreboard on a win, persists scores, and clears them on demand', () => {
    const { container } = render(<App />);
    const squares = screen.getAllByRole('gridcell');

    // X wins top row: 0, 3, 1, 4, 2
    fireEvent.click(squares[0]);
    fireEvent.click(squares[3]);
    fireEvent.click(squares[1]);
    fireEvent.click(squares[4]);
    fireEvent.click(squares[2]);

    expect(container.querySelector('.winner-message')).toHaveTextContent('Winner: X');

    const scoreboard = screen.getByLabelText(/match scoreboard/i);
    expect(scoreboard).toHaveTextContent('1');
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

    const clearButton = screen.getByRole('button', { name: /clear scoreboard/i });
    fireEvent.click(clearButton);

    expect(JSON.parse(window.localStorage.getItem('ttt-scores'))).toEqual({
      X: 0,
      O: 0,
      draw: 0,
    });
    expect(JSON.parse(window.localStorage.getItem('ttt-streaks'))).toEqual({
      current: 0,
      best: 0,
      lastWinner: null,
    });
  });

  it('reveals AI difficulty and side selectors when switching to vs Computer', () => {
    render(<App />);

    expect(screen.queryByText(/difficulty/i)).not.toBeInTheDocument();

    const aiModeButton = screen.getByRole('button', { name: /vs computer/i });
    fireEvent.click(aiModeButton);

    expect(screen.getByText(/difficulty/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /unbeatable/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /play as o \(2nd\)/i })).toBeInTheDocument();
  });
});