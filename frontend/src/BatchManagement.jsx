import { useEffect, useState } from 'react';
import { api } from './api';

export default function BatchManagement() {
  const [data, setData] = useState(null);
  const [feedback, setFeedback] = useState({});
  useEffect(() => {
    let active = true;
    api('/admin/batches').then(result => { if (active) setData(result); })
      .catch(error => { if (active) setFeedback({ error: error.message }); });
    return () => { active = false; };
  }, []);
  async function create(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setFeedback({ busy: true });
    try {
      const { batch } = await api('/admin/batches', { method: 'POST', data: fields });
      setData(current => ({ ...current, batches: [batch, ...current.batches] }));
      form.reset();
      setFeedback({ message: 'Batch created.' });
    } catch (error) { setFeedback({ error: error.message }); }
  }
  async function update(batch) {
    setFeedback({ busy: true });
    try {
      const status = batch.status === 'current' ? 'completed' : 'current';
      const result = await api('/admin/batches/' + batch._id, { method: 'PATCH', data: { status } });
      setData(current => ({ ...current, batches: current.batches.map(row => row._id === batch._id ? result.batch : row) }));
      setFeedback({ message: 'Batch status updated.' });
    } catch (error) { setFeedback({ error: error.message }); }
  }
  return <div className="trainer-management">
    {feedback.error && <p role="alert">{feedback.error}</p>}
    {feedback.message && <p role="status">{feedback.message}</p>}
    {!data && !feedback.error && <p role="status">Loading batches…</p>}
    {data && <div className="trainer-management-grid">
      <section className="trainer-management-panel">
        <h2>Create a batch</h2>
        <p className="text-sm text-muted-foreground">New enrolments join the current batch for their course.</p>
        <form className="learning-editor-form" onSubmit={create}>
          <label>Batch name<input name="name" required maxLength={120} /></label>
          <label>Course<select name="course" required><option value="">Select a course</option>
            {data.courses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}
          </select></label>
          <label>Status<select name="status"><option value="current">Current</option><option value="completed">Completed</option></select></label>
          <button type="submit" className="learning-save" disabled={feedback.busy}>Create batch</button>
        </form>
      </section>
      <section className="trainer-management-panel trainer-directory">
        <h2>Course batches</h2>
        {!data.batches.length && <p className="text-sm text-muted-foreground">No batches created yet.</p>}
        <ul className="trainer-directory-list">{data.batches.map(batch => <li key={batch._id} className="trainer-directory-card">
          <div className="trainer-directory-card-head">
            <div className="trainer-directory-identity"><h3>{batch.name}</h3><p className="portal-meta">{data.courses.find(course => course.id === batch.course)?.title || batch.course}</p></div>
            <span className="portal-badge" data-completed={batch.status === 'completed'}>{batch.status === 'current' ? 'Current' : 'Completed'}</span>
          </div>
          <div className="trainer-directory-actions">
            <button type="button" onClick={() => update(batch)} disabled={feedback.busy}>{batch.status === 'current' ? 'Close batch' : 'Make current'}</button>
          </div>
        </li>)}</ul>
      </section>
    </div>}
  </div>;
}
