import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Catalogue, useContent } from './ContentContext';
import { CourseCard } from './PublicContent';
import { api } from './api';
import { Brand, ThemeToggle } from './brand';

import { Copy, SiteLink, LanguageButton } from './preferences';
import EnrollmentNotice from './EnrollmentNotice';
import { courseFormats } from './class-format';

export { Copy, SiteLink, LanguageButton, Preferences } from './preferences';
const SelectedCourse = createContext();
const TestimonialState = createContext();

const navigation = [
  ['/courses', 'Courses', 'کورسز'], ['/ai-tools', 'AI Tools', 'اے آئی ٹولز'],
  ['/kids-zone', 'Kids Zone', 'کڈز زون'], ['/parents', 'Parents', 'والدین'],
  ['/blog', 'Blog', 'بلاگ'], ['/technologies', 'Technologies', 'نئی ٹیکنالوجیز'],
  ['/events', 'Events', 'ایونٹس'], ['/about', 'About', 'ہمارے بارے میں'],
  ['/contact', 'Contact', 'رابطہ'], ['/login', 'Sign in', 'سائن ان'],
  ['/admissions', 'Enroll Now', 'ابھی داخلہ لیں'],
];

export function MobileMenu({ children, signedIn, ...props }) {
  const dialog = useRef(null);
  const close = () => dialog.current.close();
  return <>
    <button {...props} aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>{children}</button>
    <dialog ref={dialog} className="mobile-menu border border-border bg-background text-foreground shadow-lift" aria-label="Navigation" onClick={event => {
      if (event.target === dialog.current) dialog.current.close();
    }}>
      <div className="relative p-6">
        <button className="absolute end-4 top-3 px-2 text-xl text-muted-foreground" aria-label="Close menu" onClick={close}>?</button>
        <div className="mt-6"><Brand onClick={close} /></div>
        <nav className="mt-6 flex flex-col">{navigation.map(([href, text, ur]) => <SiteLink key={href} href={href === '/login' && signedIn ? '/account' : href} className="rounded-xl px-3 py-3 text-base font-medium text-foreground hover:bg-secondary" onClick={close}>{href === '/login' && signedIn ? 'My dashboard' : <Copy ur={ur}>{text}</Copy>}</SiteLink>)}</nav>
        <div className="mt-4 flex items-center gap-2">
          <LanguageButton type="button" className="h-9 rounded-full border border-border bg-background/60 px-3 text-xs font-semibold" />
          <ThemeToggle />
        </div>
        <SiteLink href="/admissions" onClick={close} className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-full bg-brand-orange text-sm font-medium text-brand-orange-ink"><Copy ur="ابھی داخلہ لیں">Enroll Now</Copy></SiteLink>
        <SiteLink href="/about#time-global-tech" onClick={close} className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"><Copy ur="ٹائم گلوبل ٹیک پر واپس جائیں">Back to Time Global Tech</Copy> <span aria-hidden="true">↗</span></SiteLink>
      </div>
    </dialog>
  </>;
}

const initialFilters = { search: '', category: 'All', age: 'All', format: 'All', sort: 'popular' };
export function PageInteractions({ children }) {
  const [filters, setFilters] = useState(initialFilters);
  const academy = useContent();
  const [testimonialIndex, setTestimonial] = useState(0);
  const query = new URLSearchParams(useLocation().search);
  const selected = query.get('course');
  const demo = query.get('type') === 'demo';
  const [choice, setCourse] = useState(null);
  const requested = choice ?? selected;
  const available = academy.courses.some(item => item.id === requested) || (demo && academy.events.some(item => item.title === requested));
  const course = available ? requested : demo ? '' : academy.courses[0]?.id || '';
  const setFilter = (key, value) => setFilters(current => ({ ...current, [key]: value }));
  const keyword = filters.search.trim().toLowerCase();
  const order = {
    popular: (a, b) => b.students - a.students,
    rating: (a, b) => b.rating - a.rating,
    'price-asc': (a, b) => (a.price ?? Infinity) - (b.price ?? Infinity),
    'price-desc': (a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity),
  }[filters.sort];
  const courses = academy.courses.filter(item =>
    (!keyword || [item.title, item.description, item.category].some(value => value.toLowerCase().includes(keyword))) &&
    (filters.category === 'All' || item.category === filters.category) &&
    (filters.age === 'All' || item.age_group === filters.age) &&
    (filters.format === 'All' || courseFormats(item.mode).includes(filters.format))
  ).sort(order);
  return <Catalogue.Provider value={{ filters, setFilter, courses, reset: () => setFilters(initialFilters) }}>
      <SelectedCourse.Provider value={{ course, setCourse }}>
        <TestimonialState.Provider value={{ testimonialIndex, setTestimonial }}>{children}</TestimonialState.Provider>
      </SelectedCourse.Provider>
  </Catalogue.Provider>;
}

