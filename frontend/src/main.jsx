import { Suspense, useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import Header from './views/Header';
import Footer from './views/Footer';
import WhatsApp from './views/WhatsApp';
import { PageInteractions, Preferences, SiteLink } from './interactions';
import { AuthPage } from './auth';
import { pages } from './pages';
import './fonts.css';
import './design.css';
import './interactions.css';

function PageView({ View, hash }) {
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, View]);
  return <View />;
}

function App() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [language, setLanguage] = useState(() => localStorage.getItem('tga-lang') === 'ur' ? 'ur' : 'en');
  const [dark, setDark] = useState(() => (localStorage.getItem('tga-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark');
  const path = pathname.replace(/\/$/, '') || '/';
  const demo = path === '/admissions' && new URLSearchParams(search).get('type') === 'demo';
  const page = pages[demo ? '/admissions?type=demo' : path];

  useLayoutEffect(() => {
    localStorage.setItem('tga-lang', language);
    localStorage.setItem('tga-theme', dark ? 'dark' : 'light');
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('dark', dark);
  }, [dark, language]);

  useLayoutEffect(() => {
    document.title = page?.title || 'Time Global Academy';
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash, page?.title]);

  if (['/login', '/register', '/forgot-password', '/reset-password', '/account'].includes(path)) return <AuthPage key={path} path={path} />;
  if (!page) return <main className="mx-auto flex max-w-lg flex-col items-center gap-4 py-24 text-center">
    <h1 className="text-6xl font-semibold tracking-tight">404</h1>
    <p className="text-muted-foreground">The page you are looking for does not exist.</p>
    <div className="flex gap-2"><button className="rounded-md border border-border px-4 py-2" onClick={() => navigate(-1)}>Go back</button>
    <SiteLink className="rounded-md bg-primary px-4 py-2 text-primary-foreground" href="/">Home</SiteLink></div>
  </main>;
  const View = page.View;
  return <Preferences.Provider value={{ language, setLanguage, dark, setDark }}>
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <PageInteractions key={path + (path === '/admissions' ? search : '')}>
        <Suspense fallback={<main className="flex-1" aria-busy="true" />}>
          <PageView View={View} hash={hash} />
        </Suspense>
      </PageInteractions>
      <Footer />
      <WhatsApp />
    </div>
  </Preferences.Provider>;
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
