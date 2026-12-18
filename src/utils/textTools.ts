export interface TextAnalysis {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  utf8Bytes: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
  topKeywords: Array<{ word: string; count: number; density: number }>;
}

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have',
  'has', 'had', 'do', 'does', 'did', 'it', 'its', 'this', 'that', 'these',
  'those', 'as', 'from', 'if', 'so', 'not', 'no', 'can', 'will', 'just',
  'you', 'your', 'we', 'our', 'they', 'their', 'he', 'she', 'his', 'her',
]);

export function analyzeText(input: string): TextAnalysis {
  const characters = input.length;
  const charactersNoSpaces = input.replace(/\s/g, '').length;
  const trimmed = input.trim();
  const wordMatches = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const words = wordMatches.length;

  const sentences = trimmed
    ? trimmed.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim().length > 0).length
    : 0;

  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
    : 0;

  const lines = input === '' ? 0 : input.split(/\r?\n/).length;
  const utf8Bytes = new TextEncoder().encode(input).length;

  const readingTimeMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 225));
  const speakingTimeMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 135));

  const freqMap = new Map<string, number>();
  for (const raw of wordMatches) {
    const cleaned = raw.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
    if (cleaned.length >= 2 && !STOP_WORDS.has(cleaned)) {
      freqMap.set(cleaned, (freqMap.get(cleaned) ?? 0) + 1);
    }
  }

  const topKeywords = Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 8)
    .map(([word, count]) => ({
      word,
      count,
      density: words > 0 ? Number(((count / words) * 100).toFixed(1)) : 0,
    }));

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    lines,
    utf8Bytes,
    readingTimeMinutes,
    speakingTimeMinutes,
    topKeywords,
  };
}

export type CaseType =
  | 'upper'
  | 'lower'
  | 'title'
  | 'sentence'
  | 'camel'
  | 'snake'
  | 'kebab'
  | 'alternating';

export function convertCase(input: string, mode: CaseType): string {
  if (!input) return '';
  switch (mode) {
    case 'upper':
      return input.toUpperCase();
    case 'lower':
      return input.toLowerCase();
    case 'title': {
      const minorWords = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet']);
      const tokens = input.toLowerCase().split(/(\s+)/);
      let wordIndex = 0;
      const wordCount = tokens.filter((t) => t.trim().length > 0).length;
      return tokens
        .map((token) => {
          if (!token.trim()) return token;
          const isFirst = wordIndex === 0;
          const isLast = wordIndex === wordCount - 1;
          wordIndex++;
          if (!isFirst && !isLast && minorWords.has(token)) {
            return token;
          }
          return token.charAt(0).toUpperCase() + token.slice(1);
        })
        .join('');
    }
    case 'sentence':
      return input
        .toLowerCase()
        .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (match) => match.toUpperCase());
    case 'camel': {
      const words = input
        .replace(/[^a-zA-Z0-9]+/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      return words
        .map((w, i) =>
          i === 0
            ? w.toLowerCase()
            : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        )
        .join('');
    }
    case 'snake':
      return input
        .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .toLowerCase();
    case 'kebab':
      return input
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .toLowerCase();
    case 'alternating': {
      let toggle = true;
      return Array.from(input)
        .map((ch) => {
          if (/[a-zA-Z]/.test(ch)) {
            const out = toggle ? ch.toLowerCase() : ch.toUpperCase();
            toggle = !toggle;
            return out;
          }
          return ch;
        })
        .join('');
    }
  }
}

export interface CleanSpaceOptions {
  collapseMultipleSpaces: boolean;
  trimLineEdges: boolean;
  removeBlankLines: boolean;
  tabsToSpaces: boolean;
}

export function cleanExtraSpaces(
  input: string,
  options: CleanSpaceOptions
): { cleaned: string; removedCount: number } {
  let result = input;
  if (options.tabsToSpaces) {
    result = result.replace(/\t+/g, ' ');
  }
  if (options.trimLineEdges) {
    result = result
      .split(/\r?\n/)
      .map((line) => line.trim())
      .join('\n');
  }
  if (options.collapseMultipleSpaces) {
    result = result
      .split(/\r?\n/)
      .map((line) => line.replace(/ {2,}/g, ' '))
      .join('\n');
  }
  if (options.removeBlankLines) {
    result = result
      .split(/\r?\n/)
      .filter((line) => line.trim().length > 0)
      .join('\n');
  }

  return {
    cleaned: result,
    removedCount: Math.max(0, input.length - result.length),
  };
}

export type ReverseMode = 'all-characters' | 'word-order' | 'each-word' | 'line-order';

export function reverseText(input: string, mode: ReverseMode): string {
  if (!input) return '';
  switch (mode) {
    case 'all-characters':
      return Array.from(input).reverse().join('');
    case 'word-order':
      return input
        .split(/\r?\n/)
        .map((line) => line.trim().split(/\s+/).filter(Boolean).reverse().join(' '))
        .join('\n');
    case 'each-word':
      return input.replace(/\S+/g, (word) => Array.from(word).reverse().join(''));
    case 'line-order':
      return input.split(/\r?\n/).reverse().join('\n');
  }
}
