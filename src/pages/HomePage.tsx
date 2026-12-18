import React, { useMemo, useState } from 'react';
import { ArrowRight, Lock, Search, Sparkles, Zap } from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS_CATALOG } from '../data/toolsCatalog';
import { BLOG_POSTS } from '../data/blogPosts';
import { ToolIcon } from '../components/ToolIcon';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS_CATALOG.filter(
      (tool) =>
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [searchQuery]);

  const popularTools = useMemo(
    () => TOOLS_CATALOG.filter((tool) => tool.popular),
    []
  );

  const latestPosts = BLOG_POSTS.slice(0, 4);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      onNavigate(`/tools/${searchResults[0].slug}`);
    } else if (searchQuery.trim()) {
      onNavigate(`/tools?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-white py-14 sm:py-20 dark:border-slate-800 dark:from-slate-900/60 dark:via-slate-950 dark:to-slate-950">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-3 text-sm font-semibold text-blue-600 dark:text-blue-400">
              18 Browser Utilities · Free Guides · Zero Sign-Up
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl [text-wrap:balance] dark:text-slate-100">
              Everyday online tools that work fast and respect your privacy.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Count words, solve math percentages, resize and compress images, or merge and split PDFs right in your browser—with clear guides to back every workflow.
            </p>

            {/* Instant Tool Search */}
            <div className="relative mt-8 max-w-xl">
              <form onSubmit={handleSearchSubmit} role="search" aria-label="Search tools">
                <label htmlFor="hero-tool-search" className="sr-only">
                  Search FreeToolKit tools
                </label>
                <div className="flex items-center rounded-xl border border-slate-300 bg-white p-1.5 shadow-sm focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-900">
                  <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                  <input
                    id="hero-tool-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tools (e.g. BMI, Merge PDF, Word Counter, Resize)..."
                    className="w-full bg-transparent px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
                  />
                  <button
                    type="submit"
                    className="shrink-0 whitespace-nowrap rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    Find Tool
                  </button>
                </div>
              </form>

              {searchQuery.trim() !== '' && (
                <div
                  role="region"
                  aria-label="Search results"
                  className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                      {searchResults.map((tool) => (
                        <li key={tool.slug}>
                          <a
                            href={`/tools/${tool.slug}`}
                            onClick={(e) => handleNav(e, `/tools/${tool.slug}`)}
                            className="flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                                <ToolIcon slug={tool.slug} className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                                  {tool.name}
                                </p>
                                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                  {tool.categoryLabel} · {tool.description}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                      No matching tools for "{searchQuery}".{' '}
                      <a
                        href="/tools"
                        onClick={(e) => handleNav(e, '/tools')}
                        className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                      >
                        Browse all 18 tools
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                Files stay on your device
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                Instant client-side results
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                Works on phone, tablet & desktop
              </span>
            </div>
          </div>

          {/* Right Hero Image Container */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 to-purple-50 dark:border-slate-800 dark:from-slate-900 dark:to-slate-800">
              <img
                src="/src/assets/images/hero_toolkit_workspace_1796401456725.jpg"
                alt="Clean architectural desk workspace with geometric prisms and notebook"
                referrerPolicy="no-referrer"
                className="h-64 w-full object-cover sm:h-80 lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Tools Grid */}
      <section aria-labelledby="popular-tools-heading" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="popular-tools-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100"
            >
              Popular Tools
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Most-used utilities ready to launch with a single click.
            </p>
          </div>
          <a
            href="/tools"
            onClick={(e) => handleNav(e, '/tools')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 whitespace-nowrap shrink-0"
          >
            View all 18 tools
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularTools.map((tool) => (
            <a
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              onClick={(e) => handleNav(e, `/tools/${tool.slug}`)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-blue-300 hover:bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 dark:hover:bg-slate-800/70"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950/70 dark:text-blue-400">
                    <ToolIcon slug={tool.slug} className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {tool.categoryLabel}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400">
                  {tool.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {tool.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400">
                Open tool
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Tool Categories Section */}
      <section
        aria-labelledby="categories-heading"
        className="border-y border-slate-200 bg-slate-50/60 py-14 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2
              id="categories-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100"
            >
              Browse by Category
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every tool on FreeToolKit is organized into four focused toolsets.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TOOL_CATEGORIES.map((category) => {
              const catTools = TOOLS_CATALOG.filter((t) => t.category === category.id);
              const accentClass =
                category.accent === 'blue'
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-purple-600 dark:text-purple-400';

              return (
                <div
                  key={category.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                        {category.title}
                      </h3>
                      <span className="font-mono text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                        {catTools.length} tools
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                      {category.description}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {catTools.map((tool) => (
                        <a
                          key={tool.slug}
                          href={`/tools/${tool.slug}`}
                          onClick={(e) => handleNav(e, `/tools/${tool.slug}`)}
                          className="flex items-center gap-2.5 rounded-lg border border-slate-200/80 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-slate-50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-200 dark:hover:border-blue-700 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                        >
                          <ToolIcon slug={tool.slug} className={`h-4 w-4 shrink-0 ${accentClass}`} />
                          <span className="truncate">{tool.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <a
                      href={`/tools?category=${category.id}`}
                      onClick={(e) => handleNav(e, `/tools?category=${category.id}`)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${accentClass} hover:underline`}
                    >
                      Explore {category.title}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section aria-labelledby="latest-guides-heading" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="latest-guides-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100"
            >
              Latest Guides & Articles
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Practical tutorials on writing metrics, image optimization, math formulas, and PDF workflows.
            </p>
          </div>
          <a
            href="/blog"
            onClick={(e) => handleNav(e, '/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 whitespace-nowrap shrink-0"
          >
            Read all 10 guides
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {latestPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-purple-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-purple-700"
            >
              {post.image ? (
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => handleNav(e, `/blog/${post.slug}`)}
                  className="block aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </a>
              ) : (
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => handleNav(e, `/blog/${post.slug}`)}
                  className="flex aspect-[4/3] items-end bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-slate-100 p-4 dark:from-blue-900/30 dark:via-purple-900/30 dark:to-slate-800"
                >
                  <span className="font-display text-sm font-bold text-slate-800 dark:text-slate-100">
                    {post.category} Guide
                  </span>
                </a>
              )}

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-900 dark:text-slate-100">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => handleNav(e, `/blog/${post.slug}`)}
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {post.excerpt}
                  </p>
                </div>

                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => handleNav(e, `/blog/${post.slug}`)}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Read article
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
