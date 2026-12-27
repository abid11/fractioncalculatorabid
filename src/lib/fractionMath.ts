export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

export interface Rational {
  /** Signed numerator (denominator is always strictly positive) */
  num: bigint;
  /** Strictly positive denominator */
  den: bigint;
}

export interface FractionInput {
  whole: string;
  numerator: string;
  denominator: string;
}

export interface MixedParts {
  negative: boolean;
  whole: bigint;
  num: bigint;
  den: bigint;
}

export interface FormattedResult {
  improper: Rational;
  mixed: MixedParts;
  simplifiedString: string;
  mixedString: string | null;
  displayString: string;
  decimalString: string;
  isRepeating: boolean;
  percentString: string;
  numericValue: number;
}

export interface WorkStep {
  title: string;
  explanation: string;
  equation?: string;
}

export interface CalculationOutput {
  a: Rational;
  b: Rational;
  operation: Operation;
  result: FormattedResult;
  steps: WorkStep[];
}

export interface SimplifyOutput {
  original: Rational;
  gcd: bigint;
  result: FormattedResult;
  steps: WorkStep[];
}

export interface DecimalOutput {
  rawInput: string;
  result: FormattedResult;
  steps: WorkStep[];
}

export interface CompareOutput {
  a: Rational;
  b: Rational;
  formattedA: FormattedResult;
  formattedB: FormattedResult;
  relation: '<' | '=' | '>';
  relationLabel: string;
  difference: FormattedResult;
  commonDen: bigint;
  scaledANum: bigint;
  scaledBNum: bigint;
  crossLeft: bigint;
  crossRight: bigint;
  steps: WorkStep[];
}

export const OPERATION_SYMBOLS: Record<Operation, string> = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
};

export const OPERATION_LABELS: Record<Operation, string> = {
  add: 'Addition',
  subtract: 'Subtraction',
  multiply: 'Multiplication',
  divide: 'Division',
};

export function absBig(n: bigint): bigint {
  return n < 0n ? -n : n;
}

export function gcd(a: bigint, b: bigint): bigint {
  let x = absBig(a);
  let y = absBig(b);
  if (x === 0n) return y === 0n ? 1n : y;
  while (y !== 0n) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x === 0n ? 1n : x;
}

export function gcdSteps(a: bigint, b: bigint): string[] {
  let x = absBig(a);
  let y = absBig(b);
  const out: string[] = [];
  if (x === 0n || y === 0n) return out;
  if (x < y) {
    [x, y] = [y, x];
  }
  while (y !== 0n && out.length < 10) {
    const q = x / y;
    const r = x % y;
    out.push(`${x} = ${q} × ${y} + ${r}`);
    x = y;
    y = r;
  }
  return out;
}

export function lcm(a: bigint, b: bigint): bigint {
  const x = absBig(a);
  const y = absBig(b);
  if (x === 0n || y === 0n) return 0n;
  return (x / gcd(x, y)) * y;
}

export function reduceRational(r: Rational): Rational {
  if (r.den === 0n) {
    throw new Error('Denominator cannot be zero.');
  }
  if (r.num === 0n) {
    return { num: 0n, den: 1n };
  }
  let num = r.num;
  let den = r.den;
  if (den < 0n) {
    num = -num;
    den = -den;
  }
  const d = gcd(num, den);
  return { num: num / d, den: den / d };
}

export function toMixedParts(r: Rational): MixedParts {
  const red = reduceRational(r);
  const negative = red.num < 0n;
  const absNum = absBig(red.num);
  const whole = absNum / red.den;
  const num = absNum % red.den;
  return {
    negative,
    whole,
    num,
    den: red.den,
  };
}

export function formatRational(r: Rational): string {
  const red = reduceRational(r);
  if (red.den === 1n) return red.num.toString();
  return `${red.num}/${red.den}`;
}

export function formatMixed(r: Rational): string {
  const m = toMixedParts(r);
  const sign = m.negative ? '−' : '';
  if (m.num === 0n) return `${sign}${m.whole}`;
  if (m.whole === 0n) return `${sign}${m.num}/${m.den}`;
  return `${sign}${m.whole} ${m.num}/${m.den}`;
}

