import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import {
  analyzeText,
  CaseType,
  cleanExtraSpaces,
  convertCase,
  ReverseMode,
  reverseText,
} from '../../utils/textTools';

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function useCopyState() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };
  return { copied, copy };
}

export const WordCounterTool: React.FC = () => {
  const [text, setText] = useState('');
  const { copied, copy } = useCopyState();
  const stats = useMemo(() => analyzeText(text), [text]);

  const sampleText =
    'FreeToolKit helps writers, students, and developers inspect text metrics cleanly in the browser. Strong writing favors clear verbs, balanced sentence length, and concise paragraphs without filler words.';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'Words', value: stats.words },
          { label: 'Characters', value: stats.characters },
          { label: 'No Spaces', value: stats.charactersNoSpaces },
          { label: 'Sentences', value: stats.sentences },
          { label: 'Paragraphs', value: stats.paragraphs },
          { label: 'Read Time', value: `${stats.readingTimeMinutes} min` },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {metric.label}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="word-counter-input"
            className="text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Enter or paste your text
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setText(sampleText)}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Load Sample
            </button>
            <button
              type="button"
              onClick={() => copy(text)}
              disabled={!text}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
            <button
              type="button"
              onClick={() => downloadTextFile('freetoolkit-text.txt', text)}
              disabled={!text}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              Download .txt
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              disabled={!text}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </button>
          </div>
        </div>

        <textarea
          id="word-counter-input"
          rows={9}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your article, essay, or notes here..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-950"
        />

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
          <span>Speaking time: ~{stats.speakingTimeMinutes} min</span>
          <span>Lines: {stats.lines}</span>
          <span>UTF-8 Size: {stats.utf8Bytes} bytes</span>
        </div>
      </div>

      {/* Top Keyword Frequency */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
          Top Keyword Density
        </h2>
        {stats.topKeywords.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Enter at least a few words to inspect keyword frequency and density percentages.
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 pr-4">Keyword</th>
                  <th className="py-2 pr-4 text-right">Count</th>
                  <th className="py-2 text-right">Density</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {stats.topKeywords.map((item) => (
                  <tr key={item.word}>
                    <td className="py-2 pr-4 font-medium text-slate-800 dark:text-slate-200">
                      {item.word}
                    </td>
                    <td className="py-2 pr-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {item.count}
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums text-blue-600 dark:text-blue-400">
                      {item.density}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export const CharacterCounterTool: React.FC = () => {
  const [text, setText] = useState('');
  const { copied, copy } = useCopyState();
  const stats = useMemo(() => analyzeText(text), [text]);

  const platformLimits = [
    { name: 'SEO Page Title', limit: 60 },
    { name: 'SEO Meta Description', limit: 160 },
    { name: 'X / Twitter Post', limit: 280 },
    { name: 'LinkedIn Summary Intro', limit: 300 },
    { name: 'Instagram Caption', limit: 2200 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total Characters', value: stats.characters },
          { label: 'Without Spaces', value: stats.charactersNoSpaces },
          { label: 'UTF-8 Bytes', value: stats.utf8Bytes },
          { label: 'Lines', value: stats.lines },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {item.label}
            </p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="char-counter-input"
            className="text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Text to measure
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => copy(text)}
              disabled={!text}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              disabled={!text}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Clear
            </button>
          </div>
        </div>
        <textarea
          id="char-counter-input"
          rows={7}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste a headline, meta description, or social media post..."
          className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
          Platform & SEO Length Meters
        </h2>
        <div className="mt-4 space-y-4">
          {platformLimits.map((p) => {
            const pct = Math.min(100, Math.round((stats.characters / p.limit) * 100));
            const over = stats.characters > p.limit;
            return (
              <div key={p.name}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {p.name}
                  </span>
                  <span
                    className={`font-mono tabular-nums font-semibold ${
                      over
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {stats.characters} / {p.limit} {over ? '(Over limit)' : ''}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full transition-all ${
                      over
                        ? 'bg-red-600'
                        : pct > 85
                        ? 'bg-purple-600'
                        : 'bg-blue-600'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const CaseConverterTool: React.FC = () => {
  const [text, setText] = useState('');
  const [activeMode, setActiveMode] = useState<CaseType | null>(null);
  const { copied, copy } = useCopyState();

  const modes: Array<{ id: CaseType; label: string }> = [
    { id: 'upper', label: 'UPPERCASE' },
    { id: 'lower', label: 'lowercase' },
    { id: 'title', label: 'Title Case' },
    { id: 'sentence', label: 'Sentence case' },
    { id: 'camel', label: 'camelCase' },
    { id: 'snake', label: 'snake_case' },
    { id: 'kebab', label: 'kebab-case' },
    { id: 'alternating', label: 'aLtErNaTiNg' },
  ];

  const applyCase = (mode: CaseType) => {
    setActiveMode(mode);
    setText((prev) => convertCase(prev, mode));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="case-converter-input"
          className="text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          Input & Output Text
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copy(text)}
            disabled={!text}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy Result'}
          </button>
          <button
            type="button"
            onClick={() => downloadTextFile('converted-case.txt', text)}
            disabled={!text}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" />
            Download .txt
          </button>
          <button
            type="button"
            onClick={() => {
              setText('');
              setActiveMode(null);
            }}
            disabled={!text}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Clear
          </button>
        </div>
      </div>

      <textarea
        id="case-converter-input"
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type text, then click any case format button below..."
        className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
      />

      <div className="flex flex-wrap gap-2 pt-1">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => applyCase(m.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeMode === m.id
                ? 'border-purple-600 bg-purple-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export const RemoveExtraSpacesTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [collapseMultipleSpaces, setCollapseMultipleSpaces] = useState(true);
  const [trimLineEdges, setTrimLineEdges] = useState(true);
  const [removeBlankLines, setRemoveBlankLines] = useState(false);
  const [tabsToSpaces, setTabsToSpaces] = useState(true);
  const { copied, copy } = useCopyState();

  const { cleaned, removedCount } = useMemo(
    () =>
      cleanExtraSpaces(input, {
        collapseMultipleSpaces,
        trimLineEdges,
        removeBlankLines,
        tabsToSpaces,
      }),
    [input, collapseMultipleSpaces, trimLineEdges, removeBlankLines, tabsToSpaces]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        {[
          {
            label: 'Collapse multiple spaces',
            checked: collapseMultipleSpaces,
            onChange: setCollapseMultipleSpaces,
          },
          {
            label: 'Trim line start & end',
            checked: trimLineEdges,
            onChange: setTrimLineEdges,
          },
          {
            label: 'Convert tabs to spaces',
            checked: tabsToSpaces,
            onChange: setTabsToSpaces,
          },
          {
            label: 'Remove blank lines',
            checked: removeBlankLines,
            onChange: setRemoveBlankLines,
          },
        ].map((opt) => (
          <label
            key={opt.label}
            className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
          >
            <input
              type="checkbox"
              checked={opt.checked}
              onChange={(e) => opt.onChange(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            {opt.label}
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="spaces-raw-input"
              className="text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Original Text
            </label>
            <button
              type="button"
              onClick={() => setInput('')}
              disabled={!input}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 disabled:opacity-40 dark:text-slate-400"
            >
              Clear
            </button>
          </div>
          <textarea
            id="spaces-raw-input"
            rows={9}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste messy text with extra   spaces or tabs here..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="spaces-cleaned-output"
              className="text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Cleaned Output{' '}
              <span className="ml-1 font-mono text-xs font-normal tabular-nums text-blue-600 dark:text-blue-400">
                ({removedCount} chars removed)
              </span>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => copy(cleaned)}
                disabled={!cleaned}
                className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile('cleaned-text.txt', cleaned)}
                disabled={!cleaned}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
              >
                <Download className="h-3.5 w-3.5" />
                Save
              </button>
            </div>
          </div>
          <textarea
            id="spaces-cleaned-output"
            rows={9}
            readOnly
            value={cleaned}
            placeholder="Your cleaned text will appear here automatically..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>
    </div>
  );
};

export const TextReverserTool: React.FC = () => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<ReverseMode>('all-characters');
  const { copied, copy } = useCopyState();

  const output = useMemo(() => reverseText(input, mode), [input, mode]);

  const modes: Array<{ id: ReverseMode; label: string }> = [
    { id: 'all-characters', label: 'Reverse All Characters' },
    { id: 'word-order', label: 'Reverse Word Order' },
    { id: 'each-word', label: 'Reverse Each Word' },
    { id: 'line-order', label: 'Reverse Line Order' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        {modes.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              mode === m.id
                ? 'bg-purple-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <label
            htmlFor="reverse-input"
            className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Original Text
          </label>
          <textarea
            id="reverse-input"
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter text to reverse..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="reverse-output"
              className="text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Reversed Result
            </label>
            <button
              type="button"
              onClick={() => copy(output)}
              disabled={!output}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <textarea
            id="reverse-output"
            rows={8}
            readOnly
            value={output}
            placeholder="Reversed text appears here..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </div>
    </div>
  );
};
