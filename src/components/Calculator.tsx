import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  Check,
  Copy,
  History,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  type CalculationOutput,
  type CompareOutput,
  type DecimalOutput,
  type FractionInput,
  type Operation,
  type SimplifyOutput,
  OPERATION_LABELS,
  OPERATION_SYMBOLS,
  calculateFractions,
  compareFractionsWithSteps,
  decimalToFractionWithSteps,
  formatMixed,
  parseFractionInput,
  simplifyFractionWithSteps,
} from '../lib/fractionMath';
import { type HistoryItem, loadHistory, saveHistory } from '../lib/storage';
import { FractionDisplay } from './FractionDisplay';
import { FractionBar } from './FractionBar';

export type CalculatorMode = 'calculate' | 'simplify' | 'decimal' | 'compare';

interface CalculatorProps {
  initialMode?: CalculatorMode;
  onModeChange?: (mode: CalculatorMode) => void;
}

const MODE_TABS: { id: CalculatorMode; label: string }[] = [
  { id: 'calculate', label: 'Calculate' },
  { id: 'simplify', label: 'Simplify' },
  { id: 'decimal', label: 'Decimal to Fraction' },
  { id: 'compare', label: 'Compare' },
];

const OPERATIONS: { id: Operation; symbol: string; label: string }[] = [
  { id: 'add', symbol: '+', label: 'Add' },
  { id: 'subtract', symbol: '−', label: 'Subtract' },
  { id: 'multiply', symbol: '×', label: 'Multiply' },
  { id: 'divide', symbol: '÷', label: 'Divide' },
];

interface CalcExample {
  label: string;
  operation: Operation;
  a: FractionInput;
  b: FractionInput;
}

const CALC_EXAMPLES: CalcExample[] = [
  {
    label: '1/2 + 1/3',
    operation: 'add',
    a: { whole: '', numerator: '1', denominator: '2' },
    b: { whole: '', numerator: '1', denominator: '3' },
  },
  {
    label: '2 1/4 × 2/3',
    operation: 'multiply',
    a: { whole: '2', numerator: '1', denominator: '4' },
    b: { whole: '', numerator: '2', denominator: '3' },
  },
  {
    label: '3/4 − 1/6',
    operation: 'subtract',
    a: { whole: '', numerator: '3', denominator: '4' },
    b: { whole: '', numerator: '1', denominator: '6' },
  },
  {
    label: '5/8 ÷ 1/4',
    operation: 'divide',
    a: { whole: '', numerator: '5', denominator: '8' },
    b: { whole: '', numerator: '1', denominator: '4' },
  },
];

const SIMPLIFY_EXAMPLES: { label: string; value: FractionInput }[] = [
  { label: '18/24', value: { whole: '', numerator: '18', denominator: '24' } },
  { label: '45/60', value: { whole: '', numerator: '45', denominator: '60' } },
  { label: '21/14', value: { whole: '', numerator: '21', denominator: '14' } },
  { label: '1 12/16', value: { whole: '1', numerator: '12', denominator: '16' } },
];

const DECIMAL_EXAMPLES = ['0.75', '1.375', '0.125', '2.5', '0.04'];

const COMPARE_EXAMPLES: { label: string; a: FractionInput; b: FractionInput }[] = [
  {
    label: '3/5 vs 5/8',
    a: { whole: '', numerator: '3', denominator: '5' },
    b: { whole: '', numerator: '5', denominator: '8' },
  },
  {
    label: '2/3 vs 4/6',
    a: { whole: '', numerator: '2', denominator: '3' },
    b: { whole: '', numerator: '4', denominator: '6' },
  },
  {
    label: '1 3/4 vs 7/5',
    a: { whole: '1', numerator: '3', denominator: '4' },
    b: { whole: '', numerator: '7', denominator: '5' },
  },
];

interface FractionFieldGroupProps {
  idPrefix: string;
  label: string;
  value: FractionInput;
  onChange: (next: FractionInput) => void;
}

