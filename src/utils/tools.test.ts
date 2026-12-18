import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeText,
  convertCase,
  cleanExtraSpaces,
  reverseText,
} from './textTools';
import {
  calcPercentOf,
  calcWhatPercent,
  calcPercentChange,
  calculateAge,
  calculateBmiMetric,
  imperialToMetric,
  calculateDiscount,
  evaluateCalculatorExpression,
} from './calculatorTools';
import {
  formatBytes,
  computeAspectDimensions,
  parsePageRange,
  calcSavingsPercent,
} from './pdfImageHelpers';

test('analyzeText counts words, characters, sentences, and paragraphs accurately', () => {
  const sample = 'Hello world! This is FreeToolKit.\n\nSecond paragraph here.';
  const res = analyzeText(sample);
  assert.equal(res.words, 8);
  assert.equal(res.sentences, 3);
  assert.equal(res.paragraphs, 2);
  assert.equal(res.lines, 3);
  assert.equal(res.characters, sample.length);
  assert.ok(res.charactersNoSpaces < res.characters);
});

test('convertCase transforms strings across all modes', () => {
  assert.equal(convertCase('hello world', 'upper'), 'HELLO WORLD');
  assert.equal(convertCase('HELLO WORLD', 'lower'), 'hello world');
  assert.equal(convertCase('the lord of the rings', 'title'), 'The Lord of the Rings');
  assert.equal(convertCase('hello world. new sentence!', 'sentence'), 'Hello world. New sentence!');
  assert.equal(convertCase('Free Tool Kit', 'camel'), 'freeToolKit');
  assert.equal(convertCase('freeToolKit', 'snake'), 'free_tool_kit');
  assert.equal(convertCase('freeToolKit', 'kebab'), 'free-tool-kit');
});

test('cleanExtraSpaces collapses multiple spaces and trims lines', () => {
  const { cleaned, removedCount } = cleanExtraSpaces('  hello   world \n\n  foo   bar  ', {
    collapseMultipleSpaces: true,
    trimLineEdges: true,
    removeBlankLines: true,
    tabsToSpaces: true,
  });
  assert.equal(cleaned, 'hello world\nfoo bar');
  assert.ok(removedCount > 0);
});

test('reverseText handles all 4 reversal modes', () => {
  assert.equal(reverseText('abc def', 'all-characters'), 'fed cba');
  assert.equal(reverseText('one two three', 'word-order'), 'three two one');
  assert.equal(reverseText('one two', 'each-word'), 'eno owt');
  assert.equal(reverseText('first\nsecond', 'line-order'), 'second\nfirst');
});

test('percentage calculations return exact values', () => {
  assert.equal(calcPercentOf(15, 200).value, 30);
  assert.equal(calcWhatPercent(25, 200).value, 12.5);
  assert.equal(calcPercentChange(100, 125).value, 25);
  assert.equal(calcPercentChange(100, 80).value, -20);
});

test('calculateAge computes exact years, months, and days', () => {
  const res = calculateAge('2000-03-15', '2026-05-20');
  assert.equal(res.valid, true);
  assert.equal(res.years, 26);
  assert.equal(res.months, 2);
  assert.equal(res.days, 5);
  assert.equal(res.bornWeekday, 'Wednesday');
});

test('BMI calculator computes category and imperial conversion', () => {
  const res = calculateBmiMetric(70, 175);
  assert.equal(res.valid, true);
  assert.equal(res.bmi, 22.9);
  assert.equal(res.category, 'Normal weight');

  const metric = imperialToMetric(5, 10, 160);
  assert.ok(metric.heightCm > 177 && metric.heightCm < 178);
  assert.ok(metric.weightKg > 72 && metric.weightKg < 73);
});

test('discount calculator handles stackable discounts and tax', () => {
  const res = calculateDiscount(100, 20, 10, 5);
  assert.equal(res.priceAfterDiscount, 72);
  assert.equal(res.discountAmount, 28);
  assert.equal(res.taxAmount, 3.6);
  assert.equal(res.finalPrice, 75.6);
});

test('simple calculator parser evaluates arithmetic safely', () => {
  assert.deepEqual(evaluateCalculatorExpression('7 × 8'), { ok: true, result: '56' });
  assert.deepEqual(evaluateCalculatorExpression('(10 + 5) * 2 - 4 ÷ 2'), { ok: true, result: '28' });
  assert.equal(evaluateCalculatorExpression('10 ÷ 0').ok, false);
});

test('PDF and image helpers parse page ranges and resize ratios', () => {
  assert.deepEqual(parsePageRange('1-3, 5', 6), { valid: true, indices: [0, 1, 2, 4] });
  assert.equal(parsePageRange('1-8', 5).valid, false);
  assert.deepEqual(computeAspectDimensions(1600, 900, 'width', 800), { width: 800, height: 450 });
  assert.equal(formatBytes(1536), '1.5 KB');
  assert.equal(calcSavingsPercent(1000, 400), 60);
});
