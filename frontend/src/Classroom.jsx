import { useEffect, useState } from 'react';
import { api } from './api';
import { formatLabel } from './class-format';

const types = {
  announcement: 'Announcement', lesson: 'Lesson material',
  assignment: 'Assignment', project: 'Project', quiz: 'Quiz',
};
const gradedTypes = new Set(['assignment', 'project', 'quiz']);
const statuses = ['present', 'absent', 'late', 'excused'];
const initialItem = { type: 'lesson', title: '', body: '', url: '', date: '', published: false, maxPoints: 100 };
const portalDate = () => new Date(Date.now() + 5 * 3600_000).toISOString().slice(0, 10);

function useClassroom(endpoint) {
  const [state, setState] = useState({});
  useEffect(() => {
    let active = true;
    if (!endpoint) return;
    api(endpoint).then(data => { if (active) setState({ endpoint, data }); })
      .catch(error => { if (active) setState({ endpoint, error: error.message }); });
    return () => { active = false; };
  }, [endpoint]);
  function update(bucket, record) {
    setState(current => {
      if (current.endpoint !== endpoint || !current.data) return current;
      const entries = current.data[bucket];
      return { ...current, data: { ...current.data, [bucket]: entries.some(item => item._id === record._id)
        ? entries.map(item => item._id === record._id ? record : item) : [record, ...entries] } };
    });
  }
  return { ...(state.endpoint === endpoint ? state : {}), update };
}

function Notice({ feedback }) {
  return feedback.error ? <p role="alert" className="classroom-error">{feedback.error}</p>
    : feedback.message ? <p role="status" className="text-sm">{feedback.message}</p> : null;
}