function FractionFieldGroup({ idPrefix, label, value, onChange }: FractionFieldGroupProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-xs font-medium text-[#4B5563]">{label}</legend>
      <div className="flex items-center gap-3 rounded-lg border border-[#E2E6EC] bg-[#F8F9FB] p-3">
        <div className="flex flex-col items-center">
          <label htmlFor={`${idPrefix}-whole`} className="sr-only">
            {label} whole number (optional)
          </label>
          <input
            id={`${idPrefix}-whole`}
            type="text"
            inputMode="numeric"
            placeholder="0"
            value={value.whole}
            onChange={(e) => onChange({ ...value, whole: e.target.value })}
            className="h-12 w-14 sm:w-16 rounded-md border border-[#CBD5E1] bg-white text-center font-mono text-lg font-semibold tabular-nums text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
            aria-describedby={`${idPrefix}-hint`}
          />
          <span id={`${idPrefix}-hint`} className="mt-1 text-[11px] text-[#6B7280]">
            Whole
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center">
          <label htmlFor={`${idPrefix}-num`} className="sr-only">
            {label} numerator
          </label>
          <input
            id={`${idPrefix}-num`}
            type="text"
            inputMode="numeric"
            placeholder="Num"
            value={value.numerator}
            onChange={(e) => onChange({ ...value, numerator: e.target.value })}
            className="h-11 w-full min-w-[72px] rounded-md border border-[#CBD5E1] bg-white text-center font-mono text-lg font-semibold tabular-nums text-[#111827] placeholder:text-[#9CA3AF] placeholder:text-xs placeholder:font-normal focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
          />
          <span className="my-1.5 h-[2px] w-full rounded-full bg-[#111827]" aria-hidden="true" />
          <label htmlFor={`${idPrefix}-den`} className="sr-only">
            {label} denominator
          </label>
          <input
            id={`${idPrefix}-den`}
            type="text"
            inputMode="numeric"
            placeholder="Den"
            value={value.denominator}
            onChange={(e) => onChange({ ...value, denominator: e.target.value })}
            className="h-11 w-full min-w-[72px] rounded-md border border-[#CBD5E1] bg-white text-center font-mono text-lg font-semibold tabular-nums text-[#111827] placeholder:text-[#9CA3AF] placeholder:text-xs placeholder:font-normal focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
          />
        </div>
      </div>
    </fieldset>
  );
}

