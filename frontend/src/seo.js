import academy from './academy.json';

const brand = 'Time Global Academy';
const defaults = {
  '/': [brand + ' | AI, Coding & Robotics Classes in Karachi', 'Time Global Academy offers hands-on AI, coding, robotics and digital skills classes for kids and teens at its Karachi campus. Explore courses or book a free demo.'],
  '/about': ['About Time Global Academy', 'Meet the instructors at Time Global Academy, a Time Global Tech initiative offering practical technology classes for young learners.'],
  '/admissions': ['Admissions & Free Demo Classes', 'Apply to Time Global Academy or book a free demo class. Choose from AI, robotics, coding and digital skills courses for students.'],
  '/ai-tools': ['AI Tools for Students', 'Explore the AI tools taught at Time Global Academy, including child-friendly activities and practical tips for safe use.'],
  '/blog': ['AI, Coding & Technology Guides for Families', 'Read practical guides for parents and students about AI, screen time, robotics, coding and staying safe online.'],
  '/contact': ['Contact Time Global Academy in Karachi', 'Ask about courses, class schedules or admission. Find contact options and campus details for Time Global Academy in Karachi.'],
  '/courses': ['AI, Coding & Robotics Courses for Kids in Karachi', 'Find AI, Scratch, Python, robotics and web development classes for kids and teens at our Karachi campus. Browse the in-person courses by age and topic.'],
  '/events': ['Technology Camps & Workshops', 'Explore upcoming AI workshops, coding camps and academy events for students in Karachi and online.'],
  '/kids-zone': ['Tech Quiz & Student Projects', 'Try a free technology quiz for kids and explore games, robots and other projects built by Time Global Academy students.'],
  '/parents': ['Parent Guide to AI & Coding Classes', 'Find answers about class safety, screen time, age groups, course fees and student progress at Time Global Academy.'],
  '/technologies': ['New Technologies Explained for Students', 'Explore student-friendly explanations of AI, robotics, app development and other technologies taught at Time Global Academy.'],
};

const authTitles = new Map([
  ['/login', 'Sign in'], ['/register', 'Create an account'], ['/account', 'My dashboard'],
  ['/account/children', 'Child portal'], ['/admin/login', 'Admin sign in'],
  ['/trainer/login', 'Trainer sign in'], ['/trainer', 'Trainer dashboard'],
  ['/forgot-password', 'Forgot password'], ['/reset-password', 'Reset password'],
]);

export const authPaths = [...authTitles.keys()];

export function pagePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/';
}

export function getSeo(path, origin, content = academy) {
  const course = content.courses.find(item => path === "/courses/" + item.id);
  const article = content.articles.find(item => path === "/blog/" + item.id);
  const section = Object.hasOwn(defaults, path) ? defaults[path] : null;
  const label = course?.title || article?.title || section?.[0] || authTitles.get(path) || (path === '/admin' ? 'Academy admin' : 'Page not found');
  const title = path === '/' || path === '/about' || path === '/contact' ? label : label + ' | ' + brand;
  const description = course?.description || article?.excerpt || section?.[1];
  const canonical = origin && description ? new URL(path, origin).href : null;
  const graph = [];

  if (canonical && path === '/') {
    graph.push({
      '@type': 'EducationalOrganization',
      '@id': canonical + '#academy',
      name: brand,
      url: canonical,
      logo: new URL('/images/academy-logo.png', origin).href,
    }, {
      '@type': 'WebSite',
      '@id': canonical + '#website',
      name: brand,
      url: canonical,
      publisher: { '@id': canonical + '#academy' },
    });
  }
  if (canonical && (course || article)) {
    const parent = course ? ['Courses', '/courses'] : ['Blog', '/blog'];
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], parent, [label, path]].map(([name, url], i) => ({
        '@type': 'ListItem', position: i + 1, name, item: new URL(url, origin).href,
      })),
    });
  }
  return {
    title, description, canonical,
    robots: canonical ? 'index, follow, max-image-preview:large' : 'noindex, follow',
    image: canonical ? new URL(course?.image || article?.image || content.settings[0]?.heroImage || '/images/photo-1503676260728-1c00da094a0b-1200.jpg', origin).href : null,
    type: article ? 'article' : 'website',
    schema: graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null,
  };
}

export function seoTags(seo) {
  const tags = [
    ['meta', { name: 'robots', content: seo.robots }],
    ['meta', { name: 'description', content: seo.description }],
    ['link', { rel: 'canonical', href: seo.canonical }],
  ];
  if (seo.canonical) {
    for (const [property, content] of Object.entries({
      'og:site_name': brand, 'og:title': seo.title, 'og:description': seo.description,
      'og:url': seo.canonical, 'og:type': seo.type, 'og:image': seo.image,
    })) tags.push(['meta', { property, content }]);
    tags.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }]);
  }
  if (seo.schema) tags.push(['script', { type: 'application/ld+json' }, JSON.stringify(seo.schema).replaceAll('<', '\\u003c')]);
  return tags.filter(([, attributes]) => Object.values(attributes).every(Boolean));
}

export function updateSeo(path, content) {
  const seo = getSeo(path, document.documentElement.dataset.siteOrigin, content);
  document.title = seo.title;
  document.head.querySelectorAll('[data-seo]').forEach(tag => tag.remove());
  for (const [type, attributes, body] of seoTags(seo)) {
    const tag = document.createElement(type);
    for (const [name, value] of Object.entries(attributes)) tag.setAttribute(name, value);
    tag.dataset.seo = '';
    if (body) tag.textContent = body;
    document.head.append(tag);
  }
}
