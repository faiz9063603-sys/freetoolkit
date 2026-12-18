export interface PercentageResult {
  value: number;
  formula: string;
}

export function calcPercentOf(percent: number, base: number): PercentageResult {
  const value = (percent / 100) * base;
  return {
    value: roundPrecision(value),
    formula: `(${percent} ÷ 100) × ${base} = ${roundPrecision(value)}`,
  };
}

export function calcWhatPercent(part: number, whole: number): PercentageResult {
  if (whole === 0) {
    return { value: 0, formula: 'Cannot divide by zero' };
  }
  const value = (part / whole) * 100;
  return {
    value: roundPrecision(value),
    formula: `(${part} ÷ ${whole}) × 100 = ${roundPrecision(value)}%`,
  };
}

export function calcPercentChange(from: number, to: number): PercentageResult {
  if (from === 0) {
    return { value: 0, formula: 'Starting value cannot be zero' };
  }
  const value = ((to - from) / Math.abs(from)) * 100;
  const label = value >= 0 ? 'increase' : 'decrease';
  return {
    value: roundPrecision(value),
    formula: `((${to} − ${from}) ÷ ${Math.abs(from)}) × 100 = ${roundPrecision(value)}% (${label})`,
  };
}

export interface AgeResult {
  valid: boolean;
  error?: string;
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  totalDays: number;
  totalHours: number;
  bornWeekday: string;
  daysUntilNextBirthday: number;
}

export function calculateAge(birthDateStr: string, targetDateStr: string): AgeResult {
  const empty: AgeResult = {
    valid: false,
    years: 0,
    months: 0,
    days: 0,
    totalMonths: 0,
    totalWeeks: 0,
    totalDays: 0,
    totalHours: 0,
    bornWeekday: '',
    daysUntilNextBirthday: 0,
  };

  if (!birthDateStr || !targetDateStr) {
    return { ...empty, error: 'Please select both dates.' };
  }

  const [by, bm, bd] = birthDateStr.split('-').map(Number);
  const [ty, tm, td] = targetDateStr.split('-').map(Number);
  const birth = new Date(Date.UTC(by, bm - 1, bd));
  const target = new Date(Date.UTC(ty, tm - 1, td));

  if (Number.isNaN(birth.getTime()) || Number.isNaN(target.getTime())) {
    return { ...empty, error: 'Invalid date format.' };
  }

  if (birth.getTime() > target.getTime()) {
    return { ...empty, error: 'Date of birth cannot be after the target date.' };
  }

  let years = ty - by;
  let months = tm - bm;
  let days = td - bd;

  if (days < 0) {
    months -= 1;
    const prevMonthDays = new Date(Date.UTC(ty, tm - 1, 0)).getUTCDate();
    days += prevMonthDays;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const msPerDay = 86_400_000;
  const totalDays = Math.floor((target.getTime() - birth.getTime()) / msPerDay);
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;
  const totalHours = totalDays * 24;

  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const bornWeekday = weekdays[birth.getUTCDay()];

  let nextBirthday = new Date(Date.UTC(ty, bm - 1, bd));
  if (nextBirthday.getTime() < target.getTime()) {
    nextBirthday = new Date(Date.UTC(ty + 1, bm - 1, bd));
  }
  const daysUntilNextBirthday = Math.round((nextBirthday.getTime() - target.getTime()) / msPerDay);

  return {
    valid: true,
    years,
    months,
    days,
    totalMonths,
    totalWeeks,
    totalDays,
    totalHours,
    bornWeekday,
    daysUntilNextBirthday,
  };
}

export interface BmiResult {
  valid: boolean;
  bmi: number;
  category: 'Underweight' | 'Normal weight' | 'Overweight' | 'Obesity';
  healthyMinKg: number;
  healthyMaxKg: number;
  healthyMinLbs: number;
  healthyMaxLbs: number;
}

export function calculateBmiMetric(weightKg: number, heightCm: number): BmiResult {
  if (weightKg <= 0 || heightCm <= 0 || !Number.isFinite(weightKg) || !Number.isFinite(heightCm)) {
    return {
      valid: false,
      bmi: 0,
      category: 'Normal weight',
      healthyMinKg: 0,
      healthyMaxKg: 0,
      healthyMinLbs: 0,
      healthyMaxLbs: 0,
    };
  }
  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));
  let category: BmiResult['category'] = 'Normal weight';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal weight';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obesity';

  const healthyMinKg = Number((18.5 * heightM * heightM).toFixed(1));
  const healthyMaxKg = Number((24.9 * heightM * heightM).toFixed(1));
  const healthyMinLbs = Number((healthyMinKg * 2.20462).toFixed(1));
  const healthyMaxLbs = Number((healthyMaxKg * 2.20462).toFixed(1));

  return {
    valid: true,
    bmi,
    category,
    healthyMinKg,
    healthyMaxKg,
    healthyMinLbs,
    healthyMaxLbs,
  };
}