export function CategoryButton({ children, className, ...props }) {
  const { filters, setFilter } = useContext(Catalogue);
  const active = filters.category === children;
  const base = className.split(' border-transparent')[0].split(' border-border')[0];
  return <button {...props} className={base + (active ? ' border-transparent bg-brand-deep text-brand-on-deep' : ' border-border bg-card text-muted-foreground hover:border-brand-cyan/60 hover:text-foreground')} aria-pressed={active} onClick={() => setFilter('category', children)}>{children}</button>;
}

export function CourseSearch(props) {
  const { filters, setFilter } = useContext(Catalogue);
  return <input {...props} value={filters.search} onChange={event => setFilter('search', event.target.value)} />;
}

const selectors = {
  'Filter by class format': ['format', [['All', 'Online & in person'], ['Online', 'Online classes'], ['Onsite', 'In-person classes']]],
  'Sort courses': ['sort', [['popular', 'Most popular'], ['rating', 'Highest rated'], ['price-asc', 'Fee: low to high'], ['price-desc', 'Fee: high to low']]],
};
const modeChoices = [['Onsite', 'In person'], ['Online', 'Online'], ['Either', 'Either is fine']];

export function FilterSelect({ control, className }) {
  const { filters, setFilter } = useContext(Catalogue);
  const { course, setCourse } = useContext(SelectedCourse);
  const academy = useContent();
  const ages = [...new Set([...academy.ages, ...academy.courses.map(item => item.age_group)])];
  const filter = control === 'Filter by age group'
    ? ['age', [['All', 'All ages'], ...ages.map(age => [age, 'Ages ' + age])]]
    : selectors[control];
  const isCourse = control.endsWith('course');
  // A demo can be for an event (matched by title) or a course; enrolments choose online or in person, not either.
  const offered = (academy.events.find(item => item.title === course) || academy.courses.find(item => item.id === course))?.mode || 'Both';
  const allowed = control === 'mode' ? modeChoices.filter(([value]) => value !== 'Either') : modeChoices;
  const modes = offered === 'Both' ? allowed : allowed.filter(([value]) => value === offered);
  const choices = filter?.[1] || (isCourse ? [
    ...(control === 'demo-course' ? [['', 'Any course'], ...academy.events.map(({ title }) => [title, title])] : []),
    ...academy.courses.map(({ id, title }) => [id, title]),
  ] : modes);
  return <select key={control.endsWith('mode') ? control + ':' + course : control} className={className + ' academy-select'} id={filter ? undefined : control} name={filter ? undefined : control}
    aria-label={filter ? control : undefined} value={filter ? filters[filter[0]] : isCourse ? course : undefined}
    defaultValue={!filter && !isCourse ? modes[0]?.[0] : undefined}
    onChange={filter ? event => setFilter(filter[0], event.target.value) : isCourse ? event => setCourse(event.target.value) : undefined}>
    {choices.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
  </select>;
}

export function CourseFee() {
  const { course } = useContext(SelectedCourse);
  const details = useContent().courses.find(item => item.id === course);
  if (!details) return null;
  return <p className="rounded-2xl bg-secondary px-4 py-3 text-sm text-muted-foreground">
    <span className="font-semibold text-foreground">{details.title}</span> · {details.duration} · {details.price == null ? 'Fee to be announced' : 'Fee Rs ' + details.price.toLocaleString('en-PK') + ' (instalments available)'}
  </p>;
}

export function CourseCount() {
  const { courses } = useContext(Catalogue);
  return <p className="ms-auto text-sm text-muted-foreground" aria-live="polite">{courses.length} {courses.length === 1 ? 'course' : 'courses'}</p>;
}

export function CourseGrid() {
  const { courses, reset } = useContext(Catalogue);
  if (!courses.length) return <div className="mt-16 rounded-4xl border border-dashed border-border p-10 text-center sm:p-14">
    <h2 className="font-heading text-xl font-bold">No courses match those filters</h2>
    <p className="mt-2 text-sm text-muted-foreground">Try a wider age range, or clear everything and start again.</p>
    <button className="mt-6 rounded-full border border-border px-5 py-2" onClick={reset}>Clear filters</button>
  </div>;
  return <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{courses.map(course => <CourseCard key={course.id} course={course} />)}</div>;
}

export function Categories({ type }) {
  const academy = useContent();
  const courses = type === 'courses';
  const available = [...new Set([...(courses ? academy.categories : []), ...(courses ? academy.courses : academy.articles).map(item => item.category).filter(Boolean)])];
  return <div className={courses ? 'flex flex-wrap gap-2' : 'mt-7 flex flex-wrap gap-2'}>
    {['All', ...available.filter(name => name !== 'All')].map(category => <CategoryButton key={category} type="button" className="rounded-full border px-4 py-2 text-xs font-semibold transition-colors">{category}</CategoryButton>)}
  </div>;
}

export function AdmissionTab({ kind, children, className }) {
  const [params, setParams] = useSearchParams();
  const active = (params.get('type') === 'demo' ? 'demo' : 'enrol') === kind;
  function select(next) {
    const updated = new URLSearchParams(params);
    if (next === 'demo') updated.set('type', 'demo');
    else updated.delete('type');
    setParams(updated, { preventScrollReset: true });
  }
  return <button type="button" role="tab" id={'radix-_R_p9aq_-trigger-' + kind} aria-controls={'radix-_R_p9aq_-content-' + kind} aria-selected={active}
    data-state={active ? 'active' : 'inactive'} className={className} onClick={() => select(kind)}>{children}</button>;
}

const successMessages = {
  enrollment: 'Enrolment received. We’ll contact you about the next batch.',
  demo: 'Demo request received. We’ll be in touch to confirm your class.',
  contact: 'Message sent. We’ll get back to you soon.',
  newsletter: 'You’re subscribed.',
};
export function SubmissionForm({ kind, children, ...props }) {
  const { pathname, search } = useLocation();
  const [state, setState] = useState({ busy: false });
  async function submit(event) {
    event.preventDefault();
    if (state.busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ busy: true });
    try {
      await api('/forms/' + kind, { method: 'POST', data });
      form.reset();
      setState({ busy: false, message: successMessages[kind], learnerName: data.student_name });
    } catch (error) {
      setState({ busy: false, error: error.message, needsSignIn: kind === 'enrollment' && error.status === 401 });
    }
  }
  return <div className={kind === 'newsletter' ? 'academy-newsletter' : undefined}>
    <form {...props} onSubmit={submit} aria-busy={state.busy}>{children}</form>
    {kind === 'enrollment' && state.message && <EnrollmentNotice name={state.learnerName} />}
    {state.message && <p role={kind === 'enrollment' ? undefined : 'status'} className="mt-3 text-sm text-brand-cyan-ink">{state.message} {kind === 'enrollment' && <SiteLink href="/account" className="font-semibold underline">Open my dashboard</SiteLink>}</p>}
    {state.needsSignIn && <SiteLink href={'/login?' + new URLSearchParams({ next: pathname + search })} className="mt-3 inline-block font-semibold underline">Sign in or create an account</SiteLink>}
    {state.error && <p role="alert" className="mt-3 text-sm text-destructive">{state.error}</p>}
  </div>;
}