export function Calculator({ initialMode = 'calculate', onModeChange }: CalculatorProps) {
  const [mode, setMode] = useState<CalculatorMode>(initialMode);
  const [operation, setOperation] = useState<Operation>('add');
  const [fractionA, setFractionA] = useState<FractionInput>({
    whole: '',
    numerator: '1',
    denominator: '2',
  });
  const [fractionB, setFractionB] = useState<FractionInput>({
    whole: '',
    numerator: '1',
    denominator: '3',
  });
  const [simplifyInput, setSimplifyInput] = useState<FractionInput>({
    whole: '',
    numerator: '18',
    denominator: '24',
  });
  const [decimalInput, setDecimalInput] = useState<string>('0.75');
  const [compareA, setCompareA] = useState<FractionInput>({
    whole: '',
    numerator: '3',
    denominator: '5',
  });
  const [compareB, setCompareB] = useState<FractionInput>({
    whole: '',
    numerator: '5',
    denominator: '8',
  });

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const switchMode = (next: CalculatorMode) => {
    setMode(next);
    setCopied(false);
    onModeChange?.(next);
  };

  // Pure live evaluation so results & validation never go stale
  const calcState = useMemo<{ output?: CalculationOutput; error?: string }>(() => {
    const parsedA = parseFractionInput(fractionA, 'first fraction');
    if (parsedA.error || !parsedA.value) return { error: parsedA.error };
    const parsedB = parseFractionInput(fractionB, 'second fraction');
    if (parsedB.error || !parsedB.value) return { error: parsedB.error };
    try {
      return { output: calculateFractions(parsedA.value, parsedB.value, operation) };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Unable to compute expression.' };
    }
  }, [fractionA, fractionB, operation]);

  const simplifyState = useMemo<{ output?: SimplifyOutput; error?: string }>(() => {
    const parsed = parseFractionInput(simplifyInput, 'fraction');
    if (parsed.error || !parsed.value) return { error: parsed.error };
    try {
      return { output: simplifyFractionWithSteps(parsed.value) };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Unable to simplify fraction.' };
    }
  }, [simplifyInput]);

  const decimalState = useMemo<{ output?: DecimalOutput; error?: string }>(() => {
    return decimalToFractionWithSteps(decimalInput);
  }, [decimalInput]);

  const compareState = useMemo<{ output?: CompareOutput; error?: string }>(() => {
    const parsedA = parseFractionInput(compareA, 'first fraction');
    if (parsedA.error || !parsedA.value) return { error: parsedA.error };
    const parsedB = parseFractionInput(compareB, 'second fraction');
    if (parsedB.error || !parsedB.value) return { error: parsedB.error };
    try {
      return { output: compareFractionsWithSteps(parsedA.value, parsedB.value) };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Unable to compare fractions.' };
    }
  }, [compareA, compareB]);

  const pushHistory = useCallback(
    (entry: Omit<HistoryItem, 'id' | 'timestamp'>) => {
      setHistory((prev) => {
        const duplicate = prev[0]?.expression === entry.expression && prev[0]?.mode === entry.mode;
        if (duplicate) return prev;
        const next: HistoryItem[] = [
          {
            ...entry,
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            timestamp: Date.now(),
          },
          ...prev,
        ].slice(0, 15);
        saveHistory(next);
        return next;
      });
    },
    []
  );

  const handleSaveCurrent = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (mode === 'calculate' && calcState.output) {
      const out = calcState.output;
      pushHistory({
        mode: 'calculate',
        expression: `${formatMixed(out.a)} ${OPERATION_SYMBOLS[out.operation]} ${formatMixed(out.b)}`,
        result: out.result.displayString,
        payload: {
          operation,
          aWhole: fractionA.whole,
          aNum: fractionA.numerator,
          aDen: fractionA.denominator,
          bWhole: fractionB.whole,
          bNum: fractionB.numerator,
          bDen: fractionB.denominator,
        },
      });
    } else if (mode === 'simplify' && simplifyState.output) {
      const out = simplifyState.output;
      pushHistory({
        mode: 'simplify',
        expression: `Simplify ${out.original.num}/${out.original.den}`,
        result: out.result.displayString,
        payload: {
          aWhole: simplifyInput.whole,
          aNum: simplifyInput.numerator,
          aDen: simplifyInput.denominator,
        },
      });
    } else if (mode === 'decimal' && decimalState.output) {
      const out = decimalState.output;
      pushHistory({
        mode: 'decimal',
        expression: `${out.rawInput} to fraction`,
        result: out.result.displayString,
        payload: { decimal: out.rawInput },
      });
    } else if (mode === 'compare' && compareState.output) {
      const out = compareState.output;
      pushHistory({
        mode: 'compare',
        expression: `${formatMixed(out.a)} vs ${formatMixed(out.b)}`,
        result: `${formatMixed(out.a)} ${out.relation} ${formatMixed(out.b)}`,
        payload: {
          aWhole: compareA.whole,
          aNum: compareA.numerator,
          aDen: compareA.denominator,
          bWhole: compareB.whole,
          bNum: compareB.numerator,
          bDen: compareB.denominator,
        },
      });
    }
  };

  const handleCopy = async () => {
    let text = '';
    if (mode === 'calculate' && calcState.output) {
      const out = calcState.output;
      text = `${formatMixed(out.a)} ${OPERATION_SYMBOLS[out.operation]} ${formatMixed(out.b)} = ${out.result.displayString} (simplified: ${out.result.simplifiedString}, decimal: ${out.result.decimalString}, percent: ${out.result.percentString})`;
    } else if (mode === 'simplify' && simplifyState.output) {
      const out = simplifyState.output;
      text = `${out.original.num}/${out.original.den} = ${out.result.displayString} (decimal: ${out.result.decimalString})`;
    } else if (mode === 'decimal' && decimalState.output) {
      const out = decimalState.output;
      text = `${out.rawInput} = ${out.result.displayString} (simplified: ${out.result.simplifiedString}, percent: ${out.result.percentString})`;
    } else if (mode === 'compare' && compareState.output) {
      const out = compareState.output;
      text = `${formatMixed(out.a)} ${out.relation} ${formatMixed(out.b)} (difference: ${out.difference.displayString})`;
    }
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleSwap = () => {
    if (mode === 'calculate') {
      const prevA = fractionA;
      setFractionA(fractionB);
      setFractionB(prevA);
    } else if (mode === 'compare') {
      const prevA = compareA;
      setCompareA(compareB);
      setCompareB(prevA);
    }
  };

  const handleReset = () => {
    setCopied(false);
    if (mode === 'calculate') {
      setFractionA({ whole: '', numerator: '1', denominator: '2' });
      setFractionB({ whole: '', numerator: '1', denominator: '3' });
      setOperation('add');
    } else if (mode === 'simplify') {
      setSimplifyInput({ whole: '', numerator: '18', denominator: '24' });
    } else if (mode === 'decimal') {
      setDecimalInput('0.75');
    } else {
      setCompareA({ whole: '', numerator: '3', denominator: '5' });
      setCompareB({ whole: '', numerator: '5', denominator: '8' });
    }
  };

  const loadHistoryItem = (item: HistoryItem) => {
    switchMode(item.mode);
    if (item.mode === 'calculate') {
      setOperation(item.payload.operation ?? 'add');
      setFractionA({
        whole: item.payload.aWhole ?? '',
        numerator: item.payload.aNum ?? '',
        denominator: item.payload.aDen ?? '',
      });
      setFractionB({
        whole: item.payload.bWhole ?? '',
        numerator: item.payload.bNum ?? '',
        denominator: item.payload.bDen ?? '',
      });
    } else if (item.mode === 'simplify') {
      setSimplifyInput({
        whole: item.payload.aWhole ?? '',
        numerator: item.payload.aNum ?? '',
        denominator: item.payload.aDen ?? '',
      });
    } else if (item.mode === 'decimal') {
      setDecimalInput(item.payload.decimal ?? '0.75');
    } else if (item.mode === 'compare') {
      setCompareA({
        whole: item.payload.aWhole ?? '',
        numerator: item.payload.aNum ?? '',
        denominator: item.payload.aDen ?? '',
      });
      setCompareB({
        whole: item.payload.bWhole ?? '',
        numerator: item.payload.bNum ?? '',
        denominator: item.payload.bDen ?? '',
      });
    }
  };

  const deleteHistoryItem = (id: string) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveHistory(next);
      return next;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    saveHistory([]);
  };

  const activeError =
    mode === 'calculate'
      ? calcState.error
      : mode === 'simplify'
        ? simplifyState.error
        : mode === 'decimal'
          ? decimalState.error
          : compareState.error;

  const hasResult =
    (mode === 'calculate' && Boolean(calcState.output)) ||
    (mode === 'simplify' && Boolean(simplifyState.output)) ||
    (mode === 'decimal' && Boolean(decimalState.output)) ||
    (mode === 'compare' && Boolean(compareState.output));

  return (
    <section
      id="calculator-workspace"
      aria-label="Interactive fraction calculator"
      className="rounded-xl border border-[#E2E6EC] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]"
    >
      {/* Mode selector bar */}
      <div className="border-b border-[#E2E6EC] px-4 py-3 sm:px-6">
        <div
          role="tablist"
          aria-label="Calculator modes"
          className="inline-flex w-full sm:w-auto flex-wrap gap-1 rounded-lg bg-[#F1F3F7] p-1"
        >
          {MODE_TABS.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => switchMode(tab.id)}
                className={`flex-1 sm:flex-none rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                  active
                    ? 'bg-white text-[#1E40AF] shadow-[0_1px_2px_rgba(17,24,39,0.08)]'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main two-column responsive stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Input controls */}
        <form onSubmit={handleSaveCurrent} className="lg:col-span-6 p-5 sm:p-6 lg:border-r lg:border-[#E2E6EC] space-y-5">
          {mode === 'calculate' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-end gap-4">
                <FractionFieldGroup
                  idPrefix="calc-a"
                  label="First fraction"
                  value={fractionA}
                  onChange={setFractionA}
                />

                <div className="flex sm:flex-col items-center justify-center gap-1.5" role="group" aria-label="Operation">
                  {OPERATIONS.map((op) => {
                    const active = operation === op.id;
                    return (
                      <button
                        key={op.id}
                        type="button"
                        onClick={() => setOperation(op.id)}
                        aria-label={op.label}
                        aria-pressed={active}
                        title={op.label}
                        className={`h-10 w-10 rounded-md font-mono text-lg font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                          active
                            ? 'bg-[#1E40AF] text-white'
                            : 'border border-[#CBD5E1] bg-white text-[#374151] hover:bg-[#F1F3F7]'
                        }`}
                      >
                        {op.symbol}
                      </button>
                    );
                  })}
                </div>

                <FractionFieldGroup
                  idPrefix="calc-b"
                  label="Second fraction"
                  value={fractionB}
                  onChange={setFractionB}
                />
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#6B7280]">Try an example</span>
                <div className="flex flex-wrap gap-2">
                  {CALC_EXAMPLES.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => {
                        setOperation(ex.operation);
                        setFractionA(ex.a);
                        setFractionB(ex.b);
                        const pa = parseFractionInput(ex.a, 'first fraction').value;
                        const pb = parseFractionInput(ex.b, 'second fraction').value;
                        if (pa && pb) {
                          const out = calculateFractions(pa, pb, ex.operation);
                          pushHistory({
                            mode: 'calculate',
                            expression: ex.label,
                            result: out.result.displayString,
                            payload: {
                              operation: ex.operation,
                              aWhole: ex.a.whole,
                              aNum: ex.a.numerator,
                              aDen: ex.a.denominator,
                              bWhole: ex.b.whole,
                              bNum: ex.b.numerator,
                              bDen: ex.b.denominator,
                            },
                          });
                        }
                      }}
                      className="rounded-md border border-[#E2E6EC] bg-[#F8F9FB] px-2.5 py-1.5 font-mono text-xs text-[#374151] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {mode === 'simplify' && (
            <>
              <div className="max-w-xs">
                <FractionFieldGroup
                  idPrefix="simp"
                  label="Fraction or mixed number to simplify"
                  value={simplifyInput}
                  onChange={setSimplifyInput}
                />
              </div>
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#6B7280]">Try an example</span>
                <div className="flex flex-wrap gap-2">
                  {SIMPLIFY_EXAMPLES.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => {
                        setSimplifyInput(ex.value);
                        const p = parseFractionInput(ex.value, 'fraction').value;
                        if (p) {
                          const out = simplifyFractionWithSteps(p);
                          pushHistory({
                            mode: 'simplify',
                            expression: `Simplify ${ex.label}`,
                            result: out.result.displayString,
                            payload: {
                              aWhole: ex.value.whole,
                              aNum: ex.value.numerator,
                              aDen: ex.value.denominator,
                            },
                          });
                        }
                      }}
                      className="rounded-md border border-[#E2E6EC] bg-[#F8F9FB] px-2.5 py-1.5 font-mono text-xs text-[#374151] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {mode === 'decimal' && (
            <>
              <div className="space-y-2 max-w-sm">
                <label htmlFor="decimal-input" className="block text-xs font-medium text-[#4B5563]">
                  Decimal number (positive or negative)
                </label>
                <input
                  id="decimal-input"
                  type="text"
                  inputMode="decimal"
                  placeholder="e.g. 0.75"
                  value={decimalInput}
                  onChange={(e) => setDecimalInput(e.target.value)}
                  className="h-14 w-full rounded-lg border border-[#CBD5E1] bg-[#F8F9FB] px-4 font-mono text-2xl font-semibold tabular-nums text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#1E40AF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                />
                <p className="text-xs text-[#6B7280]">
                  Enter up to 10 decimal places for an exact reduced fraction and mixed number.
                </p>
              </div>
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#6B7280]">Try an example</span>
                <div className="flex flex-wrap gap-2">
                  {DECIMAL_EXAMPLES.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setDecimalInput(val);
                        const res = decimalToFractionWithSteps(val);
                        if (res.output) {
                          pushHistory({
                            mode: 'decimal',
                            expression: `${val} to fraction`,
                            result: res.output.result.displayString,
                            payload: { decimal: val },
                          });
                        }
                      }}
                      className="rounded-md border border-[#E2E6EC] bg-[#F8F9FB] px-2.5 py-1.5 font-mono text-xs text-[#374151] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {mode === 'compare' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4">
                <FractionFieldGroup
                  idPrefix="cmp-a"
                  label="First fraction"
                  value={compareA}
                  onChange={setCompareA}
                />
                <div className="flex items-center justify-center">
                  <span className="font-mono text-sm font-semibold text-[#6B7280]">vs.</span>
                </div>
                <FractionFieldGroup
                  idPrefix="cmp-b"
                  label="Second fraction"
                  value={compareB}
                  onChange={setCompareB}
                />
              </div>
              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#6B7280]">Try an example</span>
                <div className="flex flex-wrap gap-2">
                  {COMPARE_EXAMPLES.map((ex) => (
                    <button
                      key={ex.label}
                      type="button"
                      onClick={() => {
                        setCompareA(ex.a);
                        setCompareB(ex.b);
                        const pa = parseFractionInput(ex.a, 'first fraction').value;
                        const pb = parseFractionInput(ex.b, 'second fraction').value;
                        if (pa && pb) {
                          const out = compareFractionsWithSteps(pa, pb);
                          pushHistory({
                            mode: 'compare',
                            expression: ex.label,
                            result: `${formatMixed(out.a)} ${out.relation} ${formatMixed(out.b)}`,
                            payload: {
                              aWhole: ex.a.whole,
                              aNum: ex.a.numerator,
                              aDen: ex.a.denominator,
                              bWhole: ex.b.whole,
                              bNum: ex.b.numerator,
                              bDen: ex.b.denominator,
                            },
                          });
                        }
                      }}
                      className="rounded-md border border-[#E2E6EC] bg-[#F8F9FB] px-2.5 py-1.5 font-mono text-xs text-[#374151] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="submit"
              disabled={Boolean(activeError)}
              className="rounded-md bg-[#1E40AF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D358F] disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
            >
              Save to History
            </button>
            {(mode === 'calculate' || mode === 'compare') && (
              <button
                type="button"
                onClick={handleSwap}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#374151] hover:bg-[#F1F3F7] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                Swap
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#374151] hover:bg-[#F1F3F7] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        </form>

        {/* Right: Live answer & equivalent forms */}
        <div
          className="lg:col-span-6 p-5 sm:p-6 bg-[#F8F9FB]/55 flex flex-col justify-between gap-5"
          aria-live="polite"
        >
          {activeError ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
              <div>
                <p className="font-semibold">Check your input</p>
                <p className="mt-1 text-red-800">{activeError}</p>
              </div>
            </div>
          ) : mode === 'calculate' && calcState.output ? (
            <ResultSummary
              kicker={`${OPERATION_LABELS[calcState.output.operation]} result`}
              expression={
                <span className="inline-flex flex-wrap items-center gap-2 text-[#4B5563]">
                  <FractionDisplay rational={calcState.output.a} size="sm" />
                  <span className="font-mono font-semibold">{OPERATION_SYMBOLS[calcState.output.operation]}</span>
                  <FractionDisplay rational={calcState.output.b} size="sm" />
                  <span className="font-mono">=</span>
                </span>
              }
              primary={calcState.output.result}
              copied={copied}
              onCopy={handleCopy}
            />
          ) : mode === 'simplify' && simplifyState.output ? (
            <ResultSummary
              kicker={`Simplified form · GCD is ${simplifyState.output.gcd.toString()}`}
              expression={
                <span className="inline-flex items-center gap-2 text-[#4B5563]">
                  <FractionDisplay rational={simplifyState.output.original} asImproper size="sm" />
                  <span className="font-mono">=</span>
                </span>
              }
              primary={simplifyState.output.result}
              copied={copied}
              onCopy={handleCopy}
            />
          ) : mode === 'decimal' && decimalState.output ? (
            <ResultSummary
              kicker="Converted fraction"
              expression={
                <span className="font-mono text-sm font-medium text-[#4B5563]">
                  {decimalState.output.rawInput} =
                </span>
              }
              primary={decimalState.output.result}
              copied={copied}
              onCopy={handleCopy}
            />
          ) : mode === 'compare' && compareState.output ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">Comparison result</p>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-[#0F766E]">
                    <FractionDisplay rational={compareState.output.a} size="lg" />
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#0F766E] font-mono text-2xl font-bold text-white"
                      aria-label={compareState.output.relationLabel}
                    >
                      {compareState.output.relation}
                    </span>
                    <FractionDisplay rational={compareState.output.b} size="lg" />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!hasResult}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F7] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#0F766E]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-[#E2E6EC] pt-4 text-sm">
                <div>
                  <span className="block text-xs text-[#6B7280]">Relationship</span>
                  <span className="font-semibold text-[#111827] capitalize">
                    {compareState.output.relationLabel}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#6B7280]">Difference</span>
                  <span className="font-mono font-semibold tabular-nums text-[#111827]">
                    {compareState.output.difference.displayString}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#6B7280]">Common denominator</span>
                  <span className="font-mono font-semibold tabular-nums text-[#111827]">
                    {compareState.output.commonDen.toString()}
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* Visual fraction bars */}
          {!activeError && (
            <div className="space-y-3 border-t border-[#E2E6EC] pt-4">
              <p className="text-xs font-semibold text-[#374151]">Visual fraction bars</p>
              {mode === 'calculate' && calcState.output && (() => {
                const { a, b, result } = calcState.output;
                const vals = [
                  Math.abs(Number(a.num) / Number(a.den)),
                  Math.abs(Number(b.num) / Number(b.den)),
                  Math.abs(result.numericValue),
                ].filter((v) => Number.isFinite(v));
                const maxRaw = Math.max(1, ...vals);
                const scaleMax = Math.ceil(maxRaw);
                return (
                  <div className="space-y-3">
                    <FractionBar label="First fraction" rational={a} scaleMax={scaleMax} tone="primary" />
                    <FractionBar label="Second fraction" rational={b} scaleMax={scaleMax} tone="secondary" />
                    <FractionBar label="Result" rational={result.improper} scaleMax={scaleMax} tone="result" />
                  </div>
                );
              })()}
              {mode === 'simplify' && simplifyState.output && (() => {
                const r = simplifyState.output.result;
                const scaleMax = Math.max(1, Math.ceil(Math.abs(r.numericValue)));
                return (
                  <FractionBar label="Simplified fraction" rational={r.improper} scaleMax={scaleMax} tone="result" />
                );
              })()}
              {mode === 'decimal' && decimalState.output && (() => {
                const r = decimalState.output.result;
                const scaleMax = Math.max(1, Math.ceil(Math.abs(r.numericValue)));
                return (
                  <FractionBar
                    label={`Value of ${decimalState.output.rawInput}`}
                    rational={r.improper}
                    scaleMax={scaleMax}
                    tone="result"
                  />
                );
              })()}
              {mode === 'compare' && compareState.output && (() => {
                const { a, b, formattedA, formattedB } = compareState.output;
                const maxRaw = Math.max(
                  1,
                  Math.abs(formattedA.numericValue),
                  Math.abs(formattedB.numericValue)
                );
                const scaleMax = Math.ceil(maxRaw);
                return (
                  <div className="space-y-3">
                    <FractionBar label="First fraction" rational={a} scaleMax={scaleMax} tone="primary" />
                    <FractionBar label="Second fraction" rational={b} scaleMax={scaleMax} tone="secondary" />
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>

      {/* Step-by-step working */}
      {!activeError && (
        <div className="border-t border-[#E2E6EC] p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold text-[#111827]">Step-by-step solution</h2>
          <ol className="mt-4 divide-y divide-[#E2E6EC]">
            {(mode === 'calculate'
              ? calcState.output?.steps
              : mode === 'simplify'
                ? simplifyState.output?.steps
                : mode === 'decimal'
                  ? decimalState.output?.steps
                  : compareState.output?.steps
            )?.map((step, idx) => (
              <li key={step.title} className="py-3.5 first:pt-0 last:pb-0 flex gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F1F3F7] font-mono text-xs font-semibold tabular-nums text-[#1E40AF]">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-sm font-semibold text-[#111827]">{step.title}</p>
                  <p className="text-sm leading-relaxed text-[#4B5563]">{step.explanation}</p>
                  {step.equation && (
                    <p className="mt-1.5 overflow-x-auto rounded-md bg-[#F8F9FB] border border-[#E2E6EC] px-3 py-2 font-mono text-xs sm:text-sm tabular-nums text-[#111827]">
                      {step.equation}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Local calculation history */}
      {history.length > 0 && (
        <div className="border-t border-[#E2E6EC] bg-[#F8F9FB]/50 px-5 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#374151]">
              <History className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
              <span>Recent history (saved locally)</span>
            </div>
            <button
              type="button"
              onClick={clearHistory}
              className="text-xs font-medium text-[#6B7280] hover:text-red-700 cursor-pointer"
            >
              Clear all
            </button>
          </div>
          <ul className="mt-3 divide-y divide-[#E2E6EC] border border-[#E2E6EC] rounded-lg bg-white overflow-hidden">
            {history.slice(0, 6).map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 px-3 py-2 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => loadHistoryItem(item)}
                  className="flex flex-1 min-w-0 items-center justify-between gap-3 text-left hover:text-[#1E40AF] cursor-pointer"
                >
                  <span className="font-mono tabular-nums truncate text-[#374151]">{item.expression}</span>
                  <span className="font-mono font-semibold tabular-nums whitespace-nowrap shrink-0 text-[#0F766E]">
                    = {item.result}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteHistoryItem(item.id)}
                  aria-label={`Remove ${item.expression} from history`}
                  className="p-1 text-[#9CA3AF] hover:text-red-700 cursor-pointer shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

interface ResultSummaryProps {
  kicker: string;
  expression: React.ReactNode;
  primary: {
    improper: { num: bigint; den: bigint };
    simplifiedString: string;
    mixedString: string | null;
    decimalString: string;
    isRepeating: boolean;
    percentString: string;
  };
  copied: boolean;
  onCopy: () => void;
}

function ResultSummary({ kicker, expression, primary, copied, onCopy }: ResultSummaryProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-[#6B7280]">{kicker}</p>
          <div className="flex flex-wrap items-center gap-3">
            {expression}
            <span className="text-[#0F766E]">
              <FractionDisplay rational={primary.improper} size="xl" />
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F7] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[#0F766E]" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3 border-t border-[#E2E6EC] pt-4 text-sm">
        <div>
          <dt className="text-xs text-[#6B7280]">Simplified</dt>
          <dd className="mt-0.5 font-mono font-semibold tabular-nums text-[#111827]">
            {primary.simplifiedString}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#6B7280]">Mixed number</dt>
          <dd className="mt-0.5 font-mono font-semibold tabular-nums text-[#111827]">
            {primary.mixedString ?? '—'}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#6B7280]">
            Decimal{primary.isRepeating ? ' (rounded)' : ''}
          </dt>
          <dd className="mt-0.5 font-mono font-semibold tabular-nums text-[#111827]">
            {primary.decimalString}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-[#6B7280]">Percentage</dt>
          <dd className="mt-0.5 font-mono font-semibold tabular-nums text-[#111827]">
            {primary.percentString}
          </dd>
        </div>
      </dl>
    </div>
  );
}
