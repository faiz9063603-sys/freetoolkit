import React from 'react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { BlogPost } from '../types';
import { BLOG_POSTS } from '../data/blogPosts';
import { getToolBySlug } from '../data/toolsCatalog';
import { ToolIcon } from '../components/ToolIcon';

interface BlogPostPageProps {
  post: BlogPost;
  onNavigate: (path: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const relatedTools = post.relatedToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const moreArticles = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
        <a href="/" onClick={(e) => handleNav(e, '/')} className="hover:text-blue-600 dark:hover:text-blue-400">
          Home
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <a href="/blog" onClick={(e) => handleNav(e, '/blog')} className="hover:text-blue-600 dark:hover:text-blue-400">
          Blog
        </a>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="truncate text-slate-900 dark:text-slate-100">{post.title}</span>
      </nav>

      <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="text-blue-600 dark:text-blue-400">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>By {post.author}</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance] dark:text-slate-100">
          {post.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {post.excerpt}
        </p>
      </header>

      {post.image && (
        <div className="my-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
          <img
            src={post.image}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="max-h-96 w-full object-cover"
          />
        </div>
      )}

      <div className="mt-8 space-y-8 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700 dark:text-slate-300">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Related Tools Callout */}
      {relatedTools.length > 0 && (
        <aside className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Try the Tools Mentioned in This Guide
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {relatedTools.map((tool) => (
              <a
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                onClick={(e) => handleNav(e, `/tools/${tool.slug}`)}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3.5 transition-colors hover:border-blue-400 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-blue-600"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                    <ToolIcon slug={tool.slug} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {tool.name}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {tool.categoryLabel}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </a>
            ))}
          </div>
        </aside>
      )}

      {/* More Guides */}
      <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Continue Reading
          </h2>
          <a
            href="/blog"
            onClick={(e) => handleNav(e, '/blog')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Guides
          </a>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {moreArticles.map((art) => (
            <a
              key={art.slug}
              href={`/blog/${art.slug}`}
              onClick={(e) => handleNav(e, `/blog/${art.slug}`)}
              className="rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {art.category} · {art.readTime}
              </p>
              <p className="mt-1.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {art.title}
              </p>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};