export function Quiz() {
  const [index, setIndex] = useState(0);
  const [chosen, choose] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, finish] = useState(false);
  const quiz = useContent().quiz;
  const total = quiz.length;
  const question = quiz[index];
  if (!question) return null;
  if (finished) return <div className="rounded-4xl border border-border bg-card p-8 text-center shadow-soft">
    <p className="font-heading text-5xl font-extrabold text-brand-cyan-ink">{score}/{total}</p>
    <h3 className="mt-3 font-heading text-xl font-bold">{score === total ? 'Perfect score — tech genius!' : score >= total / 2 ? 'Nice work!' : 'Good try!'}</h3>
    <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{score === total ? 'You know your AI, robots and passwords. Challenge a friend to beat it.' : 'Every question you missed is something you now know. Play again and beat your score.'}</p>
    <button className="mt-6 rounded-full bg-brand-orange px-5 py-2 text-brand-orange-ink" onClick={() => { setIndex(0); choose(null); setScore(0); finish(false); }}>Play again</button>
  </div>;
  return <div className="rounded-4xl border border-border bg-card p-5 shadow-soft sm:p-7">
    <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground"><span>Question {index + 1} of {total}</span><span className="rounded-full bg-brand-cyan/15 px-3 py-1 text-brand-cyan-ink">Score {score}</span></div>
    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-brand-cyan transition-all duration-300" style={{ width: ((index + Number(chosen !== null)) / total * 100) + '%' }} /></div>
    <h3 className="mt-6 font-heading text-lg font-bold leading-snug sm:text-xl">{question.question}</h3>
    <div className="mt-5 grid gap-2.5">{question.options.map((option, i) => {
      const correct = i === question.correct_index;
      const resultClass = chosen !== null && correct ? 'border-brand-cyan bg-brand-cyan/10' : chosen === i ? 'border-destructive bg-destructive/10' : 'border-border bg-background hover:border-brand-cyan/60';
      return <button key={option} type="button" disabled={chosen !== null} className={'flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-start text-sm font-medium transition-colors ' + resultClass}
        onClick={() => { choose(i); if (correct) setScore(score + 1); }}>{option}{chosen !== null && (correct ? ' ✓' : chosen === i ? ' ×' : '')}</button>;
    })}</div>
    {chosen !== null && <div className="mt-5 rounded-2xl bg-secondary p-4">
      <p className="text-sm leading-relaxed text-muted-foreground">{question.explanation}</p>
      <button className="mt-3 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground" onClick={() => {
        if (index + 1 === total) finish(true);
        else { setIndex(index + 1); choose(null); }
      }}>{index + 1 === total ? 'See my score' : 'Next question'}</button>
    </div>}
  </div>;
}

