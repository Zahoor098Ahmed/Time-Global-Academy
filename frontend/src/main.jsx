import { lazy, Suspense, useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, useLocation, useNavigate } from 'react-router-dom';
import PublicPage from './PublicPage';
import { SiteLink } from './interactions';
import { authPaths, pagePath, updateSeo } from './seo';
import { AuthPage } from './auth';
import Portal from './Portal';
import { pages } from './pages';
import { ContentProvider, useContent } from './ContentContext';
import { ArticleDetail, CourseDetail } from './PublicContent';
import './fonts.css';
import './design.css';
import './interactions.css';
import './academy-theme.css';
import './site-motion.css';
import './academy-polish.css';

const Admin = lazy(() => import('./Admin'));
const Trainer = lazy(() => import('./Trainer'));

function PageView({ View, hash }) {
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, View]);
  return <View />;
}

function App() {
  const { pathname, search, hash, key: navigationKey } = useLocation();
  const navigate = useNavigate();
  const content = useContent();
  const [language, setLanguage] = useState(() => localStorage.getItem('tga-lang') === 'ur' ? 'ur' : 'en');
  const [dark, setDark] = useState(() => (localStorage.getItem('tga-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark');
  const path = pagePath(pathname);
  const demo = path === '/admissions' && new URLSearchParams(search).get('type') === 'demo';
  const route = demo ? '/admissions?type=demo' : path;
  const page = Object.hasOwn(pages, route) ? pages[route] : null;
  const course = content.courses.find(item => path === '/courses/' + item.id);
  const article = content.articles.find(item => path === '/blog/' + item.id);

  useLayoutEffect(() => {
    localStorage.setItem('tga-lang', language);
    localStorage.setItem('tga-theme', dark ? 'dark' : 'light');
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.classList.toggle('dark', dark);
  }, [dark, language]);

  useLayoutEffect(() => {
    updateSeo(path, content);
  }, [path, content]);

  useLayoutEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [navigationKey, hash]);

  if (path === '/admin') {
    const previewId = new URLSearchParams(search).get('trainer');
    return <Suspense fallback={<p role="status">Loading admin…</p>}>{previewId ? <Trainer key={previewId} previewId={previewId} /> : <Admin />}</Suspense>;
  }
  if (path === '/trainer') return <Suspense fallback={<p role="status">Loading trainer dashboard…</p>}><Trainer /></Suspense>;
  if (path === '/account/children') return <Navigate to="/account" replace />;
  if (path === '/account') return <Portal />;
  if (authPaths.includes(path)) return <AuthPage key={path} path={path} />;
  if (!page && !course && !article) return <main className="mx-auto flex max-w-lg flex-col items-center gap-4 py-24 text-center">
    <h1 className="text-6xl font-semibold tracking-tight">404</h1>
    <p className="text-muted-foreground">The page you are looking for does not exist.</p>
    <div className="flex gap-2"><button className="rounded-md border border-border px-4 py-2" onClick={() => navigate(-1)}>Go back</button>
    <SiteLink className="rounded-md bg-primary px-4 py-2 text-primary-foreground" href="/">Home</SiteLink></div>
  </main>;
  const View = page;
  return <PublicPage preferences={{ language, setLanguage, dark, setDark }} routeKey={path + (path === '/admissions' ? search : '')}>
    {course ? <CourseDetail key={course.id} course={course} /> : article ? <ArticleDetail key={article.id} article={article} /> : <PageView View={View} hash={hash} />}
  </PublicPage>;
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter><ContentProvider><App /></ContentProvider></BrowserRouter>
);
