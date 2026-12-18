import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ToolItem } from '../types';
import { TOOLS_CATALOG } from '../data/toolsCatalog';
import { ToolIcon } from './ToolIcon';

interface ToolShellProps {
  tool: ToolItem;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const ToolShell: React.FC<ToolShellProps> = ({ tool, onNavigate, children }) => {
  const relatedTools = TOOLS_CATALOG.filter(
    (t) => t.category === tool.category && t.slug !== tool.slug
  ).slice(0, 4);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
        <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-blue-600 dark:hover:text-blue-400">
          Home
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <a
          href={`/tools?category=${tool.category}`}
          onClick={(e) => handleNav(e, `/tools?category=${tool.category}`)}
          className="hover:text-blue-600 dark:hover:text-blue-400"
        >
          {tool.categoryLabel}
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-slate-900 dark:text-slate-100">{tool.name}</span>
      </nav>

      {/* Tool Heading */}
      <div className="mb-8 flex flex-col gap-3 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
            <ToolIcon slug={tool.slug} className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              {tool.categoryLabel} · Runs locally in your browser
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              {tool.name}
            </h1>
          </div>
        </div>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {tool.description}
        </p>
      </div>

      {/* Main Interactive Tool Area */}
      <section aria-label={`${tool.name} Workspace`} className="mb-14">
        {children}
      </section>

      {/* How to use + FAQ + Related Tools */}
      <div className="grid grid-cols-1 gap-10 border-t border-slate-200 pt-10 lg:grid-cols-3 dark:border-slate-800">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              How to use {tool.name}
            </h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {tool.howToSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 font-mono text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {tool.faqs.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                Frequently Asked Questions
              </h2>
              <dl className="mt-4 space-y-5">
                {tool.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <dt className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {faq.question}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        <aside aria-label="Related Tools" className="space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            More {tool.categoryLabel}
          </h2>
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {relatedTools.map((rel) => (
              <a
                key={rel.slug}
                href={`/tools/${rel.slug}`}
                onClick={(e) => handleNav(e, `/tools/${rel.slug}`)}
                className="flex items-center gap-3 p-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-600 dark:bg-slate-800 dark:text-blue-400">
                  <ToolIcon slug={rel.slug} className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {rel.name}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {rel.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};
