import type { MixedParts, Rational } from '../lib/fractionMath';
import { toMixedParts } from '../lib/fractionMath';

interface FractionDisplayProps {
  rational?: Rational;
  mixed?: MixedParts;
  /** Render as improper numerator/denominator rather than mixed number */
  asImproper?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  sm: {
    whole: 'text-sm font-semibold',
    num: 'text-xs font-semibold leading-none px-1',
    bar: 'h-[1.5px] my-[2px]',
    gap: 'gap-1',
  },
  md: {
    whole: 'text-xl font-semibold',
    num: 'text-sm font-semibold leading-none px-1.5',
    bar: 'h-[1.5px] my-[3px]',
    gap: 'gap-1.5',
  },
  lg: {
    whole: 'text-3xl font-semibold',
    num: 'text-xl font-semibold leading-none px-2',
    bar: 'h-[2px] my-[4px]',
    gap: 'gap-2',
  },
  xl: {
    whole: 'text-4xl sm:text-5xl font-semibold',
    num: 'text-2xl sm:text-3xl font-semibold leading-none px-2.5',
    bar: 'h-[2.5px] my-[5px]',
    gap: 'gap-2.5',
  },
};

export function FractionDisplay({
  rational,
  mixed: mixedProp,
  asImproper = false,
  size = 'md',
  className = '',
}: FractionDisplayProps) {
  const styles = SIZE_MAP[size];

  if (asImproper && rational) {
    const isNeg = rational.num < 0n;
    const absN = isNeg ? -rational.num : rational.num;
    if (rational.den === 1n) {
      return (
        <span className={`inline-flex items-center font-mono tabular-nums ${styles.whole} ${className}`}>
          {isNeg ? '−' : ''}
          {absN.toString()}
        </span>
      );
    }
    return (
      <span className={`inline-flex items-center font-mono tabular-nums ${styles.gap} ${className}`}>
        {isNeg && <span className={styles.whole}>−</span>}
        <span className="inline-flex flex-col items-center justify-center">
          <span className={styles.num}>{absN.toString()}</span>
          <span className={`w-full bg-current rounded-full ${styles.bar}`} aria-hidden="true" />
          <span className={styles.num}>{rational.den.toString()}</span>
        </span>
      </span>
    );
  }

  const m = mixedProp ?? (rational ? toMixedParts(rational) : null);
  if (!m) return null;

  if (m.num === 0n) {
    return (
      <span className={`inline-flex items-center font-mono tabular-nums ${styles.whole} ${className}`}>
        {m.negative ? '−' : ''}
        {m.whole.toString()}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center font-mono tabular-nums ${styles.gap} ${className}`}>
      {m.negative && <span className={styles.whole}>−</span>}
      {m.whole > 0n && <span className={styles.whole}>{m.whole.toString()}</span>}
      <span className="inline-flex flex-col items-center justify-center">
        <span className={styles.num}>{m.num.toString()}</span>
        <span className={`w-full bg-current rounded-full ${styles.bar}`} aria-hidden="true" />
        <span className={styles.num}>{m.den.toString()}</span>
      </span>
    </span>
  );
}
