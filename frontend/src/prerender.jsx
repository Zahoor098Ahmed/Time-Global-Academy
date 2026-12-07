import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import PublicPage from './PublicPage';
import { pages } from './pages';
import baseline from './academy.json';
import { ContentProvider } from './ContentContext';
import { ArticleDetail, CourseDetail } from './PublicContent';
export { authPaths, getSeo, seoTags } from './seo';
export { baseline };

export function listPublicPaths(content) {
  return [
    ...Object.keys(pages).filter(path => !path.includes('?')),
    ...content.courses.map(course => '/courses/' + course.id),
    ...content.articles.map(article => '/blog/' + article.id),
  ];
}

const preferences = { language: 'en', dark: false };

export function renderPage(path, content) {
  const course = content.courses.find(item => path === '/courses/' + item.id);
  const article = content.articles.find(item => path === '/blog/' + item.id);
  const View = pages[path];
  return renderToString(
    <StaticRouter location={path}>
      <ContentProvider initial={content} live={false}>
        <PublicPage preferences={preferences} routeKey={path}>
          {course ? <CourseDetail course={course} /> : article ? <ArticleDetail article={article} /> : <View />}
        </PublicPage>
      </ContentProvider>
    </StaticRouter>
  );
}

export function renderNotFound() {
  return '<main class="mx-auto max-w-lg py-24 text-center"><h1 class="text-6xl font-semibold">404</h1><p class="my-4">The page you are looking for does not exist.</p><a href="/">Home</a></main>';
}
