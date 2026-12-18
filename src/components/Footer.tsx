import React from 'react';
import { TOOLS_CATALOG } from '../data/toolsCatalog';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const popularTools = TOOLS_CATALOG.filter((t) => t.popular).slice(0, 6);

  return (
    <footer className="border-t border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100"
            >
              <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-br from-blue-600 to-purple-600" />
              FreeToolKit
            </a>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Free online tools for writing, math, images, and PDFs—plus practical guides. Every utility runs locally inside your browser.
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Categories
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href="/tools?category=text" onClick={(e) => handleNav(e, '/tools?category=text')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Text & Writing Tools
                </a>
              </li>
              <li>
                <a href="/tools?category=calculators" onClick={(e) => handleNav(e, '/tools?category=calculators')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Calculators
                </a>
              </li>
              <li>
                <a href="/tools?category=images" onClick={(e) => handleNav(e, '/tools?category=images')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Image Converters & Resizer
                </a>
              </li>
              <li>
                <a href="/tools?category=pdf" onClick={(e) => handleNav(e, '/tools?category=pdf')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  PDF Utilities
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleNav(e, '/blog')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Guides & Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Popular Tools
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <a
                    href={`/tools/${tool.slug}`}
                    onClick={(e) => handleNav(e, `/tools/${tool.slug}`)}
                    className="hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {tool.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Site & Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href="/about" onClick={(e) => handleNav(e, '/about')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/privacy-policy" onClick={(e) => handleNav(e, '/privacy-policy')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/disclaimer" onClick={(e) => handleNav(e, '/disclaimer')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Disclaimer
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => handleNav(e, '/terms')} className="hover:text-blue-600 dark:hover:text-blue-400">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} FreeToolKit – Free Online Tools & Guides. All rights reserved.</p>
          <p>Client-side processing · No account required</p>
        </div>
      </div>
    </footer>
  );
};
