/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { getArticleBySlug } from './data/articles';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';

const CONSENT_STORAGE_KEY = 'tokencost_cookie_consent';
type ConsentValue = 'accepted' | 'declined' | null;

function readStoredConsent(): ConsentValue {
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'declined') return val;
    return null;
  } catch {
    return null;
  }
}

function writeStoredConsent(value: ConsentValue) {
  try {
    if (value === null) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } else {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

function AppShell() {
  const { pathname } = useRouter();
  const [consent, setConsent] = useState<ConsentValue>(() => readStoredConsent());

  useEffect(() => {
    if (window.location.hash === '#calculator' && pathname === '/') {
      const timer = window.setTimeout(() => {
        const el = document.getElementById('calculator');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => window.clearTimeout(timer);
    }
  }, [pathname]);

  const handleAccept = () => {
    writeStoredConsent('accepted');
    setConsent('accepted');
  };

  const handleDecline = () => {
    writeStoredConsent('declined');
    setConsent('declined');
  };

  const handleResetConsent = () => {
    writeStoredConsent(null);
    setConsent(null);
  };

  let pageContent = <NotFoundPage />;
  if (pathname === '/') {
    pageContent = <HomePage />;
  } else if (pathname === '/blog') {
    pageContent = <BlogIndexPage />;
  } else if (pathname.startsWith('/blog/')) {
    const slug = pathname.slice('/blog/'.length);
    const article = getArticleBySlug(slug);
    pageContent = article ? <ArticlePage article={article} /> : <NotFoundPage />;
  } else if (pathname === '/privacy') {
    pageContent = <PrivacyPage consentStatus={consent} onResetConsent={handleResetConsent} />;
  } else if (pathname === '/about') {
    pageContent = <AboutPage />;
  } else if (pathname === '/contact') {
    pageContent = <ContactPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B0F19]">
      <Navbar />
      <main className="flex-1">{pageContent}</main>
      <Footer />
      {consent === null && (
        <CookieBanner onAccept={handleAccept} onDecline={handleDecline} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