export function rationalToDecimalString(r: Rational, maxDecimals = 6): { text: string; isRepeating: boolean } {
  const red = reduceRational(r);
  const negative = red.num < 0n;
  const absNum = absBig(red.num);
  const intPart = absNum / red.den;
  let rem = absNum % red.den;

  if (rem === 0n) {
    return { text: `${negative ? '−' : ''}${intPart}`, isRepeating: false };
  }

  let digits = '';
  for (let i = 0; i < maxDecimals && rem !== 0n; i++) {
    rem *= 10n;
    const digit = rem / red.den;
    rem = rem % red.den;
    digits += digit.toString();
  }

  let repeating = false;
  if (rem !== 0n) {
    repeating = true;
    const nextDigit = (rem * 10n) / red.den;
    if (nextDigit >= 5n) {
      const arr = digits.split('').map(Number);
      let carry = 1;
      for (let i = arr.length - 1; i >= 0 && carry; i--) {
        const s = arr[i] + carry;
        arr[i] = s % 10;
        carry = Math.floor(s / 10);
      }
      if (carry) {
        return { text: `${negative ? '−' : ''}${intPart + 1n}.000000…`, isRepeating: true };
      }
      digits = arr.join('');
    }
  }

  const trimmed = repeating ? digits : digits.replace(/0+$/, '');
  if (!trimmed) {
    return { text: `${negative ? '−' : ''}${intPart}`, isRepeating: false };
  }
  return {
    text: `${negative ? '−' : ''}${intPart}.${trimmed}${repeating ? '…' : ''}`,
    isRepeating: repeating,
  };
}

export function rationalToPercentString(r: Rational): string {
  const scaled: Rational = { num: r.num * 100n, den: r.den };
  const { text } = rationalToDecimalString(scaled, 2);
  return `${text}%`;
}

export function formatFullResult(r: Rational): FormattedResult {
  const red = reduceRational(r);
  const mixed = toMixedParts(red);
  const simplifiedString = formatRational(red);
  const hasMixed = mixed.whole > 0n && mixed.num > 0n;
  const mixedString = hasMixed ? formatMixed(red) : null;
  const displayString = mixedString ?? simplifiedString;
  const { text: decimalString, isRepeating } = rationalToDecimalString(red, 6);
  const percentString = rationalToPercentString(red);
  const numericValue = Number(red.num) / Number(red.den);

  return {
    improper: red,
    mixed,
    simplifiedString,
    mixedString,
    displayString,
    decimalString,
    isRepeating,
    percentString,
    numericValue,
  };
}

const INT_REGEX = /^-?\d+$/;

export function parseFractionInput(
  input: FractionInput,
  label: string
): { value?: Rational; error?: string } {
  const wStr = input.whole.trim();
  const nStr = input.numerator.trim();
  const dStr = input.denominator.trim();

  if (wStr === '' && nStr === '' && dStr === '') {
    return { error: `Enter a value for ${label}.` };
  }

  if (wStr !== '' && nStr === '' && dStr === '') {
    if (!INT_REGEX.test(wStr)) {
      return { error: `Whole number in ${label} must be an integer.` };
    }
    if (wStr.replace('-', '').length > 12) {
      return { error: `Keep numbers in ${label} to 12 digits or fewer.` };
    }
    return { value: { num: BigInt(wStr), den: 1n } };
  }

  if (nStr === '' && dStr !== '') {
    return { error: `Enter a numerator for ${label}.` };
  }
  if (nStr !== '' && dStr === '') {
    return { error: `Enter a denominator for ${label}.` };
  }

  if (wStr !== '' && !INT_REGEX.test(wStr)) {
    return { error: `Whole number in ${label} must be an integer.` };
  }
  if (!INT_REGEX.test(nStr)) {
    return { error: `Numerator in ${label} must be an integer.` };
  }
  if (!INT_REGEX.test(dStr)) {
    return { error: `Denominator in ${label} must be an integer.` };
  }

  if (
    wStr.replace('-', '').length > 12 ||
    nStr.replace('-', '').length > 12 ||
    dStr.replace('-', '').length > 12
  ) {
    return { error: `Keep numbers in ${label} to 12 digits or fewer.` };
  }

  const whole = wStr === '' ? 0n : BigInt(wStr);
  let num = BigInt(nStr);
  let den = BigInt(dStr);

  if (den === 0n) {
    return { error: `Denominator in ${label} cannot be zero.` };
  }

  if (den < 0n) {
    num = -num;
    den = -den;
  }

  if (whole !== 0n) {
    if (num < 0n) {
      return { error: `Place the negative sign on the whole number in ${label}, not the numerator.` };
    }
    const isNegWhole = wStr.startsWith('-');
    const absWhole = absBig(whole);
    const improperAbs = absWhole * den + num;
    return {
      value: {
        num: isNegWhole ? -improperAbs : improperAbs,
        den,
      },
    };
  }

  return { value: { num, den } };
}

