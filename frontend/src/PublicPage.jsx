import { useLocation } from "react-router-dom";
import Header from './views/Header';
import Footer from './views/Footer';
import WhatsApp from './views/WhatsApp';
import { PageInteractions, Preferences } from './interactions';
import { useSectionMotion } from './section-motion';

export default function PublicPage({ preferences, routeKey, children }) {
  const site = useSectionMotion(routeKey);
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, '');
  let artwork;
  if (path === '/parents') artwork = 'parents';
  else if (path === '/blog' || path.startsWith('/blog/')) artwork = 'journal';
  else if (path === '/ai-tools' || path.startsWith('/courses/ai-')) artwork = 'ai';
  else if (path === '/technologies' || path.startsWith('/courses/automation')) artwork = 'automation';
  else if (path === '/courses' || path === '/kids-zone' || path.startsWith('/courses/robotics')) artwork = 'robotics';
  else if (path.startsWith('/courses/seo')) artwork = 'seo';
  return <Preferences.Provider value={preferences}>
    <div ref={site} data-artwork={artwork} className="academy-site flex min-h-screen flex-col bg-background">
      <Header />
      <PageInteractions key={routeKey}>{children}</PageInteractions>
      <Footer />
      <WhatsApp />
    </div>
  </Preferences.Provider>;
}
