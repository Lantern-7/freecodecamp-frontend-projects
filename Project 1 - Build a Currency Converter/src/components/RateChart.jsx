import { useState, useMemo } from 'react';
import { computePeriodStats, formatRate } from '../utils/format';

const RANGES = [7, 30, 90];
const SVG_W = 520;
const SVG_H = 200;
const PAD_X = 12;
const PAD_Y = 18;

export function RateChart({ from, to, series, days, loading, error, onDaysChange }) {
  const [hoverIndex, setHoverIndex] = useState(null);

  const stats = useMemo(() => computePeriodStats(series), [series]);

  const chartGeometry = useMemo(() => {
    if (!series || series.length < 2) return null;

    const rates = series.map((p) => p.rate);
    const min = Math.min(...rates);
    const max = Math.max(...rates);
    const span = max - min || 1e-6;

    const plotW = SVG_W - PAD_X * 2;
    const plotH = SVG_H - PAD_Y * 2;

    const points = series.map((point, idx) => {
      const x = PAD_X + (idx / (series.length - 1)) * plotW;
      const y = PAD_Y + (1 - (point.rate - min) / span) * plotH;
      return { ...point, x, y };
    });

    const linePath = points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');

    const first = points[0];
    const last = points[points.length - 1];
    const areaPath = `${linePath} L ${last.x.toFixed(1)} ${SVG_H} L ${first.x.toFixed(1)} ${SVG_H} Z`;

    return { points, linePath, areaPath, startDate: first.date, endDate: last.date };
  }, [series]);

  const activePoint =
    chartGeometry && hoverIndex !== null ? chartGeometry.points[hoverIndex] : null;
  const isPositive = stats.changePct === null || stats.changePct >= 0;
  const trendColor = isPositive ? 'var(--positive)' : 'var(--negative)';

  function handlePointerMove(e) {
    if (!chartGeometry) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * SVG_W;

    let nearestIdx = 0;
    let minDist = Infinity;
    chartGeometry.points.forEach((p, idx) => {
      const dist = Math.abs(p.x - relX);
      if (dist < minDist) {
        minDist = dist;
        nearestIdx = idx;
      }
    });
    setHoverIndex(nearestIdx);
  }

  return (
    <section className="card" aria-label="Historical Exchange Rate Trend">
      <div className="section-header">
        <h2 className="section-title">
          {from} to {to} Trend
        </h2>

        <div className="range-tabs" role="tablist" aria-label="Chart timeframe">
          {RANGES.map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={days === r}
              className={`range-tab ${days === r ? 'active' : ''}`}
              onClick={() => onDaysChange(r)}
            >
              {r}D
            </button>
          ))}
        </div>
      </div>

      {stats.min !== null && (
        <div className="chart-stats tabular-nums">
          <span className="stat-item">
            Low<strong>{formatRate(stats.min)}</strong>
          </span>
          <span className="stat-item">
            High<strong>{formatRate(stats.max)}</strong>
          </span>
          {stats.changePct !== null && (
            <span className={`change-badge ${isPositive ? 'is-up' : 'is-down'}`}>
              {isPositive ? '+' : ''}
              {stats.changePct.toFixed(2)}% ({days}D)
            </span>
          )}
        </div>
      )}

      <div className="chart-wrapper">
        {loading ? (
          <div className="skeleton skeleton-chart" aria-label={`Loading ${days}-day trend`} />
        ) : error ? (
          <div className="chart-empty">{error}</div>
        ) : from === to ? (
          <div className="chart-empty">Select two different currencies to view trend.</div>
        ) : !chartGeometry ? (
          <div className="chart-empty">Not enough historical data.</div>
        ) : (
          <>
            {activePoint && (
              <div className="chart-tooltip tabular-nums">
                <div>{activePoint.date}</div>
                <strong>
                  1 {from} = {formatRate(activePoint.rate)} {to}
                </strong>
              </div>
            )}

            <div className="chart-y-labels tabular-nums" aria-hidden="true">
              <span>{formatRate(stats.max)}</span>
              <span>{formatRate(stats.min)}</span>
            </div>

            <svg
              className="chart-svg"
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              preserveAspectRatio="none"
              onMouseMove={handlePointerMove}
              onMouseLeave={() => setHoverIndex(null)}
              role="img"
              aria-label={`${days}-day exchange rate chart from ${from} to ${to}`}
            >
              <defs>
                <linearGradient id="rateAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={trendColor} stopOpacity="0.26" />
                  <stop offset="100%" stopColor={trendColor} stopOpacity="0.0" />
                </linearGradient>
              </defs>

              <path d={chartGeometry.areaPath} fill="url(#rateAreaGrad)" />
              <path
                d={chartGeometry.linePath}
                fill="none"
                stroke={trendColor}
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {activePoint && (
                <>
                  <line
                    x1={activePoint.x}
                    y1={PAD_Y}
                    x2={activePoint.x}
                    y2={SVG_H}
                    stroke="var(--border-strong)"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={activePoint.x}
                    cy={activePoint.y}
                    r="5"
                    fill={trendColor}
                    stroke="var(--surface)"
                    strokeWidth="2"
                  />
                </>
              )}
            </svg>

            <div className="chart-axis-row tabular-nums" aria-hidden="true">
              <span>{chartGeometry.startDate}</span>
              <span>{chartGeometry.endDate}</span>
            </div>
          </>
        )}
      </div>
    </section>
  );
}