function ItemEditor({ endpoint, item, onSave, onCancel }) {
  const [draft, setDraft] = useState(item || initialItem);
  const [feedback, setFeedback] = useState({});
  const set = (key, value) => setDraft(current => ({ ...current, [key]: value }));
  async function submit(event) {
    event.preventDefault();
    setFeedback({ busy: true });
    try {
      const { item: saved } = await api(endpoint + '/items' + (item ? '/' + item._id : ''), {
        method: item ? 'PATCH' : 'POST', data: { ...draft, maxPoints: Number(draft.maxPoints) },
      });
      onSave(saved);
    } catch (error) { setFeedback({ error: error.message }); }
  }
  return <form className="learning-editor-form classroom-form" onSubmit={submit}>
    <h3 className="font-heading font-bold">{item ? 'Edit classroom item' : 'Add classroom item'}</h3>
    <div className="learning-editor-fields">
      <label>Type<select disabled={Boolean(item)} value={draft.type} onChange={event => set('type', event.target.value)}>
        {Object.entries(types).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select></label>
      <label>{gradedTypes.has(draft.type) ? 'Due date' : 'Scheduled date'}<input type="date" value={draft.date} onChange={event => set('date', event.target.value)} /></label>
    </div>
    <label>Title<input value={draft.title} required maxLength={140} onChange={event => set('title', event.target.value)} /></label>
    <label>Instructions or description<textarea rows="4" value={draft.body} maxLength={5000} onChange={event => set('body', event.target.value)} /></label>
    <label>Resource link<input type="url" value={draft.url} placeholder="https://" onChange={event => set('url', event.target.value)} /></label>
    {gradedTypes.has(draft.type) && <label>Total marks<input type="number" min="1" max="1000" value={draft.maxPoints} required disabled={Boolean(item)}
      onChange={event => set('maxPoints', event.target.value)} /></label>}
    <label className="classroom-checkbox"><input type="checkbox" checked={draft.published} onChange={event => set('published', event.target.checked)} /> Visible to enrolled students</label>
    <div className="classroom-actions">
      <button type="submit" className="learning-save" disabled={feedback.busy}>Save item</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </div>
    <Notice feedback={feedback} />
  </form>;
}

function GradeForm({ endpoint, submission, onSave }) {
  const [feedback, setFeedback] = useState({});
  async function save(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setFeedback({ busy: true });
    try {
      const result = await api(endpoint + '/submissions/' + encodeURIComponent(submission._id) + '/grade', {
        method: 'PATCH', data: { score: Number(fields.get('score')), feedback: fields.get('feedback') },
      });
      onSave(result.submission);
      setFeedback({ message: 'Grade saved.' });
    } catch (error) { setFeedback({ error: error.message }); }
  }
  return <form className="learning-editor-form" onSubmit={save}>
    <label>Marks out of {submission.maxPoints}<input name="score" type="number" min="0" max={submission.maxPoints} step="any" defaultValue={submission.grade?.score} required /></label>
    <label>Feedback<textarea name="feedback" rows="2" maxLength={3000} defaultValue={submission.grade?.feedback} /></label>
    <button className="learning-save" type="submit" disabled={feedback.busy}>Save grade</button>
    <Notice feedback={feedback} />
  </form>;
}

function Attendance({ endpoint, data, update, readOnly }) {
  const [date, setDate] = useState(portalDate);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [format, setFormat] = useState('');
  async function mark(enrollmentId, status) {
    setBusy(enrollmentId);
    setError('');
    try {
      const { record } = await api(endpoint + '/attendance/' + date + '/' + enrollmentId, { method: 'PUT', data: { status } });
      update('attendance', record);
    } catch (error) { setError(error.message); }
    finally { setBusy(''); }
  }
  const roster = data.roster.filter(student => !format || (student.mode || 'Onsite') === format);
  const counts = data.attendance.filter(item => item.date === date && roster.some(student => student._id === item.enrollmentId));
  return <div>
    <div className="trainer-roster-filters">
      <label className="trainer-page-filter">Class date <input type="date" value={date} onChange={event => { if (event.target.value) setDate(event.target.value); }} /></label>
      <label className="trainer-page-filter">Class format <select value={format} onChange={event => setFormat(event.target.value)}>
        <option value="">All students</option><option value="Online">Online</option><option value="Onsite">In person</option>
      </select></label>
    </div>
    <p className="text-sm text-muted-foreground mt-2">{counts.length} of {roster.length} marked</p>
    {error && <p role="alert" className="classroom-error">{error}</p>}
    <ul className="classroom-attendance-list">{roster.map(student => {
      const record = counts.find(item => item.enrollmentId === student._id);
      return <li key={student._id}><strong>{student.student_name} <span className="portal-meta">{formatLabel(student.mode)}</span></strong>
        {readOnly ? <span>{record?.status || 'Not marked'}</span> : <select aria-label={'Attendance for ' + student.student_name} value={record?.status || ''}
          disabled={Boolean(busy)} onChange={event => { if (event.target.value) mark(student._id, event.target.value); }}>
          <option value="" disabled>Not marked</option>
          {statuses.map(status => <option key={status} value={status}>{status}</option>)}
        </select>}
      </li>;
    })}</ul>
    {!roster.length && <p className="text-sm text-muted-foreground">{data.roster.length ? 'No students in this class format.' : 'No students enrolled yet.'}</p>}
  </div>;
}

export function TeachingClassroom({ course, previewId }) {
  const [tab, setTab] = useState('materials');
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const endpoint = (previewId ? '/admin/trainers/' + encodeURIComponent(previewId) : '/trainer') + '/classrooms/' + encodeURIComponent(course.id);
  const { data, error, update } = useClassroom(endpoint);
  if (!data) return <section className="trainer-workspace-panel">{error ? <p role="alert">{error}</p> : <p role="status">Loading classroom…</p>}</section>;
  const titles = new Map(data.items.map(item => [item._id, item.title]));
  const names = new Map(data.roster.map(student => [student._id, student.student_name]));
  const tabs = { materials: 'Classwork', submissions: 'Submissions', attendance: 'Attendance', calendar: 'Calendar' };
  return <section className="trainer-workspace-panel classroom-workspace">
    <div className="portal-section-heading"><h2>{course.title}</h2>
      {!previewId && tab === 'materials' && <button type="button" className="trainer-workspace-action" onClick={() => setEditing('new')}>+ Add classroom item</button>}
    </div>
    <div className="classroom-tabs" role="group" aria-label="Classroom tools">
      {Object.entries(tabs).map(([key, label]) => <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>)}
    </div>
    {message && <p role="status" className="text-sm">{message}</p>}
    {tab === 'materials' && <>
      {editing && <ItemEditor key={editing === 'new' ? editing : editing._id} endpoint={endpoint} item={editing === 'new' ? null : editing} onCancel={() => setEditing(null)}
        onSave={item => { update('items', item); setEditing(null); setMessage(item.published ? 'Published to the classroom.' : 'Draft saved.'); }} />}
      {!data.items.length && <p className="text-sm text-muted-foreground">No announcements, materials or assignments yet.</p>}
      <div className="classroom-item-grid">{data.items.map(item => <article className="classroom-item" key={item._id}>
        <div className="portal-card-head"><div><p className="portal-meta">{types[item.type]}{item.date && ' · ' + item.date}</p><h3>{item.title}</h3></div>
          <span className="portal-badge">{item.published ? 'Published' : 'Draft'}</span></div>
        {item.body && <p className="classroom-copy">{item.body}</p>}
        {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer">Open resource ↗</a>}
        {!previewId && <button type="button" className="trainer-workspace-action" onClick={() => setEditing(item)}>Edit</button>}
      </article>)}</div>
    </>}
    {tab === 'submissions' && <>
      {!data.submissions.length && <p className="text-sm text-muted-foreground">No submissions received yet.</p>}
      <div className="classroom-item-grid">{data.submissions.map(submission => <article className="classroom-item" key={submission._id}>
        <div className="portal-card-head"><div><p className="portal-meta">{titles.get(submission.itemId) || 'Classwork'}</p><h3>{names.get(submission.enrollmentId) || 'Student'}</h3></div>
          <span className="portal-badge">{submission.grade ? 'Graded' : submission.late ? 'Late' : 'Submitted'}</span></div>
        {submission.body && <p className="classroom-copy">{submission.body}</p>}
        {submission.url && <a href={submission.url} target="_blank" rel="noopener noreferrer">Open submitted work ↗</a>}
        {previewId ? submission.grade && <p>{submission.grade.score} / {submission.maxPoints} · {submission.grade.feedback}</p>
          : <GradeForm endpoint={endpoint} submission={submission} onSave={record => update('submissions', record)} />}
      </article>)}</div>
    </>}
    {tab === 'attendance' && <Attendance endpoint={endpoint} data={data} update={update} readOnly={Boolean(previewId)} />}
    {tab === 'calendar' && <ClassroomCalendar items={data.items} />}
  </section>;
}

function ClassroomCalendar({ items }) {
  const dated = items.filter(item => item.date).sort((a, b) => a.date.localeCompare(b.date));
  return dated.length ? <ul className="classroom-attendance-list">{dated.map(item => <li key={item._id}>
    <div><strong>{item.title}</strong><p className="portal-meta">{types[item.type]}{!item.published && ' · Draft'}</p></div>
    <time dateTime={item.date}>{item.date}</time>
  </li>)}</ul> : <p className="text-sm text-muted-foreground">No scheduled items or due dates yet.</p>;
}

function SubmitWork({ endpoint, item, submission, onSave }) {
  const [feedback, setFeedback] = useState({});
  async function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setFeedback({ busy: true });
    try {
      const { submission: saved } = await api(endpoint + '/submissions/' + item._id, { method: 'PUT', data: fields });
      onSave(saved);
      setFeedback({ message: saved.late ? 'Submitted after the due date.' : 'Work submitted.' });
    } catch (error) { setFeedback({ error: error.message }); }
  }
  if (submission?.grade) return <div className="classroom-grade">
    <strong>{submission.grade.score} / {submission.maxPoints}</strong>
    {submission.grade.feedback && <p className="classroom-copy">{submission.grade.feedback}</p>}
  </div>;
  return <details className="learning-editor">
    <summary>{submission ? 'Edit submission' : 'Submit your work'}</summary>
    <form className="learning-editor-form" onSubmit={submit}>
      <label>Response<textarea name="body" rows="3" maxLength={6000} defaultValue={submission?.body} /></label>
      <label>Link to your work<input type="url" name="url" placeholder="https://" maxLength={1000} defaultValue={submission?.url} /></label>
      <button type="submit" className="learning-save" disabled={feedback.busy}>Submit work</button>
      <Notice feedback={feedback} />
    </form>
  </details>;
}

export function StudentClassroom({ enrollmentId, onSubmission, initialTab = 'material' }) {
  const [tab, setTab] = useState(initialTab);
  const endpoint = '/portal/classrooms/' + enrollmentId;
  const { data, error, update } = useClassroom(endpoint);
  if (!data) return error ? <p role="alert" className="classroom-error">{error}</p> : <p role="status">Loading classroom…</p>;
  const tabs = { material: 'Classwork', attendance: 'Attendance', calendar: 'Calendar' };
  return <section className="student-classroom">
    <div className="classroom-tabs" role="group" aria-label="My classroom">
      {Object.entries(tabs).map(([key, label]) => <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>)}
    </div>
    {tab === 'material' && <>
      {!data.items.length && <p className="portal-meta">No published classwork yet.</p>}
      {data.items.map(item => {
        const submission = data.submissions.find(row => row.itemId === item._id);
        return <article className="classroom-item" key={item._id}>
          <div className="portal-card-head"><div><p className="portal-meta">{types[item.type]}{item.date && ' · ' + item.date}</p><h3>{item.title}</h3></div>
            {gradedTypes.has(item.type) && <span className="portal-badge">{submission?.grade ? 'Graded' : submission?.late ? 'Submitted late' : submission ? 'Submitted' : 'To do'}</span>}
          </div>
          {item.body && <p className="classroom-copy">{item.body}</p>}
          {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer">Open resource ↗</a>}
          {gradedTypes.has(item.type) && <SubmitWork endpoint={endpoint} item={item} submission={submission} onSave={saved => { update('submissions', saved); onSubmission?.(); }} />}
        </article>;
      })}
    </>}
    {tab === 'attendance' && (data.attendance.length ? <ul className="classroom-attendance-list">
      {data.attendance.map(record => <li key={record._id}><time dateTime={record.date}>{record.date}</time><strong>{record.status}</strong></li>)}
    </ul> : <p className="portal-meta">No attendance recorded yet.</p>)}
    {tab === 'calendar' && <ClassroomCalendar items={data.items} />}
  </section>;
}
