import About from './views/about.jsx';
import Admissions from './views/admissions.jsx';
import DemoAdmissions from './views/admissions_type_demo.jsx';
import AiTools from './views/ai-tools.jsx';
import Blog from './views/blog.jsx';
import Contact from './views/contact.jsx';
import Courses from './views/courses.jsx';
import Events from './views/events.jsx';
import Home from './views/home.jsx';
import KidsZone from './views/kids-zone.jsx';
import Parents from './views/parents.jsx';
import Privacy from './views/privacy.jsx';
import Technologies from './views/technologies.jsx';
import Terms from './views/terms.jsx';

export const pages = {
  '/': Home,
  '/about': About,
  '/admissions': Admissions,
  '/admissions?type=demo': DemoAdmissions,
  '/ai-tools': AiTools,
  '/blog': Blog,
  '/contact': Contact,
  '/courses': Courses,
  '/events': Events,
  '/kids-zone': KidsZone,
  '/parents': Parents,
  '/privacy': Privacy,
  '/technologies': Technologies,
  '/terms': Terms,
};