export function calculateFractions(
  rawA: Rational,
  rawB: Rational,
  operation: Operation
): CalculationOutput {
  const steps: WorkStep[] = [];
  const mixedA = toMixedParts(rawA);
  const mixedB = toMixedParts(rawB);

  const aIsMixed = mixedA.whole > 0n && mixedA.num > 0n;
  const bIsMixed = mixedB.whole > 0n && mixedB.num > 0n;
  if (aIsMixed || bIsMixed) {
    const notes: string[] = [];
    if (aIsMixed) {
      const sign = mixedA.negative ? '−' : '';
      notes.push(
        `${sign}${mixedA.whole} ${mixedA.num}/${mixedA.den} = ${sign}(${mixedA.whole} × ${mixedA.den} + ${mixedA.num})/${mixedA.den} = ${formatRational(rawA)}`
      );
    }
    if (bIsMixed) {
      const sign = mixedB.negative ? '−' : '';
      notes.push(
        `${sign}${mixedB.whole} ${mixedB.num}/${mixedB.den} = ${sign}(${mixedB.whole} × ${mixedB.den} + ${mixedB.num})/${mixedB.den} = ${formatRational(rawB)}`
      );
    }
    steps.push({
      title: 'Convert mixed numbers to improper fractions',
      explanation: 'Multiply the whole number by the denominator, add the numerator, and keep the denominator unchanged.',
      equation: notes.join('   |   '),
    });
  }

  let unreduced: Rational;

  if (operation === 'add' || operation === 'subtract') {
    const commonDen = lcm(rawA.den, rawB.den);
    const factorA = commonDen / rawA.den;
    const factorB = commonDen / rawB.den;
    const scaledA = rawA.num * factorA;
    const scaledB = rawB.num * factorB;

    if (rawA.den === rawB.den) {
      steps.push({
        title: 'Denominators already match',
        explanation: `Both fractions already share the denominator ${commonDen}, so we can combine the numerators directly.`,
        equation: `${rawA.num}/${commonDen} ${OPERATION_SYMBOLS[operation]} ${rawB.num}/${commonDen}`,
      });
    } else {
      steps.push({
        title: `Find the least common denominator (LCD = ${commonDen})`,
        explanation: `The least common multiple of ${rawA.den} and ${rawB.den} is ${commonDen}. Multiply each fraction to create equivalent fractions.`,
        equation: `${rawA.num}/${rawA.den} × ${factorA}/${factorA} = ${scaledA}/${commonDen}   |   ${rawB.num}/${rawB.den} × ${factorB}/${factorB} = ${scaledB}/${commonDen}`,
      });
    }

    const resultNum = operation === 'add' ? scaledA + scaledB : scaledA - scaledB;
    unreduced = { num: resultNum, den: commonDen };

    steps.push({
      title: operation === 'add' ? 'Add the numerators' : 'Subtract the numerators',
      explanation: `Keep the common denominator ${commonDen} and ${operation === 'add' ? 'add' : 'subtract'} the scaled numerators.`,
      equation: `(${scaledA} ${operation === 'add' ? '+' : '−'} ${scaledB}) / ${commonDen} = ${resultNum}/${commonDen}`,
    });
  } else if (operation === 'multiply') {
    const prodNum = rawA.num * rawB.num;
    const prodDen = rawA.den * rawB.den;
    unreduced = { num: prodNum, den: prodDen };

    steps.push({
      title: 'Multiply numerators and denominators straight across',
      explanation: 'Multiplication does not need a common denominator. Multiply numerator by numerator and denominator by denominator.',
      equation: `(${rawA.num} × ${rawB.num}) / (${rawA.den} × ${rawB.den}) = ${prodNum}/${prodDen}`,
    });
  } else {
    if (rawB.num === 0n) {
      throw new Error('Cannot divide by zero.');
    }
    const recipNum = rawB.num < 0n ? -rawB.den : rawB.den;
    const recipDen = absBig(rawB.num);

    steps.push({
      title: 'Multiply by the reciprocal',
      explanation: `Dividing by ${formatRational(rawB)} is identical to multiplying by its reciprocal (${recipNum}/${recipDen}).`,
      equation: `${formatRational(rawA)} ÷ ${formatRational(rawB)} = ${formatRational(rawA)} × ${recipNum}/${recipDen}`,
    });

    const prodNum = rawA.num * recipNum;
    const prodDen = rawA.den * recipDen;
    unreduced = { num: prodNum, den: prodDen };

    steps.push({
      title: 'Multiply straight across',
      explanation: 'Multiply the top numbers together and the bottom numbers together.',
      equation: `(${rawA.num} × ${recipNum}) / (${rawA.den} × ${recipDen}) = ${prodNum}/${prodDen}`,
    });
  }

  const reduced = reduceRational(unreduced);
  const divisor = gcd(unreduced.num, unreduced.den);

  if (divisor > 1n && unreduced.num !== 0n) {
    steps.push({
      title: `Simplify using GCD (${divisor})`,
      explanation: `Divide both numerator and denominator by their greatest common divisor, ${divisor}.`,
      equation: `${unreduced.num}/${unreduced.den} ÷ ${divisor}/${divisor} = ${formatRational(reduced)}`,
    });
  } else {
    steps.push({
      title: 'Already in simplest form',
      explanation:
        reduced.num === 0n
          ? 'Any fraction with a numerator of 0 simplifies to 0.'
          : `The greatest common divisor of ${absBig(reduced.num)} and ${reduced.den} is 1, so ${formatRational(reduced)} cannot be reduced further.`,
    });
  }

  const formatted = formatFullResult(reduced);
  if (formatted.mixedString) {
    steps.push({
      title: 'Convert to a mixed number',
      explanation: `Divide ${absBig(reduced.num)} by ${reduced.den}: that gives ${formatted.mixed.whole} whole with a remainder of ${formatted.mixed.num}.`,
      equation: `${formatRational(reduced)} = ${formatted.mixedString}`,
    });
  }

  return {
    a: rawA,
    b: rawB,
    operation,
    result: formatted,
    steps,
  };
}

