import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ConverterCard } from '../components/ConverterCard';

const baseProps = {
  amount: '100',
  from: 'USD',
  to: 'ETB',
  currencies: {
    USD: 'United States Dollar',
    ETB: 'Ethiopian Birr',
    EUR: 'Euro',
  },
  rates: { ETB: 125.5, EUR: 0.92 },
  loading: false,
  error: null,
  isStale: false,
  updatedAt: '2026-12-02T10:00:00Z',
  source: 'ExchangeRate-API',
  onAmountChange: vi.fn(),
  onFromChange: vi.fn(),
  onToChange: vi.fn(),
  onSwap: vi.fn(),
};

describe('ConverterCard', () => {
  it('renders converted result and unit rate', () => {
    render(<ConverterCard {...baseProps} />);
    expect(screen.getByText(/12,550\.00/)).toBeInTheDocument();
    expect(screen.getByText(/1 USD = 125\.50 ETB/)).toBeInTheDocument();
  });

  it('calls onAmountChange when clicking a preset chip', () => {
    const onAmountChange = vi.fn();
    render(<ConverterCard {...baseProps} onAmountChange={onAmountChange} />);
    fireEvent.click(screen.getByRole('button', { name: '1,000' }));
    expect(onAmountChange).toHaveBeenCalledWith('1000');
  });

  it('calls onSwap when clicking the swap button', () => {
    const onSwap = vi.fn();
    render(<ConverterCard {...baseProps} onSwap={onSwap} />);
    fireEvent.click(screen.getByRole('button', { name: /swap currencies/i }));
    expect(onSwap).toHaveBeenCalledTimes(1);
  });

  it('shows error banner when error is present', () => {
    render(<ConverterCard {...baseProps} error="Network error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });
});