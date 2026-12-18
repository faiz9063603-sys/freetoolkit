import React, { useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<PageProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-8">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          About FreeToolKit
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          FreeToolKit – Free Online Tools & Guides is built around a straightforward goal: make everyday text, math, image, and PDF tasks fast, reliable, and accessible without subscriptions, logins, or intrusive uploads.
        </p>
      </div>

      <section className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
          Browser-First Architecture
        </h2>
        <p>
          Every calculator, text analyzer, image converter, and PDF editor on FreeToolKit runs directly inside your web browser using standard web APIs and open-source client-side libraries. Your documents and photos stay on your computer or phone.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {[
          {
            title: '18 Focused Tools',
            body: 'Covering writing metrics, everyday calculations, image resizing/compression, and PDF management.',
          },
          {
            title: '10 Practical Guides',
            body: 'Clear reference articles explaining the reasoning and best practices behind every tool.',
          },
          {
            title: 'Zero Sign-Up Needed',
            body: 'Open any tool and finish your task immediately across mobile, tablet, or desktop.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {card.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{card.body}</p>
          </div>
        ))}
      </section>

      <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          Have a tool request or feedback?
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          We regularly refine existing utilities and publish new tutorials based on reader suggestions.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Contact Us
          </a>
          <a
            href="/tools"
            onClick={(e) => handleNav(e, '/tools')}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
          >
            Browse All Tools
          </a>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Question');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Contact Us
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
          Report a bug, suggest a new online utility, or ask a question about our guides.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {submitted ? (
            <div
              role="status"
              className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 dark:border-emerald-900 dark:bg-emerald-950/30"
            >
              <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold">Message Ready</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Thank you, <strong>{name}</strong>. Because FreeToolKit runs purely as a static client-side site with no tracking server, you can also send this inquiry directly via email to{' '}
                <a
                  href={`mailto:support@freetoolkit.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}
                  className="font-semibold text-blue-600 underline dark:text-blue-400"
                >
                  support@freetoolkit.example
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option>General Question</option>
                  <option>Suggest a New Tool</option>
                  <option>Report a Technical Issue</option>
                  <option>Editorial Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help..."
                  className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2.5 text-blue-600 dark:text-blue-400">
              <Mail className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Direct Support
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Email: support@freetoolkit.example
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Typical response window: 1–2 business days.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2.5 text-purple-600 dark:text-purple-400">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                File Privacy Note
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Please do not attach confidential documents to support emails. All PDF and image tools operate offline in your browser without storing files.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-6">
    <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        Last updated: November 2026
      </p>
    </div>

    <div className="space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          1. Local Browser Processing
        </h2>
        <p>
          FreeToolKit processes text inputs, calculator numbers, uploaded images, and PDF files locally inside your web browser using client-side JavaScript. We do not upload, inspect, retain, or sell your files on external servers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          2. Browser Storage & Preferences
        </h2>
        <p>
          We store your Light/Dark appearance choice locally in your browser via <code className="font-mono text-xs">localStorage</code> so your preferred theme persists between visits. You can clear this preference at any time through your browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          3. Third-Party Services & Fonts
        </h2>
        <p>
          Standard web hosting logs (such as IP addresses and user-agent headers handled by your hosting provider) and web font delivery (Google Fonts) may involve standard HTTP requests. If you choose to integrate advertising or analytics in a self-hosted deployment, you should update this policy to reflect your specific providers and cookie disclosures.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          4. Contact Regarding Privacy
        </h2>
        <p>
          If you have questions about how FreeToolKit handles data, please reach out through our Contact Us page.
        </p>
      </section>
    </div>
  </div>
);

export const DisclaimerPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-6">
    <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        Disclaimer
      </h1>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        Last updated: November 2026
      </p>
    </div>

    <div className="space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          1. General Informational Purpose
        </h2>
        <p>
          All tools, calculators, and editorial guides published on FreeToolKit are provided for general informational and educational convenience only. While we test formulas carefully, we make no warranty regarding absolute completeness or suitability for regulated legal, financial, or medical decisions.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          2. Health & BMI Calculator Notice
        </h2>
        <p>
          The BMI Calculator offers a standard mathematical ratio based on height and weight and is not medical advice, diagnosis, or treatment. Always consult a qualified physician or healthcare provider regarding health decisions.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          3. Financial & Tax Calculations
        </h2>
        <p>
          Discount and percentage outputs do not constitute financial, accounting, or tax advice. Verify final figures directly with your merchant, invoice, or certified advisor before making financial commitments.
        </p>
      </section>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-6">
    <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
      <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        Terms and Conditions
      </h1>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        Last updated: November 2026
      </p>
    </div>

    <div className="space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing and using FreeToolKit, you agree to comply with these Terms and Conditions and all applicable laws. If you do not agree with any part of these terms, please discontinue use of the website.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          2. Permitted Use
        </h2>
        <p>
          You may use our online utilities and guides for personal, educational, and commercial workflows. You agree not to attempt to disrupt website availability, bypass browser security controls, or misrepresent FreeToolKit editorial articles as your own original publication without permission.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          3. User Content Responsibility
        </h2>
        <p>
          Because file conversions and text utilities run locally in your browser, you remain solely responsible for keeping backups of original files and ensuring you hold the necessary rights to any images or documents you process.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          4. Limitation of Liability
        </h2>
        <p>
          FreeToolKit is provided on an "as is" and "as available" basis. To the fullest extent permitted by law, FreeToolKit and its maintainers shall not be liable for any indirect or consequential damages arising from the use of our utilities or guides.
        </p>
      </section>
    </div>
  </div>
);
