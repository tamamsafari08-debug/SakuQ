import { formatCompactRupiah, formatRupiah } from '../utils/format';

export interface PocketDonutChartProps {
  readonly title: string;
  readonly subtitle: string;
  readonly centerLabel: string;
  readonly cashExpense: number;
  readonly nonTunaiExpense: number;
  readonly size?: 'sm' | 'md';
}

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function PocketDonutChart({
  title,
  subtitle,
  centerLabel,
  cashExpense,
  nonTunaiExpense,
  size = 'sm',
}: PocketDonutChartProps) {
  const total = cashExpense + nonTunaiExpense;
  const cashPct = total > 0 ? Math.round((cashExpense / total) * 100) : 0;
  const nonTunaiPct = total > 0 ? 100 - cashPct : 0;

  const nonTunaiStroke = total > 0 ? (nonTunaiExpense / total) * CIRCUMFERENCE : 0;
  const cashStroke = total > 0 ? (cashExpense / total) * CIRCUMFERENCE : 0;

  const sizeClass = size === 'md' ? 'w-36 h-36' : 'w-32 h-32';

  return (
    <article className="w-full rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md">
      <header className="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            {title}
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {subtitle}
          </p>
        </div>
      </header>

      <div className="flex items-center justify-between gap-gutter-md">
        <div className={`relative ${sizeClass} shrink-0 flex items-center justify-center`}>
          <svg
            viewBox="0 0 140 140"
            className="w-full h-full -rotate-90"
            role="img"
            aria-label={`Grafik lingkaran pengeluaran Tunai ${cashPct}% dan Non-Tunai ${nonTunaiPct}%`}
          >
            <circle
              cx="70"
              cy="70"
              r={RADIUS}
              fill="none"
              strokeWidth="18"
              className="stroke-light-surface-container-high dark:stroke-dark-surface-container-high"
            />
            {total > 0 && (
              <>
                <circle
                  cx="70"
                  cy="70"
                  r={RADIUS}
                  fill="none"
                  strokeWidth="18"
                  strokeDasharray={`${nonTunaiStroke.toFixed(2)} ${CIRCUMFERENCE.toFixed(2)}`}
                  strokeDashoffset="0"
                  className="stroke-light-tertiary dark:stroke-dark-tertiary transition-all duration-300"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={RADIUS}
                  fill="none"
                  strokeWidth="18"
                  strokeDasharray={`${cashStroke.toFixed(2)} ${CIRCUMFERENCE.toFixed(2)}`}
                  strokeDashoffset={(-nonTunaiStroke).toFixed(2)}
                  className="stroke-light-primary dark:stroke-dark-primary transition-all duration-300"
                />
              </>
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {centerLabel}
            </span>
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {formatCompactRupiah(total)}
            </span>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-gutter-sm min-w-0">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-xs">
              <span
                className="w-3 h-3 rounded-full bg-light-primary dark:bg-dark-primary shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Tunai ({cashPct}%)
              </span>
            </div>
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {formatRupiah(cashExpense)}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div className="flex items-center gap-gutter-xs">
              <span
                className="w-3 h-3 rounded-full bg-light-tertiary dark:bg-dark-tertiary shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Non-Tunai ({nonTunaiPct}%)
              </span>
            </div>
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {formatRupiah(nonTunaiExpense)}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
