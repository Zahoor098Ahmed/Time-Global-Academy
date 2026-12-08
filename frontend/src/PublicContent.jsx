import { useContext } from 'react';
import { SiteLink } from './preferences';
import { formatLabel } from './class-format';
import { Catalogue, useContent } from './ContentContext';

const grid = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3';
const card = 'academy-media-card group flex h-full flex-col overflow-hidden rounded-4xl border border-border bg-card shadow-soft transition-all hover:shadow-lift';
const action = 'academy-card-action inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary/90';
const dateText = value => /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' }) : value;
const fee = amount => amount == null ? 'Fee to be announced' : 'Rs ' + amount.toLocaleString('en-PK');

function Cover({ image, title, className = 'aspect-[16/10]' }) {
  return image ? <div className={className + ' overflow-hidden bg-muted'}>
    <img src={image} alt={title} className="h-full w-full object-cover" loading="lazy" />
  </div> : null;
}

export function CourseCard({ course }) {
  const href = '/courses/' + course.id;
  return <article className={card}>
    {course.image && <SiteLink href={href} aria-label={course.title} className="relative block">
      <Cover image={course.image} title={course.title} />
      <span className="absolute start-4 top-4 rounded-full bg-background px-3 py-1 text-xs font-semibold shadow-soft">Ages {course.age_group}</span>
    </SiteLink>}
    <div className="academy-card-body flex flex-1 flex-col">
      <div className="flex flex-wrap gap-2 text-xs font-semibold text-brand-cyan-ink"><span>{course.category}</span><span>{course.level}</span></div>
      <h3 className="mt-2 font-heading text-lg font-bold"><SiteLink href={href}>{course.title}</SiteLink></h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
      <p className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground"><span>{course.duration}</span><span>{formatLabel(course.mode)}</span>{course.rating > 0 && <span>★ {course.rating}</span>}</p>
      <div className="academy-card-footer mt-auto flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold">{fee(course.price)}</span>
        <SiteLink href={'/admissions?course=' + course.id} className={action}>Enroll</SiteLink>
      </div>
    </div>
  </article>;
}

export function PopularLinks() {
  const { courses } = useContent();
  return <ul className="mt-4 space-y-2.5 text-sm">{courses.filter(course => course.featured).slice(0, 5).map(course =>
    <li key={course.id}><SiteLink className="text-muted-foreground hover:text-brand-cyan-ink" href={'/courses/' + course.id}>{course.title}</SiteLink></li>)}</ul>;
}

export function FeaturedCourses() {
  const courses = useContent().courses.filter(course => course.featured).slice(0, 6);
  return <div className={'mt-10 ' + grid}>{courses.map(course => <CourseCard key={course.id} course={course} />)}</div>;
}

