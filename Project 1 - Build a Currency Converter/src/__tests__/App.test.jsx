import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';

vi.mock('../api/exchangeApi', () => ({
  fetchCurrencyList: vi.fn().mockResolvedValue({
    USD: 'United States Dollar',
    ETB: 'Ethiopian Birr',
    EUR: 'Euro',
  }),
  fetchLatestRates: vi.fn().mockResolvedValue({
    base: 'USD',
    rates: { ETB: 125.5, EUR: 0.92 },
    updatedAt: '2026-12-11T10:00:00Z',
    source: 'ExchangeRate-API',
    isStale: false,
  }),
  fetchRateHistory: vi.fn().mockResolvedValue([
    { date: '2026-12-01', rate: 124.0 },
    { date: '2026-12-11', rate: 125.5 },
  ]),
}));

describe('App landing-to-detailed flow', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('starts in landing view with empty amount and 10/100/1000 presets', async () => {
    render(<App />);
    const input = screen.getByLabelText('Amount');
    expect(input).toHaveValue('');
    expect(screen.getByRole('button', { name: '10' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: '100' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: '1,000' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('region', { name: 'Pinned Currency Watchlist' })).not.toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Live')).toBeInTheDocument();
    });
  });

  it('shows validation alert when submitting empty amount', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /convert & view trends/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/greater than 0/i);
  });

  it('transitions to detailed view on submit and preserves preset amount', async () => {
    render(<App />);
    const preset100 = screen.getByRole('button', { name: '100' });
    fireEvent.click(preset100);
    expect(preset100).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByLabelText('Amount')).toHaveValue('100');

    fireEvent.click(screen.getByRole('button', { name: /convert & view trends/i }));

    const matches = await screen.findAllByText(/12,550\.00/);
    expect(matches.length).toBeGreaterThan(0);
    expect(screen.getByRole('region', { name: 'Pinned Currency Watchlist' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /convert & view trends/i })).not.toBeInTheDocument();
  });

  it('skips landing view when URL query params are present', async () => {
    window.history.replaceState(null, '', '/?from=USD&to=ETB&amount=250');
    render(<App />);
    expect(screen.queryByRole('button', { name: /convert & view trends/i })).not.toBeInTheDocument();
    const matches = await screen.findAllByText(/31,375\.00/);
    expect(matches.length).toBeGreaterThan(0);
  });
});
