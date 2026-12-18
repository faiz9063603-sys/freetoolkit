import React, { useEffect, useMemo, useState } from 'react';
import { Delete, RotateCcw } from 'lucide-react';
import {
  calcPercentChange,
  calcPercentOf,
  calcWhatPercent,
  calculateAge,
  calculateBmiMetric,
  calculateDiscount,
  evaluateCalculatorExpression,
  imperialToMetric,
} from '../../utils/calculatorTools';

export const PercentageCalculatorTool: React.FC = () => {
  const [mode, setMode] = useState<'of' | 'what' | 'change'>('of');
  const [a, setA] = useState('20');
  const [b, setB] = useState('150');

  const numA = parseFloat(a);
  const numB = parseFloat(b);
  const hasValidNumbers = Number.isFinite(numA) && Number.isFinite(numB);

  const result = useMemo(() => {
    if (!hasValidNumbers) return null;
    if (mode === 'of') return calcPercentOf(numA, numB);
    if (mode === 'what') return calcWhatPercent(numA, numB);
    return calcPercentChange(numA, numB);
  }, [mode, numA, numB, hasValidNumbers]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 space-y-6">
      <div
        role="tablist"
        aria-label="Percentage mode"
        className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-950"
      >
        {[
          { id: 'of' as const, label: 'What is X% of Y?' },
          { id: 'what' as const, label: 'X is what % of Y?' },
          { id: 'change' as const, label: '% Change (X to Y)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              mode === tab.id
                ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pct-input-a"
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            {mode === 'of'
              ? 'Percentage (%)'
              : mode === 'what'
              ? 'Part Value (X)'
              : 'Starting Value (From)'}
          </label>
          <input
            id="pct-input-a"
            type="number"
            step="any"
            value={a}
            onChange={(e) => setA(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-base tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label
            htmlFor="pct-input-b"
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            {mode === 'of'
              ? 'Base Value (Y)'
              : mode === 'what'
              ? 'Whole Value (Y)'
              : 'Ending Value (To)'}
          </label>
          <input
            id="pct-input-b"
            type="number"
            step="any"
            value={b}
            onChange={(e) => setB(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-base tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Result</p>
        <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-blue-600 dark:text-blue-400">
          {result
            ? `${result.value}${mode === 'of' ? '' : '%'}`
            : 'Enter valid numbers'}
        </p>
        {result && (
          <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-400">
            Formula: {result.formula}
          </p>
        )}
      </div>
    </div>
  );
};

export const AgeCalculatorTool: React.FC = () => {
  const todayIso = new Date().toISOString().slice(0, 10);
  const [birthDate, setBirthDate] = useState('1998-06-15');
  const [targetDate, setTargetDate] = useState(todayIso);

  const age = useMemo(
    () => calculateAge(birthDate, targetDate),
    [birthDate, targetDate]
  );

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="age-birth-date"
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Date of Birth
          </label>
          <input
            id="age-birth-date"
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label
            htmlFor="age-target-date"
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Calculate Age As Of
          </label>
          <input
            id="age-target-date"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>

      {!age.valid ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
        >
          {age.error}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Exact Chronological Age
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-slate-900 dark:text-slate-100">
              <span className="text-blue-600 dark:text-blue-400">{age.years}</span> years,{' '}
              <span className="text-purple-600 dark:text-purple-400">{age.months}</span> months,{' '}
              <span>{age.days}</span> days
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              Born on a <strong className="font-semibold text-slate-800 dark:text-slate-200">{age.bornWeekday}</strong> ·{' '}
              {age.daysUntilNextBirthday === 0
                ? 'Happy Birthday today!'
                : `${age.daysUntilNextBirthday} days until next birthday`}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Total Months', value: age.totalMonths.toLocaleString() },
              { label: 'Total Weeks', value: age.totalWeeks.toLocaleString() },
              { label: 'Total Days', value: age.totalDays.toLocaleString() },
              { label: 'Total Hours', value: age.totalHours.toLocaleString() },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">{m.label}</p>
                <p className="mt-1 font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const BmiCalculatorTool: React.FC = () => {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [heightCm, setHeightCm] = useState('175');
  const [weightKg, setWeightKg] = useState('70');
  const [feet, setFeet] = useState('5');
  const [inches, setInches] = useState('9');
  const [pounds, setPounds] = useState('154');

  const result = useMemo(() => {
    if (unit === 'metric') {
      return calculateBmiMetric(parseFloat(weightKg), parseFloat(heightCm));
    }
    const conv = imperialToMetric(
      parseFloat(feet) || 0,
      parseFloat(inches) || 0,
      parseFloat(pounds) || 0
    );
    return calculateBmiMetric(conv.weightKg, conv.heightCm);
  }, [unit, heightCm, weightKg, feet, inches, pounds]);

  const categoryColor =
    result.category === 'Normal weight'
      ? 'text-emerald-700 dark:text-emerald-400'
      : result.category === 'Underweight'
      ? 'text-blue-700 dark:text-blue-400'
      : result.category === 'Overweight'
      ? 'text-amber-700 dark:text-amber-400'
      : 'text-red-700 dark:text-red-400';

  const markerPercent = result.valid
    ? Math.min(100, Math.max(0, ((result.bmi - 12) / (40 - 12)) * 100))
    : 0;

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
        <button
          type="button"
          onClick={() => setUnit('metric')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            unit === 'metric'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          Metric (cm / kg)
        </button>
        <button
          type="button"
          onClick={() => setUnit('imperial')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            unit === 'imperial'
              ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          Imperial (ft, in / lbs)
        </button>
      </div>

      {unit === 'metric' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="bmi-height-cm"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Height (cm)
            </label>
            <input
              id="bmi-height-cm"
              type="number"
              min="50"
              max="260"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-base tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label
              htmlFor="bmi-weight-kg"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Weight (kg)
            </label>
            <input
              id="bmi-weight-kg"
              type="number"
              min="10"
              max="400"
              step="0.1"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-base tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="bmi-feet"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Feet
            </label>
            <input
              id="bmi-feet"
              type="number"
              min="1"
              max="8"
              value={feet}
              onChange={(e) => setFeet(e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-base tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label
              htmlFor="bmi-inches"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Inches
            </label>
            <input
              id="bmi-inches"
              type="number"
              min="0"
              max="11"
              value={inches}
              onChange={(e) => setInches(e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-base tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label
              htmlFor="bmi-pounds"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Weight (lbs)
            </label>
            <input
              id="bmi-pounds"
              type="number"
              min="20"
              max="800"
              value={pounds}
              onChange={(e) => setPounds(e.target.value)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-base tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>
      )}

      {result.valid ? (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Your BMI Score
              </p>
              <p className="mt-1 font-mono text-4xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {result.bmi}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Classification
              </p>
              <p className={`mt-1 font-display text-lg font-bold ${categoryColor}`}>
                {result.category}
              </p>
            </div>
          </div>

          {/* Visual BMI Range Bar */}
          <div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-blue-500 via-emerald-500 via-55% to-red-500">
              <div
                aria-hidden="true"
                className="absolute top-0 h-3 w-1.5 -translate-x-1/2 bg-slate-950 ring-2 ring-white dark:bg-white dark:ring-slate-950"
                style={{ left: `${markerPercent}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span>Underweight (&lt;18.5)</span>
              <span>Normal (18.5–24.9)</span>
              <span>Overweight (25–29.9)</span>
              <span>30+</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            Estimated healthy weight range for your height:{' '}
            <strong className="font-mono text-slate-900 dark:text-slate-200">
              {unit === 'metric'
                ? `${result.healthyMinKg} – ${result.healthyMaxKg} kg`
                : `${result.healthyMinLbs} – ${result.healthyMaxLbs} lbs`}
            </strong>
          </p>
        </div>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Enter positive height and weight values to calculate your BMI.
        </p>
      )}
    </div>
  );
};

export const DiscountCalculatorTool: React.FC = () => {
  const [price, setPrice] = useState('120');
  const [discount, setDiscount] = useState('25');
  const [extraDiscount, setExtraDiscount] = useState('0');
  const [taxRate, setTaxRate] = useState('0');

  const res = useMemo(
    () =>
      calculateDiscount(
        parseFloat(price) || 0,
        parseFloat(discount) || 0,
        parseFloat(extraDiscount) || 0,
        parseFloat(taxRate) || 0
      ),
    [price, discount, extraDiscount, taxRate]
  );

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="disc-price" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Original Price ($)
          </label>
          <input
            id="disc-price"
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label htmlFor="disc-pct" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Discount (%)
          </label>
          <input
            id="disc-pct"
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label htmlFor="disc-extra" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Extra Coupon (%)
          </label>
          <input
            id="disc-extra"
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={extraDiscount}
            onChange={(e) => setExtraDiscount(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label htmlFor="disc-tax" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Sales Tax (%)
          </label>
          <input
            id="disc-tax"
            type="number"
            min="0"
            max="50"
            step="0.1"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-xs text-slate-500 dark:text-slate-400">Final Total</p>
          <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-blue-600 dark:text-blue-400">
            ${res.finalPrice.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Includes ${res.taxAmount.toFixed(2)} tax
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-xs text-slate-500 dark:text-slate-400">You Save</p>
          <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-purple-600 dark:text-purple-400">
            ${res.discountAmount.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {res.effectiveDiscountPercent}% effective discount
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-xs text-slate-500 dark:text-slate-400">Pre-Tax Sale Price</p>
          <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
            ${res.priceAfterDiscount.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Original ${res.originalPrice.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export const SimpleCalculatorTool: React.FC = () => {
  const [expression, setExpression] = useState('');
  const [displayResult, setDisplayResult] = useState('0');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [history, setHistory] = useState<Array<{ expr: string; res: string }>>([]);

  const appendToken = (token: string) => {
    setErrorMsg(null);
    setExpression((prev) => prev + token);
  };

  const clearAll = () => {
    setExpression('');
    setDisplayResult('0');
    setErrorMsg(null);
  };

  const backspace = () => {
    setErrorMsg(null);
    setExpression((prev) => prev.slice(0, -1));
  };

  const evaluate = () => {
    if (!expression.trim()) return;
    const evalRes = evaluateCalculatorExpression(expression);
    if (evalRes.ok) {
      setDisplayResult(evalRes.result);
      setHistory((prev) => [{ expr: expression, res: evalRes.result }, ...prev.slice(0, 14)]);
      setExpression(evalRes.result);
      setErrorMsg(null);
    } else {
      setErrorMsg(evalRes.error);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (/^[0-9.()+\-*/%]$/.test(e.key)) {
        e.preventDefault();
        const mapped =
          e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key === '-' ? '−' : e.key;
        appendToken(mapped);
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        evaluate();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        clearAll();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const keys = [
    { label: 'C', action: clearAll, style: 'secondary' },
    { label: '(', action: () => appendToken('('), style: 'secondary' },
    { label: ')', action: () => appendToken(')'), style: 'secondary' },
    { label: '÷', action: () => appendToken('÷'), style: 'operator' },
    { label: '7', action: () => appendToken('7'), style: 'digit' },
    { label: '8', action: () => appendToken('8'), style: 'digit' },
    { label: '9', action: () => appendToken('9'), style: 'digit' },
    { label: '×', action: () => appendToken('×'), style: 'operator' },
    { label: '4', action: () => appendToken('4'), style: 'digit' },
    { label: '5', action: () => appendToken('5'), style: 'digit' },
    { label: '6', action: () => appendToken('6'), style: 'digit' },
    { label: '−', action: () => appendToken('−'), style: 'operator' },
    { label: '1', action: () => appendToken('1'), style: 'digit' },
    { label: '2', action: () => appendToken('2'), style: 'digit' },
    { label: '3', action: () => appendToken('3'), style: 'digit' },
    { label: '+', action: () => appendToken('+'), style: 'operator' },
    { label: '0', action: () => appendToken('0'), style: 'digit' },
    { label: '.', action: () => appendToken('.'), style: 'digit' },
    { label: '%', action: () => appendToken('%'), style: 'secondary' },
    { label: '=', action: evaluate, style: 'equals' },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        {/* Display */}
        <div
          aria-live="polite"
          className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-right dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="min-h-[1.25rem] truncate font-mono text-sm text-slate-500 dark:text-slate-400">
            {expression || '0'}
          </div>
          <div
            data-testid="calc-display"
            className="mt-1 truncate font-mono text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100"
          >
            {errorMsg ? errorMsg : displayResult}
          </div>
        </div>

        <div className="mb-3 flex justify-end">
          <button
            type="button"
            onClick={backspace}
            aria-label="Backspace"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Delete className="h-3.5 w-3.5" aria-hidden="true" />
            Backspace
          </button>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-2.5">
          {keys.map((k) => {
            let btnClass =
              'bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700';
            if (k.style === 'secondary') {
              btnClass =
                'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-700';
            } else if (k.style === 'operator') {
              btnClass =
                'bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300 dark:hover:bg-blue-900';
            } else if (k.style === 'equals') {
              btnClass =
                'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-95';
            }

            return (
              <button
                key={k.label}
                type="button"
                onClick={k.action}
                className={`h-13 rounded-xl font-mono text-lg font-semibold transition-colors ${btnClass}`}
              >
                {k.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* History Tape */}
      <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            Calculation History
          </h2>
          <button
            type="button"
            onClick={() => setHistory([])}
            disabled={history.length === 0}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 disabled:opacity-40 dark:text-slate-400 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>

        {history.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Your recent calculations will appear here. Click any entry to reuse its result.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
            {history.map((item, idx) => (
              <li key={`${item.expr}-${idx}`}>
                <button
                  type="button"
                  onClick={() => {
                    setExpression(item.res);
                    setDisplayResult(item.res);
                    setErrorMsg(null);
                  }}
                  className="flex w-full items-center justify-between gap-3 py-2.5 text-left hover:bg-slate-50 px-2 rounded-lg dark:hover:bg-slate-800/60"
                >
                  <span className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.expr}
                  </span>
                  <span className="font-mono text-sm font-bold tabular-nums text-blue-600 dark:text-blue-400">
                    = {item.res}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