export function simplifyFractionWithSteps(raw: Rational): SimplifyOutput {
  const d = gcd(raw.num, raw.den);
  const reduced = reduceRational(raw);
  const steps: WorkStep[] = [];
  const mixedIn = toMixedParts(raw);

  if (mixedIn.whole > 0n && mixedIn.num > 0n) {
    const sign = mixedIn.negative ? '−' : '';
    steps.push({
      title: 'Convert to improper fraction',
      explanation: 'Combine the whole number with the fractional part before finding shared factors.',
      equation: `${sign}${mixedIn.whole} ${mixedIn.num}/${mixedIn.den} = ${formatRational(raw)}`,
    });
  }

  const euclid = gcdSteps(raw.num, raw.den);
  steps.push({
    title: `Find the greatest common divisor (GCD = ${d})`,
    explanation:
      euclid.length > 0
        ? `Applying the Euclidean algorithm to ${absBig(raw.num)} and ${absBig(raw.den)}:`
        : 'Identify the largest positive integer that divides both numerator and denominator.',
    equation: euclid.length > 0 ? euclid.join('  →  ') : `GCD(${absBig(raw.num)}, ${absBig(raw.den)}) = ${d}`,
  });

  if (d > 1n && raw.num !== 0n) {
    steps.push({
      title: 'Divide numerator and denominator by the GCD',
      explanation: `Dividing both parts by ${d} leaves the value unchanged while reducing the fraction to lowest terms.`,
      equation: `(${raw.num} ÷ ${d}) / (${raw.den} ÷ ${d}) = ${formatRational(reduced)}`,
    });
  } else {
    steps.push({
      title: 'Already in simplest form',
      explanation: 'No integer larger than 1 divides both the numerator and denominator evenly.',
      equation: `${formatRational(raw)} = ${formatRational(reduced)}`,
    });
  }

  const formatted = formatFullResult(reduced);
  if (formatted.mixedString) {
    steps.push({
      title: 'Write as a mixed number',
      explanation: `${absBig(reduced.num)} divided by ${reduced.den} equals ${formatted.mixed.whole} remainder ${formatted.mixed.num}.`,
      equation: `${formatRational(reduced)} = ${formatted.mixedString}`,
    });
  }

  return {
    original: raw,
    gcd: d,
    result: formatted,
    steps,
  };
}