export function TestimonialControls() {
  const { testimonials } = useContent();
  const { testimonialIndex, setTestimonial } = useContext(TestimonialState);
  const move = offset => setTestimonial(current => (current + offset + testimonials.length) % testimonials.length);
  useEffect(() => {
    if (testimonials.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setTestimonial(current => (current + 1) % testimonials.length), 8000);
    return () => clearInterval(timer);
  }, [setTestimonial, testimonialIndex, testimonials.length]);
  if (testimonials.length < 2) return null;
  return <div className="mt-7 flex items-center gap-2">
    {[-1, 1].map((offset, i) => <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-input bg-transparent shadow-sm hover:bg-accent" key={offset} aria-label={i ? 'Next testimonial' : 'Previous testimonial'} onClick={() => move(offset)}>
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={i ? 'm9 18 6-6-6-6' : 'm15 18-6-6 6-6'} /></svg>
    </button>)}
    <div className="ms-3 flex items-center gap-1.5">{testimonials.map((person, i) => <button type="button" className={'h-1.5 rounded-full transition-all ' + (testimonialIndex === i ? 'w-6 bg-brand-cyan-ink' : 'w-1.5 bg-foreground/20')} aria-current={testimonialIndex === i} aria-label={'Show testimonial ' + (i + 1)} key={person.name} onClick={() => setTestimonial(i)} />)}</div>
  </div>;
}

export function TestimonialCard() {
  const { testimonialIndex } = useContext(TestimonialState);
  const { testimonials } = useContent();
  const entry = testimonials[testimonialIndex % testimonials.length];
  if (!entry) return null;
  return <div className="relative min-h-[300px]">
    <figure className="rounded-5xl border border-border bg-card p-8 shadow-lift sm:p-10" key={entry.name}>
      <svg className="h-8 w-8 text-brand-cyan" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM3 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" /></svg>
      <blockquote className="mt-4 font-heading text-lg font-medium leading-relaxed sm:text-xl">“{entry.quote}”</blockquote>
      <figcaption className="mt-7 flex items-center gap-4"><img src={entry.image} className="h-12 w-12 rounded-full object-cover" alt={entry.name} />
        <div><p className="text-sm font-semibold">{entry.name}</p><p className="text-xs text-muted-foreground">{entry.role} · {entry.course}</p></div>
        <div aria-label={entry.rating + ' out of 5 stars'} className="ms-auto hidden items-center gap-0.5 sm:flex">{Array.from({ length: entry.rating }, (_, i) => <svg key={i} className="h-3.5 w-3.5 fill-brand-orange text-brand-orange" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>)}</div>
      </figcaption>
    </figure>
  </div>;
}