export function imperialToMetric(feet: number, inches: number, pounds: number): { weightKg: number; heightCm: number } {
  const totalInches = Math.max(0, feet) * 12 + Math.max(0, inches);
  return {
    heightCm: totalInches * 2.54,
    weightKg: Math.max(0, pounds) * 0.45359237,
  };
}

export interface DiscountResult {
  originalPrice: number;
  discountAmount: number;
  priceAfterDiscount: number;
  taxAmount: number;
  finalPrice: number;
  effectiveDiscountPercent: number;
}

export function calculateDiscount(
  price: number,
  discountPercent: number,
  extraDiscountPercent = 0,
  taxPercent = 0
): DiscountResult {
  const safePrice = Math.max(0, price);
  const d1 = Math.min(100, Math.max(0, discountPercent));
  const d2 = Math.min(100, Math.max(0, extraDiscountPercent));
  const tax = Math.max(0, taxPercent);

  const afterFirst = safePrice * (1 - d1 / 100);
  const afterSecond = afterFirst * (1 - d2 / 100);
  const discountAmount = roundCurrency(safePrice - afterSecond);
  const priceAfterDiscount = roundCurrency(afterSecond);
  const taxAmount = roundCurrency(afterSecond * (tax / 100));
  const finalPrice = roundCurrency(afterSecond + taxAmount);
  const effectiveDiscountPercent =
    safePrice > 0 ? roundPrecision(((safePrice - afterSecond) / safePrice) * 100) : 0;

  return {
    originalPrice: roundCurrency(safePrice),
    discountAmount,
    priceAfterDiscount,
    taxAmount,
    finalPrice,
    effectiveDiscountPercent,
  };
}

export function evaluateCalculatorExpression(expression: string): { ok: true; result: string } | { ok: false; error: string } {
  const normalized = expression
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .trim();

  if (!normalized) {
    return { ok: false, error: 'Empty expression' };
  }

  // Strictly tokenize numbers, operators, and parentheses — no eval
  const tokens = normalized.match(/\d+(?:\.\d+)?|[+\-*/()%]/g);
  if (!tokens || tokens.join('') !== normalized.replace(/\s+/g, '')) {
    return { ok: false, error: 'Invalid characters' };
  }

  try {
    let idx = 0;

    function parseExpression(): number {
      let left = parseTerm();
      while (idx < tokens!.length && (tokens![idx] === '+' || tokens![idx] === '-')) {
        const op = tokens![idx++];
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm(): number {
      let left = parseFactor();
      while (idx < tokens!.length && (tokens![idx] === '*' || tokens![idx] === '/')) {
        const op = tokens![idx++];
        const right = parseFactor();
        if (op === '/') {
          if (right === 0) throw new Error('Division by zero');
          left = left / right;
        } else {
          left = left * right;
        }
      }
      return left;
    }

    function parseFactor(): number {
      const token = tokens![idx];
      if (token === '-') {
        idx++;
        return -parseFactor();
      }
      if (token === '+') {
        idx++;
        return parseFactor();
      }
      if (token === '(') {
        idx++;
        const val = parseExpression();
        if (tokens![idx] !== ')') throw new Error('Mismatched parentheses');
        idx++;
        return applyTrailingPercent(val);
      }
      if (token !== undefined && /^\d+(?:\.\d+)?$/.test(token)) {
        idx++;
        return applyTrailingPercent(Number(token));
      }
      throw new Error('Unexpected syntax');
    }

    function applyTrailingPercent(val: number): number {
      if (tokens![idx] === '%') {
        idx++;
        return val / 100;
      }
      return val;
    }

    const value = parseExpression();
    if (idx !== tokens.length || !Number.isFinite(value)) {
      return { ok: false, error: 'Invalid expression' };
    }

    const rounded = Number(value.toPrecision(12));
    return { ok: true, result: String(rounded) };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Error' };
  }
}

function roundPrecision(n: number): number {
  return Number(n.toFixed(4));
}

function roundCurrency(n: number): number {
  return Number(n.toFixed(2));
}
