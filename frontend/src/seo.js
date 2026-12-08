import academy from './academy.json';

const brand = 'Time Global Academy';
// Change this date whenever the privacy policy or terms are revised.
export const legalUpdated = '2026-12-08';
const legalPaths = new Set(['/privacy', '/terms']);
const defaults = {
  '/': [brand + ' | AI, Coding & Robotics Classes in Karachi', 'Hands-on AI, coding, robotics and digital skills classes for kids and teens, live online or at our Karachi campus. Explore courses or book a free demo.'],
  '/about': ['About Time Global Academy', 'Meet the instructors at Time Global Academy, a Time Global Tech initiative offering practical technology classes for young learners.'],
  '/admissions': ['Admissions & Free Demo Classes', 'Apply to Time Global Academy or book a free demo class. Choose from AI, robotics, coding and digital skills courses for students.'],
  '/ai-tools': ['AI Tools for Students', 'Explore the AI tools taught at Time Global Academy, including child-friendly activities and practical tips for safe use.'],
  '/blog': ['AI & Coding Guides for Families', 'Read practical guides for parents and students about AI, screen time, robotics, coding and staying safe online.'],
  '/contact': ['Contact Time Global Academy in Karachi', 'Ask about courses, class schedules or admission. Find contact options and campus details for Time Global Academy in Karachi.'],
  '/courses': ['AI, Coding & Robotics Courses for Kids', 'Find AI, Scratch, Python, robotics and web development classes for kids and teens, online or at our Karachi campus. Browse courses by age, topic and class format.'],
  '/events': ['Technology Camps & Workshops', 'Explore upcoming AI workshops, coding camps and academy events for students in Karachi and online.'],
  '/kids-zone': ['Tech Quiz & Student Projects', 'Try a free technology quiz for kids and explore games, robots and other projects built by Time Global Academy students.'],
  '/parents': ['Parent Guide to AI & Coding Classes', 'Find answers about class safety, screen time, age groups, course fees and student progress at Time Global Academy.'],
  '/privacy': ['Privacy Policy', 'Read how Time Global Academy collects, uses and protects student and parent information for its online and Karachi campus AI and coding classes.'],
  '/terms': ['Terms and Conditions', 'Terms for enrolment, live online and Karachi campus classes, fees, instalments, student conduct and portal accounts at Time Global Academy.'],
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
  const academyId = origin && new URL('/', origin).href + '#academy';
  const settings = content.settings?.[0] || {};

  if (canonical && path === '/') {
    // Social profiles count only when they point at the academy's own page, not a site's home page.
    const profiles = [settings.facebookUrl, settings.instagramUrl, settings.linkedinUrl, settings.youtubeUrl]
      .filter(url => { try { return new URL(url).pathname.replace(/\/+$/, '') !== ''; } catch { return false; } });
    graph.push({
      '@type': 'EducationalOrganization',
      '@id': academyId,
      name: brand,
      url: canonical,
      logo: new URL('/images/academy-logo.png', origin).href,
      ...(settings.address ? { address: { '@type': 'PostalAddress', streetAddress: settings.address, addressLocality: 'Karachi', addressCountry: 'PK' } } : {}),
      ...(settings.phone ? { telephone: settings.phone } : {}),
      ...(settings.email ? { email: settings.email } : {}),
      ...(profiles.length ? { sameAs: profiles } : {}),
    }, {
      '@type': 'WebSite',
      '@id': canonical + '#website',
      name: brand,
      url: canonical,
      publisher: { '@id': canonical + '#academy' },
    });
  }
  if (canonical && course) {
    const formats = (course.mode || 'Onsite') === 'Both' ? ['Online', 'Onsite'] : [course.mode || 'Onsite'];
    graph.push({
      '@type': 'Course',
      name: course.title,
      description: course.description,
      url: canonical,
      ...(course.image ? { image: new URL(course.image, origin).href } : {}),
      provider: { '@type': 'EducationalOrganization', '@id': academyId, name: brand, url: new URL('/', origin).href },
      ...(course.level ? { educationalLevel: course.level } : {}),
      ...(course.outcomes?.length ? { teaches: course.outcomes } : {}),
      inLanguage: 'en',
      ...(course.price != null ? { offers: { '@type': 'Offer', category: 'Paid', price: course.price, priceCurrency: 'PKR', url: canonical } } : {}),
      hasCourseInstance: formats.map(mode => ({
        '@type': 'CourseInstance',
        courseMode: mode,
        ...(mode === 'Onsite' && settings.address ? { location: { '@type': 'Place', name: brand, address: settings.address } } : {}),
        ...(course.schedule ? { courseSchedule: { '@type': 'Schedule', description: course.schedule } } : {}),
      })),
    });
  }
  if (canonical && article) {
    graph.push({
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      url: canonical,
      mainEntityOfPage: canonical,
      ...(article.image ? { image: new URL(article.image, origin).href } : {}),
      ...(/^\d{4}-\d{2}-\d{2}$/.test(article.date || '') ? { datePublished: article.date } : {}),
      ...(article.author ? { author: { '@type': 'Person', name: article.author } } : {}),
      publisher: { '@type': 'EducationalOrganization', '@id': academyId, name: brand },
    });
  }
  if (canonical && legalPaths.has(path)) {
    graph.push({
      '@type': 'WebPage',
      '@id': canonical + '#webpage',
      url: canonical,
      name: label,
      description,
      inLanguage: 'en',
      dateModified: legalUpdated,
      isPartOf: { '@type': 'WebSite', name: brand, url: new URL('/', origin).href },
      publisher: { '@type': 'EducationalOrganization', '@id': academyId, name: brand },
    });
  }
  if (canonical && (course || article || legalPaths.has(path))) {
    const trail = course ? [['Courses', '/courses']] : article ? [['Blog', '/blog']] : [];
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [['Home', '/'], ...trail, [label, path]].map(([name, url], i) => ({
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
