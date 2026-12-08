import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { api } from './api';
import { invalidatePublicContent } from './content-cache';
import { SiteLink } from './preferences';
import TrainerManagement from './TrainerManagement';
import { LearningEditor } from './LearningRecord';
import WorkspaceNavigation from './WorkspaceNavigation';
import BatchManagement from './BatchManagement';
import { courseFormats, formatLabel, formatOptions } from './class-format';
import './admin.css';

const groups = {
  courses: 'Courses', articles: 'Blog articles', events: 'Events', faqs: 'Parent FAQs',
  testimonials: 'Testimonials', quiz: 'Kids Zone quiz', projects: 'Student projects', pageCopy: 'Page text', pageImages: 'Page images', settings: 'Site settings',
};
const inboxes = { enrollment: 'Enrolments', demo: 'Demo bookings', contact: 'Contact messages', newsletter: 'Newsletter', users: 'Accounts' };
const activityLabels = { enrollment: 'Enrolment request', demo: 'Demo booking', contact: 'Contact message' };
const navigation = [
  { label: 'Staff', items: { trainers: 'Trainers', instructors: 'Public trainer profiles' } },
  { label: 'Content', items: groups },
  { label: 'Academy operations', items: { batches: 'Course batches', ...inboxes } },
];
const input = 'w-full rounded-lg border border-input bg-background px-3 py-2 text-sm';
const primary = 'rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60';
const secondary = 'rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-secondary';
const panel = 'rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-6';
const human = name => name.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, first => first.toUpperCase());
const display = record => record.title || record.q || record.question || record.name || record.text || record.alt || record.image;

function Alert({ error, message }) {
  return error ? <p role="alert" className="my-3 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>
    : message ? <p role="status" className="my-3 rounded-lg bg-secondary p-3 text-sm">{message}</p> : null;
}

