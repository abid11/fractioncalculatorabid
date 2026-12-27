import { absBig, formatMixed, type Rational, toMixedParts } from '../lib/fractionMath';

interface FractionBarProps {
  label: string;
  rational: Rational;
  /** Shared maximum whole-unit scale so multiple bars align proportionally */
  scaleMax: number;
  tone?: 'primary' | 'secondary' | 'result';
}

const TONE_STYLES = {
  primary: {
    fill: 'bg-[#1E40AF]',
    labelText: 'text-[#1E40AF]',
    swatch: 'bg-[#1E40AF]',
  },
  secondary: {
    fill: 'bg-[#334155]',
    labelText: 'text-[#334155]',
    swatch: 'bg-[#334155]',
  },
  result: {
    fill: 'bg-[#0F766E]',
    labelText: 'text-[#0F766E]',
    swatch: 'bg-[#0F766E]',
  },
};

export function FractionBar({ label, rational, scaleMax, tone = 'primary' }: FractionBarProps) {
  const styles = TONE_STYLES[tone];
  const mixed = toMixedParts(rational);
  const absVal = Math.abs(Number(rational.num) / Number(rational.den));
  const safeScale = Math.max(1, scaleMax);
  const fillPercent = Math.min(100, (absVal / safeScale) * 100);

  // Decide whether to show individual partition ticks inside each whole unit
  const denNum = Number(mixed.den);
  const showUnitTicks = safeScale <= 6 && Number.isFinite(safeScale);
  const showFractionTicks = showUnitTicks && denNum > 1 && denNum <= 16 && safeScale <= 4;

  // Build whole-number tick labels up to 6
  const tickCount = Math.min(6, Math.ceil(safeScale));
  const tickIndices = Array.from({ length: tickCount + 1 }, (_, i) => i);

  // If absolute value is very large compared to displayable bars, show clean proportional summary
  const isVeryLarge = absBig(mixed.whole) > 1000n;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`inline-block h-2.5 w-2.5 rounded-[2px] shrink-0 ${styles.swatch}`} aria-hidden="true" />
          <span className="font-medium text-[#111827] truncate">{label}</span>
          {mixed.negative && (
            <span className="text-[#6B7280] whitespace-nowrap">· negative value (magnitude shown)</span>
          )}
        </div>
        <span className={`font-mono font-semibold tabular-nums whitespace-nowrap shrink-0 ${styles.labelText}`}>
          {formatMixed(rational)}
        </span>
      </div>

      <div
        className="relative h-8 w-full rounded-[4px] border border-[#CBD5E1] bg-[#F1F3F7] overflow-hidden"
        role="img"
        aria-label={`${label}: ${formatMixed(rational)} out of scale ${safeScale}`}
      >
        {/* Filled proportional bar */}
        <div
          className={`h-full transition-transform duration-200 origin-left ${styles.fill}`}
          style={{
            width: `${isVeryLarge ? 100 : fillPercent}%`,
          }}
        />

        {/* Sub-unit denominator partition lines */}
        {showFractionTicks &&
          Array.from({ length: tickCount * denNum - 1 }, (_, idx) => {
            const step = idx + 1;
            const pos = (step / (safeScale * denNum)) * 100;
            if (pos >= 100 || step % denNum === 0) return null;
            return (
              <span
                key={`sub-${step}`}
                className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/45 mix-blend-normal"
                style={{ left: `${pos}%` }}
                aria-hidden="true"
              />
            );
          })}

        {/* Stronger unit whole separators */}
        {showUnitTicks &&
          Array.from({ length: tickCount - 1 }, (_, idx) => {
            const unit = idx + 1;
            const pos = (unit / safeScale) * 100;
            if (pos >= 100) return null;
            return (
              <span
                key={`unit-${unit}`}
                className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-[#FFFFFF]/80"
                style={{ left: `${pos}%` }}
                aria-hidden="true"
              />
            );
          })}
      </div>

      {showUnitTicks && (
        <div className="relative h-3.5 text-[11px] font-mono tabular-nums text-[#6B7280]">
          {tickIndices.map((tick) => {
            const pos = (tick / safeScale) * 100;
            if (pos > 100.1) return null;
            const translateClass =
              tick === 0 ? 'translate-x-0' : pos >= 99.5 ? '-translate-x-full' : '-translate-x-1/2';
            return (
              <span
                key={tick}
                className={`absolute top-0 ${translateClass}`}
                style={{ left: `${Math.min(100, pos)}%` }}
              >
                {tick}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
