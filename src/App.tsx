import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToolShell } from './components/ToolShell';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import {
  CaseConverterTool,
  CharacterCounterTool,
  RemoveExtraSpacesTool,
  TextReverserTool,
  WordCounterTool,
} from './components/tools/TextToolsSuite';
import {
  AgeCalculatorTool,
  BmiCalculatorTool,
  DiscountCalculatorTool,
  PercentageCalculatorTool,
  SimpleCalculatorTool,
} from './components/tools/CalculatorToolsSuite';
import {
  ImageCompressorTool,
  ImageFormatConverterTool,
  ImageResizerTool,
} from './components/tools/ImageToolsSuite';
import {
  JpgToPdfTool,
  MergePdfTool,
  PdfToJpgTool,
  SplitPdfTool,
} from './components/tools/PdfToolsSuite';
import { getToolBySlug } from './data/toolsCatalog';
import { getBlogBySlug } from './data/blogPosts';
import { ToolCategoryId } from './types';

function getCurrentRoute(): string {
  return window.location.pathname + window.location.search;
}

function updateSeoHead(title: string, description: string, jsonLd: Record<string, unknown>) {
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const scriptId = 'ftk-json-ld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

export default function App() {
  const [route, setRoute] = useState<string>(() => getCurrentRoute());
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  const navigate = useCallback((nextPath: string) => {
    if (nextPath !== getCurrentRoute()) {
      window.history.pushState({}, '', nextPath);
      setRoute(nextPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getCurrentRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('ftk_theme', next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const [pathname, searchStr = ''] = route.split('?');
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const searchParams = new URLSearchParams(searchStr);

  // Determine active view & SEO metadata
  useEffect(() => {
    const origin = window.location.origin;

    if (normalizedPath === '/') {
      updateSeoHead(
        'FreeToolKit – Free Online Tools & Guides',
        'Fast, browser-based online tools for text analysis, calculators, image resizing and conversion, and PDF editing—plus practical guides.',
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'FreeToolKit',
          url: origin,
          description:
            'Free browser-based tools for text formatting, calculators, image editing, and PDF utilities.',
        }
      );
      return;
    }

    if (normalizedPath === '/tools') {
      updateSeoHead(
        'All Free Online Tools | FreeToolKit',
        'Explore 18 free browser utilities for writing, math calculators, image resizing and conversion, and PDF splitting or merging.',
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'All Online Tools – FreeToolKit',
          url: origin + '/tools',
        }
      );
      return;
    }

    if (normalizedPath.startsWith('/tools/')) {
      const slug = normalizedPath.replace('/tools/', '');
      const tool = getToolBySlug(slug);
      if (tool) {
        updateSeoHead(tool.seoTitle, tool.seoDescription, {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: tool.name,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          description: tool.seoDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        });
        return;
      }
    }

    if (normalizedPath === '/blog') {
      updateSeoHead(
        'Guides & Blog | FreeToolKit',
        'Read 10 practical guides on writing length, image compression, PDF organization, and everyday math.',
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'FreeToolKit Guides',
          url: origin + '/blog',
        }
      );
      return;
    }

    if (normalizedPath.startsWith('/blog/')) {
      const slug = normalizedPath.replace('/blog/', '');
      const post = getBlogBySlug(slug);
      if (post) {
        updateSeoHead(post.seoTitle, post.seoDescription, {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.seoDescription,
          author: {
            '@type': 'Person',
            name: post.author,
          },
        });
        return;
      }
    }

    const staticTitles: Record<string, [string, string]> = {
      '/about': ['About Us | FreeToolKit', 'Learn how FreeToolKit delivers fast, privacy-first browser utilities.'],
      '/contact': ['Contact Us | FreeToolKit', 'Get in touch with the FreeToolKit team to suggest tools or report issues.'],
      '/privacy-policy': ['Privacy Policy | FreeToolKit', 'Read how FreeToolKit processes files locally in your browser without uploads.'],
      '/disclaimer': ['Disclaimer | FreeToolKit', 'Important informational notices for FreeToolKit calculators and guides.'],
      '/terms': ['Terms and Conditions | FreeToolKit', 'Terms of use for FreeToolKit – Free Online Tools & Guides.'],
    };

    const match = staticTitles[normalizedPath];
    if (match) {
      updateSeoHead(match[0], match[1], {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: match[0],
        description: match[1],
      });
    }
  }, [normalizedPath]);

  const renderToolBody = (slug: string) => {
    switch (slug) {
      case 'word-counter':
        return <WordCounterTool />;
      case 'character-counter':
        return <CharacterCounterTool />;
      case 'case-converter':
        return <CaseConverterTool />;
      case 'remove-extra-spaces':
        return <RemoveExtraSpacesTool />;
      case 'text-reverser':
        return <TextReverserTool />;
      case 'percentage-calculator':
        return <PercentageCalculatorTool />;
      case 'age-calculator':
        return <AgeCalculatorTool />;
      case 'bmi-calculator':
        return <BmiCalculatorTool />;
      case 'discount-calculator':
        return <DiscountCalculatorTool />;
      case 'simple-calculator':
        return <SimpleCalculatorTool />;
      case 'image-resizer':
        return <ImageResizerTool />;
      case 'image-compressor':
        return <ImageCompressorTool />;
      case 'jpg-to-png':
        return <ImageFormatConverterTool direction="jpg-to-png" />;
      case 'png-to-jpg':
        return <ImageFormatConverterTool direction="png-to-jpg" />;
      case 'pdf-to-jpg':
        return <PdfToJpgTool />;
      case 'jpg-to-pdf':
        return <JpgToPdfTool />;
      case 'merge-pdf':
        return <MergePdfTool />;
      case 'split-pdf':
        return <SplitPdfTool />;
      default:
        return null;
    }
  };

  const renderContent = () => {
    if (normalizedPath === '/') {
      return <HomePage onNavigate={navigate} />;
    }

    if (normalizedPath === '/tools') {
      const catParam = searchParams.get('category') as ToolCategoryId | 'all' | null;
      const validCat =
        catParam === 'text' ||
        catParam === 'calculators' ||
        catParam === 'images' ||
        catParam === 'pdf'
          ? catParam
          : 'all';
      const qParam = searchParams.get('q') ?? '';
      return (
        <AllToolsPage
          initialCategory={validCat}
          initialQuery={qParam}
          onNavigate={navigate}
        />
      );
    }

    if (normalizedPath.startsWith('/tools/')) {
      const slug = normalizedPath.replace('/tools/', '');
      const tool = getToolBySlug(slug);
      if (tool) {
        return (
          <ToolShell tool={tool} onNavigate={navigate}>
            {renderToolBody(tool.slug)}
          </ToolShell>
        );
      }
    }

    if (normalizedPath === '/blog') {
      return <BlogIndexPage onNavigate={navigate} />;
    }

    if (normalizedPath.startsWith('/blog/')) {
      const slug = normalizedPath.replace('/blog/', '');
      const post = getBlogBySlug(slug);
      if (post) {
        return <BlogPostPage post={post} onNavigate={navigate} />;
      }
    }

    if (normalizedPath === '/about') return <AboutPage onNavigate={navigate} />;
    if (normalizedPath === '/contact') return <ContactPage />;
    if (normalizedPath === '/privacy-policy') return <PrivacyPolicyPage />;
    if (normalizedPath === '/disclaimer') return <DisclaimerPage />;
    if (normalizedPath === '/terms') return <TermsPage />;

    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-slate-100">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          We could not find that tool or guide page.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Go Home
          </button>
          <button
            type="button"
            onClick={() => navigate('/tools')}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
          >
            Browse Tools
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        currentPath={route}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="flex-1">{renderContent()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