function Field({ name, example, draft, change }) {
  const value = draft[name];
  const label = human(name);
  if (typeof example === 'boolean') return <label className="flex items-center gap-2 text-sm font-medium">
    <input type="checkbox" checked={Boolean(value)} onChange={event => change(name, event.target.checked)} /> {label}
  </label>;
  if (name === 'mode') return <label className="block space-y-1 text-sm font-medium">
    <span>Class format</span>
    <select className={input} value={value || 'Onsite'} onChange={event => change(name, event.target.value)}>
      {formatOptions.map(([key, title]) => <option key={key} value={key}>{title}</option>)}
    </select>
    <span className="text-xs text-muted-foreground">In person classes meet at the Karachi campus. With both, students choose when they enrol.</span>
  </label>;
  const control = Array.isArray(example) || ['text', 'description', 'content', 'quote', 'excerpt', 'a', 'explanation'].includes(name)
    ? <textarea className={input} rows={name === 'content' ? 10 : Array.isArray(example) ? 4 : 3} value={value ?? ''} onChange={event => change(name, event.target.value)} />
    : <input className={input} type={typeof example === 'number' ? 'number' : name === 'date' ? 'date' : name === 'email' ? 'email' : 'text'}
        step="any" value={value ?? ''} onChange={event => change(name, event.target.value)} />;
  return <label className="block space-y-1 text-sm font-medium">
    <span>{label}</span>{control}
    {name === 'correct_index' && <span className="text-xs text-muted-foreground">First option is 0, second is 1.</span>}
    {name === 'syllabus' && <span className="text-xs text-muted-foreground">One lesson per line, in the format Week number | Title | Detail.</span>}
    {Array.isArray(example) && name !== 'syllabus' && <span className="text-xs text-muted-foreground">One item per line.</span>}
    {name === 'content' && <span className="text-xs text-muted-foreground">Start a heading with ## and a bullet with -.</span>}
    {name.endsWith('Url') && <span className="text-xs text-muted-foreground">
      {['privacyUrl', 'termsUrl'].includes(name) ? 'Leave empty to use the academy’s own ' + (name === 'termsUrl' ? '/terms' : '/privacy') + ' page, or enter another page or HTTPS link.'
        : 'The academy’s own profile page, such as https://www.facebook.com/timeglobalacademy. Leave empty to hide it on the website.'}</span>}
  </label>;
}

function draftFields(record) {
  return Object.fromEntries(Object.entries(record).map(([key, value]) => [key,
    key === 'syllabus' ? value.map(row => [row.week, row.title, row.detail].join(' | ')).join('\n') :
    Array.isArray(value) ? value.join('\n') : value]));
}

function parseFields(fields, template) {
  const output = {};
  for (const [key, example] of Object.entries(template)) {
    if (key === 'id') continue;
    const value = fields[key];
    if (Array.isArray(example)) {
      const lines = value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      output[key] = key === 'syllabus' ? lines.map(line => {
        const [week, title = '', ...detail] = line.split('|').map(part => part.trim());
        return { week: Number(week), title, detail: detail.join(' | ') };
      }) : lines;
    } else output[key] = typeof example === 'number' ? (key === 'price' && value === '' ? null : Number(value)) : value;
  }
  return output;
}

function ContentEditor({ group }) {
  const [list, setList] = useState(null);
  const [draft, setDraft] = useState(null);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState({});
  useEffect(() => {
    let current = true;
    api('/admin/content/' + group).then(data => {
      if (!current) return;
      setList(data);
      if (data.items.length && matchMedia('(min-width: 1024px)').matches) edit(data.items[0]);
    })
      .catch(error => { if (current) setStatus({ error: error.message }); });
    return () => { current = false; };
  }, [group]);

  function edit(item) {
    setStatus({});
    const record = item?.record || Object.fromEntries(Object.entries(list.template).map(([name, value]) => [
      name, name === 'mode' ? 'Both' : Array.isArray(value) ? [] : typeof value === 'string' ? '' : typeof value === 'number' ? 0 : false,
    ]));
    setDraft({ fields: draftFields(record), published: item?.published ?? false, revision: item ? item.revision || 0 : null });
  }

  async function save(event) {
    event.preventDefault();
    setStatus({ busy: true });
    try {
      const slug = draft.fields.id.trim().toLowerCase();
      const saved = await api('/admin/content/' + group + '/' + encodeURIComponent(slug), {
        method: 'PUT',
        data: { record: parseFields(draft.fields, list.template), published: draft.published, revision: draft.revision },
      });
      setList(current => ({ ...current, items: current.items.some(item => item.record.id === slug)
        ? current.items.map(item => item.record.id === slug ? saved : item) : [...current.items, saved] }));
      setDraft({ fields: draftFields(saved.record), published: saved.published, revision: saved.revision });
      invalidatePublicContent();
      setStatus({ message: saved.published ? 'Saved and published.' : 'Draft saved.' });
    } catch (error) {
      setStatus({ error: error.message });
    }
  }

  const visible = list?.items.filter(({ record }) => [display(record), record.page, record.id].some(value => value?.toLowerCase().includes(query.trim().toLowerCase())));
  return <div className="academy-editor-layout">
    <section className={panel + ' academy-admin-records'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-heading text-base font-bold">Items {list && <span className="academy-admin-count">{list.items.length}</span>}</h2>
        {list && !list.fixed && <button type="button" onClick={() => edit()} className={primary}>+ Add item</button>}
      </div>
      <label className="mt-4 block text-sm font-medium">Search
        <input className={input + ' mt-1'} value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      {!list && !status.error && <p className="mt-4 text-sm">Loading…</p>}
      {!list && <Alert error={status.error} />}
      <ul className="academy-admin-record-list mt-3 space-y-2" aria-label={groups[group] + ' items'}>
        {visible?.map(item => <li key={item.record.id}><button type="button" className="w-full rounded-lg border border-border p-3 text-start text-sm hover:bg-secondary" onClick={() => edit(item)} aria-pressed={draft?.fields.id === item.record.id}>
          <span className="block line-clamp-2 font-semibold">{display(item.record)}</span>
          <span className="academy-admin-status" data-published={item.published}>{item.record.page || (item.published ? 'Published' : 'Draft')}</span>
        </button></li>)}
      </ul>
      {visible?.length === 0 && <p className="mt-4 text-sm text-muted-foreground">No matching items.</p>}
    </section>
    <section className={panel + ' academy-admin-editor'} data-empty={!draft}>
      {draft ? <form onSubmit={save} className="space-y-4">
        <h2 className="font-heading text-lg font-bold">{draft.revision === null ? 'New item' : display(draft.fields) || 'Edit item'}</h2>
        {!list.fixed && <label className="block space-y-1 text-sm font-medium"><span>URL slug</span><input className={input} required pattern="[a-z0-9]+(-[a-z0-9]+)*" disabled={draft.revision !== null}
          value={draft.fields.id} onChange={event => setDraft(current => ({ ...current, fields: { ...current.fields, id: event.target.value } }))} /></label>}
        {group === 'courses' && <label className="block space-y-1 text-sm font-medium">
          <span>Public trainer profile</span>
          <select className={input} value={draft.fields.instructorProfile === null ? '__none__' : draft.fields.instructorProfile || ''} onChange={event => {
            const value = event.target.value === '__none__' ? null : event.target.value;
            setDraft(current => ({ ...current, fields: { ...current.fields, instructorProfile: value } }));
          }}>
            <option value="">Use course-specific instructor details</option>
            <option value="__none__">No public trainer</option>
            {list.profiles?.map(({ record, published }) => <option key={record.id} value={record.id}>{record.name}{published ? '' : ' (Draft)'}</option>)}
          </select>
        </label>}
        {Object.entries(list.template).filter(([name]) => !['id', 'page', 'instructorProfile'].includes(name) && !(group === 'courses' && (draft.fields.instructorProfile || draft.fields.instructorProfile === null) && name.startsWith('instructor'))).map(([name, example]) =>
          <Field key={name} name={name} example={example} draft={draft.fields}
            change={(key, value) => setDraft(current => ({ ...current, fields: { ...current.fields, [key]: value } }))} />)}
        {!list.fixed && <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={draft.published}
          onChange={event => setDraft(current => ({ ...current, published: event.target.checked }))} /> Published</label>}
        <Alert {...status} />
        <button type="submit" className={primary} disabled={status.busy}>{status.busy ? 'Saving…' : 'Save changes'}</button>
      </form> : <div className="academy-admin-empty">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M6 4h8l4 4v12H6z M14 4v5h4 M9 13h6 M9 16h6" /></svg>
        <h2 className="font-heading font-bold">No item selected</h2>
        <p className="text-sm text-muted-foreground">Select an item from the list to view and edit its details.</p>
      </div>}
    </section>
  </div>;
}

function FeeEditor({ item, onSave }) {
  const [status, setStatus] = useState({});
  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setStatus({ busy: true });
    try {
      const { academics } = await api('/admin/enrollments/' + item._id + '/academics', {
        method: 'PATCH', data: {
          feeDue: fields.get('feeDue') === '' ? null : Number(fields.get('feeDue')), feePaid: Number(fields.get('feePaid')),
        },
      });
      onSave(academics);
      setStatus({ message: 'Fees updated.' });
    } catch (error) { setStatus({ error: error.message }); }
  }

  return <form className="admin-enrollment-fee-form" onSubmit={submit}>
      <div className="admin-enrollment-controls">
      {[
        ['feeDue', 'Course fee (PKR)', item.feeDue ?? '', 10000000, false],
        ['feePaid', 'Amount paid (PKR)', item.feePaid ?? 0, 10000000, true],
      ].map(([name, title, value, max, required]) => <label key={name} className="block space-y-1 text-sm font-medium">
        <span>{title}</span><input type="number" min="0" max={max} step="any"
          className={input} name={name} required={required} defaultValue={value} />
      </label>)}
      </div>
      <button type="submit" className={primary} disabled={status.busy}>{status.busy ? 'Saving…' : 'Save fees'}</button>
      <Alert {...status} />
    </form>;
}

const enrollmentDate = new Intl.DateTimeFormat('en-PK', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Karachi' });
const enrollmentFee = new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR' });

function EnrollmentInbox({ snapshot, batches, courseModes, status, page, setPage, onStatus, onBatch, onMode, onSave }) {
  const [selected, setSelected] = useState('');
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('overview');
  const records = snapshot?.items || [];
  const needle = query.trim().toLowerCase();
  const shown = records.filter(item => [item.student_name, item.courseTitle || item.course, item.email]
    .some(value => String(value ?? '').toLowerCase().includes(needle)));
  const item = shown.find(record => record._id === selected) || shown[0];
  const enrolled = item?.createdAt ? new Date(item.createdAt) : null;
  const details = item ? [
    ['Phone', item.phone], ['Email', item.email],
    ['Student age', item.student_age], ['Parent name', item.parent_name],
    ['City', item.city], ['Preferred time', item.timing],
  ].filter(([, value]) => value && String(value).trim().toLowerCase() !== 'n/a') : [];
  return <>
    <Alert {...status} />
    <div className="academy-editor-layout admin-enrollment-layout">
      <section className={panel + ' academy-admin-records admin-enrollment-list'}>
        <h2 className="font-heading font-bold">Records {snapshot && <span className="academy-admin-count">{shown.length}</span>}</h2>
        {snapshot && <label className="mt-3 block text-sm font-medium">Search this page
          <input className={input + ' mt-1'} type="search" placeholder="Student, email or course" value={query} onChange={event => setQuery(event.target.value)} />
        </label>}
        {!snapshot && !status.error && <p role="status" className="text-sm mt-3">Loading enrolments…</p>}
        {snapshot && !shown.length && <p className="text-sm text-muted-foreground mt-3">{records.length ? 'No matching enrolments.' : 'No enrolments on this page.'}</p>}
        <ul className="academy-admin-record-list admin-enrollment-rows">
          {shown.map(row => <li key={row._id}><button type="button" aria-pressed={item?._id === row._id}
            onClick={() => { setSelected(row._id); setTab('overview'); }}>
            <span><strong>{row.student_name || 'Student'}</strong><small>{row.courseTitle || row.course} · {formatLabel(row.mode)}</small></span>
            <span className="academy-admin-status" data-status={row.status || 'new'}>{human(row.status || 'new')}</span>
          </button></li>)}
        </ul>
        {snapshot && <div className="admin-enrollment-pagination">
          <button className={secondary} type="button" disabled={page === 1 || snapshot.page !== page} onClick={() => { setQuery(''); setPage(page - 1); }}>Previous</button>
          <span className="text-sm">Page {snapshot.page}</span>
          <button className={secondary} type="button" disabled={!snapshot.hasNext || snapshot.page !== page} onClick={() => { setQuery(''); setPage(page + 1); }}>Next</button>
        </div>}
      </section>
      {item && <article className={panel + ' admin-enrollment-detail'} aria-label="Enrolment details">
        <header className="admin-enrollment-header">
          <div className="admin-enrollment-identity">
            <span aria-hidden="true">{Array.from((item.student_name || 'Student').trim())[0]?.toUpperCase()}</span>
            <div><h2 className="font-heading text-xl font-bold">{item.student_name || 'Student'}</h2><p>{item.courseTitle || item.course}</p></div>
          </div>
          <span className="academy-admin-status" data-status={item.status || 'new'}>{human(item.status || 'new')}</span>
        </header>
        <div className="admin-enrollment-summary">
          <div><span>Progress</span><strong>{item.progress ?? 0}%</strong></div>
          <div><span>Fees outstanding</span><strong>{item.feeDue == null ? 'Fee not set' : enrollmentFee.format(Math.max(0, item.feeDue - (item.feePaid ?? 0)))}</strong></div>
          <div><span>Result</span><strong>{item.result ? item.result.score + ' / ' + item.result.total : 'Not published'}</strong></div>
        </div>
        <div className="admin-enrollment-tabs" role="group" aria-label="Enrolment sections">
          {Object.entries({ overview: 'Overview', fees: 'Fees', learning: 'Learning record' }).map(([key, label]) =>
            <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>)}
        </div>
        <div hidden={tab !== 'overview'} className="admin-enrollment-tab-content">
          <div className="admin-enrollment-overview-grid">
            <section className="admin-enrollment-overview-card" aria-labelledby="admin-student-details-heading">
              <h3 id="admin-student-details-heading" className="font-heading font-bold">Student details</h3>
              <dl className="admin-enrollment-fields">
                {details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                {enrolled && Number.isFinite(enrolled.getTime()) && <div><dt>Enrolled</dt><dd><time dateTime={item.createdAt}>{enrollmentDate.format(enrolled)}</time></dd></div>}
                {item.message && <div className="admin-enrollment-message"><dt>Message</dt><dd>{item.message}</dd></div>}
              </dl>
            </section>
            <section className="admin-enrollment-overview-card admin-enrollment-settings" aria-labelledby="admin-enrollment-settings-heading">
              <h3 id="admin-enrollment-settings-heading" className="font-heading font-bold">Enrolment settings</h3>
              <div className="admin-enrollment-controls">
                <label>Status<select className={input} value={item.status || 'new'} disabled={status.busy === item._id}
                  onChange={event => onStatus(item, event.target.value)}>
                  {snapshot.statuses.map(value => <option key={value} value={value}>{human(value)}</option>)}
                </select></label>
                <label>Class format<select className={input} value={item.mode || 'Onsite'} disabled={status.busy === item._id}
                  onChange={event => onMode(item, event.target.value)}>
                  {[...new Set([item.mode || 'Onsite', ...courseFormats(courseModes?.get(item.course))])].map(mode =>
                    <option key={mode} value={mode}>{formatLabel(mode)}</option>)}
                </select></label>
                {batches && <label>Course batch<select className={input} value={item.batchId || ''} disabled={status.busy === item._id}
                  onChange={event => onBatch(item, event.target.value)}>
                  <option value="">Unassigned</option>
                  {batches.filter(batch => batch.course === item.course && (batch.mode || 'Onsite') === (item.mode || 'Onsite'))
                    .map(batch => <option key={batch._id} value={batch._id}>{batch.name} ({batch.status})</option>)}
                </select></label>}
              </div>
            </section>
          </div>
        </div>
        <div hidden={tab !== 'fees'} className="admin-enrollment-tab-content">
          <h3 className="font-heading font-bold">Course fees</h3>
          <FeeEditor key={'fee-' + item._id} item={item} onSave={updates => onSave(item._id, updates)} />
        </div>
        <div hidden={tab !== 'learning'} className="admin-enrollment-tab-content">
          <LearningEditor key={'learning-' + item._id} item={item} realm="admin" expanded onSave={updates => onSave(item._id, updates)} />
        </div>
      </article>}
    </div>
  </>;
}

function Inbox({ kind }) {
  const [snapshot, setSnapshot] = useState(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState({});
  const [batches, setBatches] = useState(null);
  const [courseModes, setCourseModes] = useState(null);
  useEffect(() => {
    if (kind !== 'enrollment') return;
    let current = true;
    api('/admin/batches').then(data => {
      if (!current) return;
      setBatches(data.batches);
      setCourseModes(new Map(data.courses.map(course => [course.id, course.mode])));
    })
      .catch(error => { if (current) setStatus({ error: error.message }); });
    return () => { current = false; };
  }, [kind]);
  useEffect(() => {
    let current = true;
    api('/admin/inbox/' + kind + '?page=' + page).then(data => {
      if (current) setSnapshot(data);
    }).catch(error => { if (current) setStatus({ error: error.message }); });
    return () => { current = false; };
  }, [kind, page]);
  async function change(item, value) {
    setStatus({ busy: item._id });
    try {
      await api('/admin/inbox/' + kind + '/' + item._id, { method: 'PATCH', data: { status: value } });
      setSnapshot(current => ({ ...current, items: current.items.map(row => row._id === item._id ? { ...row, status: value } : row) }));
      setStatus({ message: 'Status updated.' });
    } catch (error) {
      setStatus({ error: error.message });
    }
  }
  async function changeBatch(item, value) {
    setStatus({ busy: item._id });
    try {
      const { batchId } = await api('/admin/enrollments/' + item._id + '/batch', { method: 'PATCH', data: { batchId: value || null } });
      setSnapshot(current => ({ ...current, items: current.items.map(row => row._id === item._id ? { ...row, batchId } : row) }));
      setStatus({ message: 'Batch assignment updated.' });
    } catch (error) { setStatus({ error: error.message }); }
  }
  async function changeMode(item, mode) {
    setStatus({ busy: item._id });
    try {
      const updates = await api('/admin/enrollments/' + item._id + '/mode', { method: 'PATCH', data: { mode } });
      setSnapshot(current => ({ ...current, items: current.items.map(row => row._id === item._id ? { ...row, ...updates } : row) }));
      setStatus({ message: updates.batchId ? 'Class format updated and moved to the current ' + formatLabel(mode).toLowerCase() + ' batch.'
        : 'Class format updated. No current ' + formatLabel(mode).toLowerCase() + ' batch, so the student is unassigned.' });
    } catch (error) { setStatus({ error: error.message }); }
  }
  if (kind === 'enrollment') return <EnrollmentInbox snapshot={snapshot} batches={batches} courseModes={courseModes} status={status} page={page} setPage={setPage}
    onStatus={change} onBatch={changeBatch} onMode={changeMode} onSave={(id, updates) => {
      setSnapshot(current => ({ ...current, items: current.items.map(row => row._id === id ? { ...row, ...updates } : row) }));
    }} />;
  return <section className={panel}>
    <h2 className="font-heading text-lg font-bold">{inboxes[kind]}</h2>
    <Alert {...status} />
    {!snapshot && !status.error && <p className="mt-3 text-sm">Loading…</p>}
    {snapshot?.items.length === 0 && <p className="mt-3 text-sm text-muted-foreground">No records on this page.</p>}
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      {snapshot?.items.map(item => <article key={item._id} className="rounded-2xl border border-border p-4">
        <dl className="grid gap-2 text-sm">{Object.entries(item).filter(([key]) => !['_id', 'status', 'updatedAt', 'ownerId', 'studentId', 'batchId', 'enrollmentKey', 'progress', 'feeDue', 'feePaid', 'result', 'learningWork', 'learningRevision'].includes(key)).map(([key, value]) =>
          <div key={key} className="min-w-0"><dt className="text-xs font-medium text-muted-foreground">{human(key.replaceAll('-', ' '))}</dt>
            <dd className="break-words">{key === 'createdAt' ? new Date(value).toLocaleString() : String(value)}</dd></div>)}</dl>
        {snapshot.statuses.length > 0 && <label className="mt-3 block text-sm font-medium">Status
          <select aria-label="Status" className={input + ' mt-1'} value={item.status || 'new'} disabled={status.busy === item._id}
            onChange={event => change(item, event.target.value)}>{snapshot.statuses.map(value => <option key={value} value={value}>{human(value)}</option>)}</select>
        </label>}
      </article>)}
    </div>
    {snapshot && <div className="mt-4 flex items-center gap-3">
      <button className={secondary} type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</button>
      <p className="text-sm">Page {snapshot.page}</p>
      <button className={secondary} type="button" disabled={!snapshot.hasNext} onClick={() => setPage(page + 1)}>Next</button>
    </div>}
  </section>;
}

export default function Admin() {
  const navigate = useNavigate();
  const [access, setAccess] = useState({ loading: true });
  const [area, setArea] = useState('overview');
  useEffect(() => {
    let current = true;
    api('/auth/admin/me').then(({ user }) => {
      if (current) setAccess({ user });
    }).catch(error => { if (current) setAccess({ error: error.message }); });
    return () => { current = false; };
  }, []);
  const [overview, setOverview] = useState(null);
  const [overviewError, setOverviewError] = useState('');
  useEffect(() => {
    if (access.user?.role !== 'admin' || area !== 'overview') return;
    let current = true;
    api('/admin/overview').then(data => { if (current) setOverview(data); })
      .catch(error => { if (current) setOverviewError(error.message); });
    return () => { current = false; };
  }, [access.user, area]);

  if (!access.loading && !access.error && !access.user) return <Navigate to="/admin/login" replace />;
  if (access.loading || access.error) return <main className="mx-auto max-w-xl px-4 py-16"><div className={panel}>
    <h1 className="font-heading text-2xl font-bold">Academy admin</h1>
    {access.loading ? <p role="status">Checking access?</p> : <Alert error={access.error} />}
  </div></main>;

  async function logout() {
    try { await api('/auth/admin/logout', { method: 'POST' }); navigate('/admin/login', { replace: true }); }
    catch (error) { setOverviewError(error.message); }
  }

  function navButton(key, label) {
    return <button key={key} type="button" aria-pressed={area === key} onClick={() => setArea(key)}>{label}</button>;
  }

  return <main className="academy-admin">
      <div className="academy-admin-layout">
        <WorkspaceNavigation title="Academy admin" label="Admin sections">
            {navButton('overview', 'Dashboard')}
            {navigation.map(({ label, items }) => <div key={label} className="academy-admin-nav-group">
              <p>{label}</p>
              {Object.entries(items).map(([key, name]) => navButton(key, name))}
            </div>)}
        </WorkspaceNavigation>
        <div className="academy-admin-workspace">
          <header className="academy-admin-topbar">
            <h1 className="font-heading text-xl font-bold">{area === 'trainers' ? 'Trainers' : area === 'instructors' ? 'Public trainer profiles' : area === 'batches' ? 'Course batches' : groups[area] || inboxes[area] || 'Dashboard'}</h1>
            <div className="academy-admin-account">
              <p className="text-sm text-muted-foreground">{access.user.email}</p>
              <SiteLink className={secondary} href="/">View website</SiteLink>
              <button type="button" className={secondary} onClick={logout}>Sign out</button>
            </div>
          </header>
          <Alert error={overviewError} />
          {area === 'overview' ? <section className="academy-admin-overview" aria-label="Academy dashboard">
          <div className="academy-admin-dashboard-heading">
            <h2>Academy overview</h2>
            <button type="button" onClick={() => setArea('courses')}>Manage courses <span aria-hidden="true">↗</span></button>
          </div>
          {!overview && !overviewError && <p className="mt-3 text-sm">Loading…</p>}
          <div className="academy-admin-metrics">{overview && Object.entries({ courses: overview.publishedCourses, ...overview.totals }).map(([key, count]) =>
            <button type="button" key={key} onClick={() => setArea(key)} className="academy-admin-metric">
              <span>{key === 'courses' ? 'Published courses' : inboxes[key]}</span><strong>{count?.toLocaleString() ?? '—'}</strong><span aria-hidden="true">↗</span>
            </button>)}</div>
          <div className="academy-admin-dashboard-panels">
          <section className={panel + ' academy-admin-activity-panel'}>
            <h2 className="font-heading text-base font-bold">Latest requests</h2>
            {overview && (overview.recent?.length ? <ul className="academy-admin-activity">
              {overview.recent.map(item => <li key={item.kind + item.id}>
                <button type="button" onClick={() => setArea(item.kind)}>
                  <span><strong>{item.name || activityLabels[item.kind]}</strong><span className="academy-admin-activity-meta">
                    {item.name && <span>{activityLabels[item.kind]}</span>}
                    <time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString('en-PK', { timeZone: 'Asia/Karachi', dateStyle: 'medium', timeStyle: 'short' })}</time>
                  </span></span>
                  <span className="academy-admin-status" data-status={item.status}>{human(item.status)}</span>
                </button>
              </li>)}
            </ul> : <p className="mt-3 text-sm text-muted-foreground">No recent requests yet.</p>)}
          </section>
          <div className="academy-admin-dashboard-aside">
          <section className={panel + ' academy-admin-queue'}>
            <h2 className="font-heading text-base font-bold">Needs review</h2>
            {overview?.pending && Object.entries(overview.pending).map(([key, count]) => <button key={key} type="button" onClick={() => setArea(key)}>
              <span>{inboxes[key]}</span><strong data-pending={count > 0}>{count}</strong>
            </button>)}
          </section>
          <div className={panel + ' academy-admin-shortcuts'}>
            <h2 className="font-heading text-base font-bold">Quick actions</h2>
            {['courses', 'articles', 'settings'].map(key => <button key={key} type="button" className={secondary} onClick={() => setArea(key)}>{groups[key]} <span aria-hidden="true">↗</span></button>)}
          </div>
          </div>
          </div>
          </section> : area === 'trainers' ? <TrainerManagement /> : area === 'batches' ? <BatchManagement /> : area === 'instructors' || Object.hasOwn(groups, area) ? <ContentEditor key={area} group={area} /> : <Inbox key={area} kind={area} />}
        </div>
      </div>
  </main>;
}