export function decimalToFractionWithSteps(input: string): { output?: DecimalOutput; error?: string } {
  const cleaned = input.trim().replace(/\s+/g, '');
  if (!cleaned) {
    return { error: 'Enter a decimal number such as 0.75 or 1.25.' };
  }

  const decimalRegex = /^(-?)(\d+)(?:\.(\d+))?$/;
  const leadingDotRegex = /^(-?)\.(\d+)$/;

  let sign = '';
  let intPart = '0';
  let fracPart = '';

  const m1 = cleaned.match(decimalRegex);
  const m2 = !m1 ? cleaned.match(leadingDotRegex) : null;

  if (m1) {
    sign = m1[1];
    intPart = m1[2];
    fracPart = m1[3] ?? '';
  } else if (m2) {
    sign = m2[1];
    intPart = '0';
    fracPart = m2[2];
  } else {
    return { error: 'Enter a valid decimal using digits and one decimal point (e.g., 0.75 or -2.5).' };
  }

  if (fracPart.length > 10 || intPart.length > 10) {
    return { error: 'Keep decimals to 10 digits before and after the decimal point.' };
  }

  const trimmedFrac = fracPart.replace(/0+$/, '');
  const places = trimmedFrac.length;
  const den = 10n ** BigInt(places);
  const combinedDigits = BigInt(intPart + trimmedFrac);
  const num = sign === '-' && combinedDigits !== 0n ? -combinedDigits : combinedDigits;
  const raw: Rational = { num, den };
  const d = gcd(num, den);
  const reduced = reduceRational(raw);
  const formatted = formatFullResult(reduced);

  const steps: WorkStep[] = [];
  if (places === 0) {
    steps.push({
      title: 'Whole number detected',
      explanation: 'There are no non-zero digits after the decimal point, so write the integer over 1.',
      equation: `${cleaned} = ${num}/1`,
    });
  } else {
    steps.push({
      title: `Write over a power of 10 (${den})`,
      explanation: `Count the ${places} decimal place${places === 1 ? '' : 's'} after the decimal point and write the digits over 10^${places} = ${den}.`,
      equation: `${cleaned} = ${num}/${den}`,
    });

    if (d > 1n) {
      steps.push({
        title: `Reduce using GCD (${d})`,
        explanation: `The greatest common divisor of ${absBig(num)} and ${den} is ${d}. Divide both numerator and denominator by ${d}.`,
        equation: `${num}/${den} ÷ ${d}/${d} = ${formatRational(reduced)}`,
      });
    } else {
      steps.push({
        title: 'Fraction is already simplified',
        explanation: `${absBig(num)} and ${den} share no common factor greater than 1.`,
        equation: `${formatRational(reduced)}`,
      });
    }
  }

  if (formatted.mixedString) {
    steps.push({
      title: 'Convert to a mixed number',
      explanation: `Separate the whole number ${formatted.mixed.whole} from the fractional remainder ${formatted.mixed.num}/${formatted.mixed.den}.`,
      equation: `${formatRational(reduced)} = ${formatted.mixedString}`,
    });
  }

  return {
    output: {
      rawInput: cleaned,
      result: formatted,
      steps,
    },
  };
}

export function compareFractionsWithSteps(rawA: Rational, rawB: Rational): CompareOutput {
  const redA = reduceRational(rawA);
  const redB = reduceRational(rawB);
  const commonDen = lcm(redA.den, redB.den);
  const scaledANum = redA.num * (commonDen / redA.den);
  const scaledBNum = redB.num * (commonDen / redB.den);

  const crossLeft = redA.num * redB.den;
  const crossRight = redB.num * redA.den;

  let relation: '<' | '=' | '>' = '=';
  let relationLabel = 'is equal to';
  if (scaledANum < scaledBNum) {
    relation = '<';
    relationLabel = 'is less than';
  } else if (scaledANum > scaledBNum) {
    relation = '>';
    relationLabel = 'is greater than';
  }

  const diffNum = absBig(scaledANum - scaledBNum);
  const difference = formatFullResult({ num: diffNum, den: commonDen });

  const steps: WorkStep[] = [
    {
      title: `Find a common denominator (LCD = ${commonDen})`,
      explanation: `Rewrite both fractions with denominator ${commonDen} so you can compare their numerators directly.`,
      equation: `${formatRational(redA)} = ${scaledANum}/${commonDen}   |   ${formatRational(redB)} = ${scaledBNum}/${commonDen}`,
    },
    {
      title: 'Cross-multiplication check',
      explanation: 'Multiply each numerator by the opposite denominator to verify the comparison.',
      equation: `${redA.num} × ${redB.den} = ${crossLeft}   vs.   ${redB.num} × ${redA.den} = ${crossRight}`,
    },
    {
      title: 'Compare the values',
      explanation:
        relation === '='
          ? 'Both numerators match, so both fractions represent the exact same value.'
          : `Because ${scaledANum} ${relation} ${scaledBNum}, the first fraction ${relationLabel} the second by ${difference.displayString}.`,
      equation: `${formatMixed(redA)} ${relation} ${formatMixed(redB)}`,
    },
  ];

  return {
    a: redA,
    b: redB,
    formattedA: formatFullResult(redA),
    formattedB: formatFullResult(redB),
    relation,
    relationLabel,
    difference,
    commonDen,
    scaledANum,
    scaledBNum,
    crossLeft,
    crossRight,
    steps,
  };
}
