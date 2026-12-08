import { useEffect, useState } from 'react';
import { api } from './api';
import { courseFormats, formatLabel } from './class-format';

// Schedule plus the online class link or campus room. Shared by the admin and trainer batch screens.
export function BatchDetailsFields({ mode, batch }) {
  return <>
    <label>Class schedule<input name="schedule" maxLength={160} placeholder="e.g. Tue & Thu, 5:00 – 6:00 PM" defaultValue={batch?.schedule} /></label>
    {mode === 'Online'
      ? <label>Online class link<input name="meetingLink" type="url" maxLength={1000} placeholder="https://meet.google.com/…" defaultValue={batch?.meetingLink} /></label>
      : <label>Campus room<input name="location" maxLength={200} placeholder="e.g. Lab 2, 3rd Floor" defaultValue={batch?.location} /></label>}
  </>;
}

export function BatchSummary({ batch }) {
  return <p className="portal-meta">
    <span className="portal-badge">{formatLabel(batch.mode)}</span>
    {batch.schedule && <> {batch.schedule}</>}
    {batch.mode === 'Online'
      ? batch.meetingLink ? <> · <a href={batch.meetingLink} target="_blank" rel="noopener noreferrer">Class link ↗</a></> : <> · No class link yet</>
      : batch.location ? <> · {batch.location}</> : null}
  </p>;
}

export default function BatchManagement() {
  const [data, setData] = useState(null);
  const [feedback, setFeedback] = useState({});
  const [course, setCourse] = useState('');
  const [mode, setMode] = useState('');
  const [editing, setEditing] = useState('');
  const [formatFilter, setFormatFilter] = useState('');
  useEffect(() => {
    let active = true;
    api('/admin/batches').then(result => { if (active) setData(result); })
      .catch(error => { if (active) setFeedback({ error: error.message }); });
    return () => { active = false; };
  }, []);
  const selectedCourse = data?.courses.find(item => item.id === course);
  const formats = selectedCourse ? courseFormats(selectedCourse.mode) : [];
  const chosenMode = formats.includes(mode) ? mode : formats[0] || '';
  function replace(batch) {
    setData(current => ({ ...current, batches: current.batches.map(row => row._id === batch._id ? batch : row) }));
  }
  async function create(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setFeedback({ busy: true });
    try {
      const { batch } = await api('/admin/batches', { method: 'POST', data: fields });
      setData(current => ({ ...current, batches: [batch, ...current.batches] }));
      form.reset();
      setCourse('');
      setFeedback({ message: formatLabel(batch.mode) + ' batch created.' });
    } catch (error) { setFeedback({ error: error.message }); }
  }
  async function update(batch) {
    setFeedback({ busy: true });
    try {
      const status = batch.status === 'current' ? 'completed' : 'current';
      const result = await api('/admin/batches/' + batch._id, { method: 'PATCH', data: { status } });
      replace(result.batch);
      setFeedback({ message: 'Batch status updated.' });
    } catch (error) { setFeedback({ error: error.message }); }
  }
  async function saveDetails(event, batch) {
    event.preventDefault();
    setFeedback({ busy: true });
    try {
      const result = await api('/admin/batches/' + batch._id, { method: 'PATCH', data: Object.fromEntries(new FormData(event.currentTarget)) });
      replace(result.batch);
      setEditing('');
      setFeedback({ message: 'Class details saved.' });
    } catch (error) { setFeedback({ error: error.message }); }
  }
  const shown = data?.batches.filter(batch => !formatFilter || (batch.mode || 'Onsite') === formatFilter) || [];
  return <div className="trainer-management">
    {feedback.error && <p role="alert">{feedback.error}</p>}
    {feedback.message && <p role="status">{feedback.message}</p>}
    {!data && !feedback.error && <p role="status">Loading batches…</p>}
    {data && <div className="trainer-management-grid">
      <section className="trainer-management-panel">
        <h2>Create a batch</h2>
        <p className="text-sm text-muted-foreground">Online and in-person classes run as separate batches. New enrolments join the current batch for their course and class format.</p>
        <form className="learning-editor-form" onSubmit={create}>
          <label>Batch name<input name="name" required maxLength={120} /></label>
          <label>Course<select name="course" required value={course} onChange={event => setCourse(event.target.value)}><option value="">Select a course</option>
            {data.courses.map(item => <option key={item.id} value={item.id}>{item.title} ({formatLabel(item.mode)})</option>)}
          </select></label>
          {selectedCourse && <>
            <label>Class format<select name="mode" value={chosenMode} onChange={event => setMode(event.target.value)}>
              {formats.map(value => <option key={value} value={value}>{formatLabel(value)}</option>)}
            </select></label>
            <BatchDetailsFields key={chosenMode} mode={chosenMode} />
          </>}
          <label>Status<select name="status"><option value="current">Current</option><option value="completed">Completed</option></select></label>
          <button type="submit" className="learning-save" disabled={feedback.busy}>Create batch</button>
        </form>
      </section>
      <section className="trainer-management-panel trainer-directory">
        <div className="trainer-directory-heading">
          <h2>Course batches</h2>
          <label className="trainer-page-filter">Class format<select value={formatFilter} onChange={event => setFormatFilter(event.target.value)}>
            <option value="">All</option><option value="Online">Online</option><option value="Onsite">In person</option>
          </select></label>
        </div>
        {!shown.length && <p className="text-sm text-muted-foreground">{data.batches.length ? 'No batches in this format.' : 'No batches created yet.'}</p>}
        <ul className="trainer-directory-list">{shown.map(batch => <li key={batch._id} className="trainer-directory-card">
          <div className="trainer-directory-card-head">
            <div className="trainer-directory-identity"><h3>{batch.name}</h3><p className="portal-meta">{data.courses.find(item => item.id === batch.course)?.title || batch.course}</p></div>
            <span className="portal-badge" data-completed={batch.status === 'completed'}>{batch.status === 'current' ? 'Current' : 'Completed'}</span>
          </div>
          <BatchSummary batch={batch} />
          <div className="trainer-directory-actions">
            <button type="button" aria-expanded={editing === batch._id} onClick={() => setEditing(current => current === batch._id ? '' : batch._id)} disabled={feedback.busy}>Edit class details</button>
            <button type="button" onClick={() => update(batch)} disabled={feedback.busy}>{batch.status === 'current' ? 'Close batch' : 'Make current'}</button>
          </div>
          {editing === batch._id && <form className="learning-editor-form trainer-directory-reset" onSubmit={event => saveDetails(event, batch)}>
            <BatchDetailsFields mode={batch.mode || 'Onsite'} batch={batch} />
            <button type="submit" className="learning-save" disabled={feedback.busy}>Save class details</button>
          </form>}
        </li>)}</ul>
      </section>
    </div>}
  </div>;
}