export function PublicArticles({ featured = false, editorial = false }) {
  const { filters } = useContext(Catalogue);
  const articles = useContent().articles.filter(article => featured || filters.category === 'All' || article.category === filters.category);
  const lead = editorial && filters.category === 'All'
    ? [...articles].sort((a, b) => b.date.localeCompare(a.date))[0]
    : null;
  const visible = featured ? articles.slice(0, 3) : articles.filter(article => article !== lead);
  return <>
    {lead && <article className="academy-journal-lead">
      {lead.image && <SiteLink href={'/blog/' + lead.id} aria-label={lead.title}>
        <Cover image={lead.image} title="" className="academy-journal-lead-image" />
      </SiteLink>}
      <div className="academy-journal-lead-copy">
        <p className="text-xs font-semibold text-brand-cyan-ink">{lead.category}</p>
        <h3 className="font-heading font-bold">{lead.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{lead.excerpt}</p>
        <p className="text-xs text-muted-foreground">{dateText(lead.date)} {'·'} {lead.read_time}</p>
        <SiteLink href={'/blog/' + lead.id} className={action}>Read article <span aria-hidden="true">↗</span></SiteLink>
      </div>
    </article>}
    <div className={(featured ? 'mt-10 ' : '') + grid}>
    {visible.map(article => <article key={article.id} className={card}>
      {article.image && <SiteLink href={'/blog/' + article.id} aria-label={article.title}><Cover image={article.image} title={article.title} /></SiteLink>}
      <div className="academy-card-body flex flex-1 flex-col">
        <p className="text-xs font-semibold text-brand-cyan-ink">{article.category}</p>
        <h3 className="mt-2 font-heading text-lg font-bold"><SiteLink href={'/blog/' + article.id}>{article.title}</SiteLink></h3>
        <p className="mt-2 text-sm text-muted-foreground">{article.excerpt}</p>
        <p className="mt-auto pt-4 text-xs text-muted-foreground">{dateText(article.date)} · {article.read_time}</p>
      </div>
    </article>)}
    {!visible.length && !lead && <p className="text-sm text-muted-foreground">No articles here yet.</p>}
    </div>
  </>;
}

export function PublicEvents() {
  const events = [...useContent().events].sort((a, b) => a.date.localeCompare(b.date));
  return <div className={grid}>{events.map(event => <article key={event.id} className={card}>
    <Cover image={event.image} title={event.title} className="h-44" />
    <div className="academy-card-body flex flex-1 flex-col">
      <p className="text-xs font-semibold text-brand-cyan-ink">{event.type}</p>
      <h2 className="mt-1 font-heading text-lg font-bold">{event.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{event.description}</p>
      <p className="mt-4 text-xs text-muted-foreground">{dateText(event.date)} · {event.time}</p>
      <p className="mt-1 text-xs text-muted-foreground">{event.location} · {event.mode}</p>
      <p className="mt-1 text-xs text-muted-foreground">{event.seats} seats</p>
      <div className="academy-card-footer mt-auto flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold">{event.price}</span>
        <SiteLink className={action} href={'/admissions?' + new URLSearchParams({ type: 'demo', course: event.title })}>Reserve a seat</SiteLink>
      </div>
    </div>
  </article>)}</div>;
}

export function PublicFaqs() {
  const { faqs } = useContent();
  return <div className="mt-8 rounded-4xl border border-border bg-card px-5 shadow-soft sm:px-7">
    {faqs.map(({ id, q, a }) => <details key={id} className="border-b border-border py-4 last:border-b-0">
      <summary className="cursor-pointer text-sm font-semibold sm:text-base">{q}</summary>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a}</p>
    </details>)}
  </div>;
}

export function PublicProjects() {
  const { projects } = useContent();
  return <div className={'mt-8 ' + grid}>{projects.map(project => <article key={project.id} className={card}>
    <Cover image={project.image} title={project.title} className="h-40" />
    <div className="academy-card-body">
      <p className="text-xs font-semibold text-brand-cyan-ink">{project.tag}</p>
      <h3 className="mt-1 font-heading text-base font-bold">{project.title}</h3>
      <p className="text-xs text-brand-cyan-ink">{project.student}</p>
      <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
    </div>
  </article>)}</div>;
}

export function CourseDetail({ course }) {
  const { courses, instructors } = useContent();
  const instructor = course.instructorProfile === null ? null : course.instructorProfile
    ? instructors.find(profile => profile.id === course.instructorProfile)
    : { name: course.instructor, image: course.instructor_image, title: course.instructor_title, bio: course.instructor_bio };
  const related = courses.filter(item => item.id !== course.id && item.category === course.category).slice(0, 3);
  return <main className="flex-1">
    <section className="border-b border-border bg-brand-surface">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <SiteLink className="text-sm font-medium text-muted-foreground" href="/courses">← All courses</SiteLink>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-brand-cyan-ink">{course.category} · Ages {course.age_group} · {course.level}</p>
            <h1 className="mt-3 font-heading text-4xl font-extrabold sm:text-5xl">{course.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{course.description}</p>
            <p className="mt-5 text-sm text-muted-foreground">{course.duration} · {formatLabel(course.mode)} · {course.schedule}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <SiteLink href={'/admissions?course=' + course.id} className={action}>Enroll · {fee(course.price)}</SiteLink>
              <SiteLink href={'/admissions?type=demo&course=' + course.id} className="rounded-full border border-border px-4 py-2 text-xs font-semibold">Book a free demo</SiteLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-4xl border border-border bg-card shadow-soft"><Cover image={course.image} title={course.title} /></div>
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-10">
          <div><h2 className="font-heading text-2xl font-bold">What students will learn</h2>
            <ul className="mt-4 space-y-2 ps-5 text-sm text-muted-foreground">{course.outcomes.map((value, i) => <li className="list-disc" key={i}>{value}</li>)}</ul>
          </div>
          <div><h2 className="font-heading text-2xl font-bold">Weekly syllabus</h2>
            {course.syllabus.map(({ week, title, detail }, i) => <details key={i} className="border-b border-border py-4">
              <summary className="cursor-pointer text-sm font-semibold">Week {week} · {title}</summary><p className="mt-2 text-sm text-muted-foreground">{detail}</p>
            </details>)}
          </div>
          <div><h2 className="font-heading text-2xl font-bold">Tools</h2><p className="mt-3 text-sm text-muted-foreground">{course.tools.join(' · ')}</p></div>
        </div>
        {(instructor?.name || course.certificate) && <aside className="rounded-4xl border border-border bg-card p-6 shadow-soft">
          {instructor?.name && <>
          <h2 className="font-heading text-xl font-bold">Your instructor</h2>
          <div className="mt-4 flex items-center gap-3">
            {instructor.image && <img className="h-12 w-12 rounded-full object-cover" src={instructor.image} alt="" />}
            <div><p className="font-semibold">{instructor.name}</p><p className="text-xs text-muted-foreground">{instructor.title}</p></div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{instructor.bio}</p>
          </>}
          {course.certificate && <div className={(instructor?.name ? "mt-6 " : "") + "rounded-3xl bg-brand-deep p-5 text-brand-on-deep"}>
            <h3 className="font-heading font-bold">Certificate included</h3><p className="mt-2 text-sm">{course.certificate}</p>
          </div>}
        </aside>}
      </div>
      {related.length > 0 && <div className="mt-12"><h2 className="font-heading text-2xl font-bold">Related courses</h2>
        <div className={'mt-6 ' + grid}>{related.map(item => <CourseCard key={item.id} course={item} />)}</div></div>}
    </section>
  </main>;
}

export function ArticleDetail({ article }) {
  const blocks = [];
  for (const rawLine of article.content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('- ')) {
      const previous = blocks.at(-1);
      if (previous?.items) previous.items.push(line.slice(2));
      else blocks.push({ items: [line.slice(2)] });
    } else {
      blocks.push({ line });
    }
  }
  return <main className="flex-1">
    <article className="academy-article">
      <header className="academy-article-header">
        <div className="academy-article-intro">
          <SiteLink className="academy-article-back" href="/blog"><span aria-hidden="true">←</span> All articles</SiteLink>
          <p className="academy-article-category">{article.category}</p>
          <h1>{article.title}</h1>
          <p className="academy-article-excerpt">{article.excerpt}</p>
          <div className="academy-article-byline">
            <strong>{article.author}</strong>
            <time dateTime={article.date}>{dateText(article.date)}</time>
            <span>{article.read_time}</span>
          </div>
        </div>
      </header>
      {article.image && <figure className="academy-article-cover">
        <img src={article.image} alt="" fetchPriority="high" />
      </figure>}
      <div className="academy-article-reading">
        {blocks.map(({ line, items }, i) => {
          if (items) return <ul key={i}>{items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
          if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>;
          return <p key={i}>{line}</p>;
        })}
        <footer className="academy-article-actions">
          <SiteLink href="/blog" className={action}>Browse articles</SiteLink>
          <SiteLink href="/courses" className={action}>Explore courses</SiteLink>
        </footer>
      </div>
    </article>
  </main>;
}
