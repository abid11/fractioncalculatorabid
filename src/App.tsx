import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import type { CalculatorMode } from './components/Calculator';
import { HomePage } from './pages/HomePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { AboutPage } from './pages/AboutPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getArticleBySlug } from './data/articles';
import { HOME_FAQS } from './data/faqs';
import { applySEO, buildArticleSchema, buildFAQSchema, buildWebAppSchema } from './lib/seo';
import { clearCookieConsent, loadCookieConsent, saveCookieConsent } from './lib/storage';

function normalizePath(raw: string): string {
  const clean = raw.split('?')[0].split('#')[0];
  if (!clean || clean === '/') return '/';
  return clean.replace(/\/+$/, '');
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [path, setPath] = useState<string>(() =>
    normalizePath(initialPath !== undefined ? initialPath : typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [calculatorMode, setCalculatorMode] = useState<CalculatorMode>('calculate');
  const [bannerVisible, setBannerVisible] = useState<boolean>(false);

  useEffect(() => {
    const existing = loadCookieConsent();
    setBannerVisible(existing === null);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const normalized = normalizePath(nextPath);
    if (normalized !== window.location.pathname) {
      window.history.pushState({}, '', normalized);
    }
    setPath(normalized);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openCalculatorWithMode = useCallback(
    (mode: CalculatorMode) => {
      setCalculatorMode(mode);
      navigate('/');
      window.requestAnimationFrame(() => {
        const el = document.getElementById('calculator-workspace');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    },
    [navigate]
  );

  // Sync unique SEO title, meta description, canonical URL, OG/Twitter tags & JSON-LD per route
  useEffect(() => {
    if (path === '/') {
      applySEO({
        title: 'Fraction Calculator — Add, Subtract, Multiply & Divide Fractions',
        description:
          'Free fraction calculator for mixed numbers and proper fractions. Add, subtract, multiply, divide, simplify, compare, and convert decimals with step-by-step working and visual fraction bars.',
        path: '/',
        ogType: 'website',
        schemas: [buildWebAppSchema(), buildFAQSchema(HOME_FAQS)],
      });
    } else if (path === '/blog') {
      applySEO({
        title: 'Fraction Guides & Tutorials — 10 Step-by-Step Articles',
        description:
          'Browse ten complete guides on adding, subtracting, multiplying, dividing, simplifying, comparing, and converting fractions and mixed numbers with worked examples.',
        path: '/blog',
        ogType: 'website',
      });
    } else if (path.startsWith('/blog/')) {
      const slug = path.slice('/blog/'.length);
      const article = getArticleBySlug(slug);
      if (article) {
        applySEO({
          title: article.metaTitle,
          description: article.metaDescription,
          path: `/blog/${article.slug}`,
          ogType: 'article',
          schemas: [
            buildArticleSchema({
              title: article.title,
              description: article.metaDescription,
              slug: article.slug,
              datePublished: article.datePublished,
              dateModified: article.dateModified,
            }),
          ],
        });
      } else {
        applySEO({
          title: 'Page Not Found | Fraction Calculator',
          description: 'The requested page could not be found on Fraction Calculator.',
          path,
          ogType: 'website',
        });
      }
    } else if (path === '/about') {
      applySEO({
        title: 'About | Fraction Calculator',
        description:
          'Learn how Fraction Calculator uses exact rational arithmetic and client-side browser math to provide step-by-step solutions with no accounts or tracking.',
        path: '/about',
        ogType: 'website',
      });
    } else if (path === '/privacy') {
      applySEO({
        title: 'Privacy Policy | Fraction Calculator',
        description:
          'Read our Privacy Policy covering browser localStorage history, cookie consent preferences, and static advertisement placeholders.',
        path: '/privacy',
        ogType: 'website',
      });
    } else if (path === '/contact') {
      applySEO({
        title: 'Contact | Fraction Calculator',
        description:
          'Contact the maintainer of Fraction Calculator by email for feedback, math edge-case reports, or guide suggestions.',
        path: '/contact',
        ogType: 'website',
      });
    } else {
      applySEO({
        title: 'Page Not Found | Fraction Calculator',
        description: 'The requested page could not be found on Fraction Calculator.',
        path,
        ogType: 'website',
      });
    }
  }, [path]);

  const handleAcceptCookies = () => {
    saveCookieConsent('accepted');
    setBannerVisible(false);
  };

  const handleRejectCookies = () => {
    saveCookieConsent('rejected');
    setBannerVisible(false);
  };

  const handleOpenCookieSettings = () => {
    clearCookieConsent();
    setBannerVisible(true);
  };

  let content: React.ReactNode;
  if (path === '/') {
    content = (
      <HomePage
        calculatorMode={calculatorMode}
        onModeChange={setCalculatorMode}
        onNavigate={navigate}
      />
    );
  } else if (path === '/blog') {
    content = <BlogIndexPage onNavigate={navigate} />;
  } else if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    const article = getArticleBySlug(slug);
    content = article ? (
      <BlogArticlePage
        article={article}
        onNavigate={navigate}
        onOpenCalculatorMode={openCalculatorWithMode}
      />
    ) : (
      <NotFoundPage onNavigate={navigate} />
    );
  } else if (path === '/about') {
    content = <AboutPage onNavigate={navigate} />;
  } else if (path === '/privacy') {
    content = (
      <PrivacyPage onOpenCookieSettings={handleOpenCookieSettings} onNavigate={navigate} />
    );
  } else if (path === '/contact') {
    content = <ContactPage />;
  } else {
    content = <NotFoundPage onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#111827]">
      <Header currentPath={path} onNavigate={navigate} />
      <main className="flex-1">{content}</main>
      <Footer onNavigate={navigate} onOpenCookieSettings={handleOpenCookieSettings} />
      <CookieBanner
        visible={bannerVisible}
        onAccept={handleAcceptCookies}
        onReject={handleRejectCookies}
        onNavigatePrivacy={() => navigate('/privacy')}
      />
    </div>
  );
}
