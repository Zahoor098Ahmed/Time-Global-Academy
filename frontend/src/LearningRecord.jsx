import { useState } from 'react';
import { api } from './api';

const types = { assignment: 'Assignment', task: 'Task', project: 'Project', test: 'Test' };
const statuses = ['assigned', 'in progress', 'completed'];
const optionalNumber = value => value === '' || value == null ? null : Number(value);

export function LearningWork({ entries }) {
  if (!entries?.length) return null;
  return <ul className="learning-work-list">{entries.map((entry, index) => <li key={index}>
    <strong>{entry.title}</strong>
    <span>{types[entry.type]} · {entry.status}{entry.total != null && ' · ' + entry.score + ' / ' + entry.total}</span>
  </li>)}</ul>;
}

export function LearningEditor({ item, realm, onSave, expanded = false }) {
  const [entries, setEntries] = useState(item.learningWork || []);
  const [revision, setRevision] = useState(item.learningRevision || 0);
  const [feedback, setFeedback] = useState({});
  function change(index, key, value) {
    setEntries(current => current.map((entry, i) => i === index ? { ...entry, [key]: value } : entry));
  }
  async function save(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const score = optionalNumber(data.get('score'));
    const total = optionalNumber(data.get('total'));
    setFeedback({ busy: true });
    try {
      const { learning } = await api('/' + realm + '/enrollments/' + item._id + '/learning', {
        method: 'PATCH',
        data: {
          revision,
          progress: Number(data.get('progress')),
          result: score == null && total == null ? null : { score, total, notes: data.get('notes') },
          learningWork: entries.map(entry => ({ ...entry, score: optionalNumber(entry.score), total: optionalNumber(entry.total) })),
        },
      });
      setRevision(learning.learningRevision);
      onSave(learning);
      setFeedback({ message: 'Learning record saved.' });
    } catch (error) {
      setFeedback({ error: error.message });
    }
  }
  const form = <form className="learning-editor-form" onSubmit={save}>
      <fieldset><legend>Course result</legend>
        <div className="learning-editor-fields">
          <label>Progress (%)<input type="number" name="progress" min="0" max="100" defaultValue={item.progress ?? 0} required /></label>
          <label>Marks scored<input name="score" type="number" min="0" max="10000" step="any" defaultValue={item.result?.score} /></label>
          <label>Total marks<input name="total" type="number" min="1" max="10000" step="any" defaultValue={item.result?.total} /></label>
        </div>
        <label>Result notes<textarea name="notes" rows="2" maxLength={2000} defaultValue={item.result?.notes} /></label>
      </fieldset>
      <fieldset><legend>Assignments, tasks, projects and tests</legend>
        {!entries.length && <p className="text-sm text-muted-foreground">No learning items yet.</p>}
        {entries.map((entry, index) => <div key={index} className="learning-editor-item">
          <label>Title<input required maxLength={120} value={entry.title} onChange={event => change(index, 'title', event.target.value)} /></label>
          <div className="learning-editor-fields">
            <label>Type<select value={entry.type} onChange={event => change(index, 'type', event.target.value)}>
              {Object.entries(types).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select></label>
            <label>Status<select value={entry.status} onChange={event => change(index, 'status', event.target.value)}>
              {statuses.map(status => <option key={status}>{status}</option>)}
            </select></label>
            <label>Marks scored<input type="number" min="0" max="10000" step="any" value={entry.score ?? ''} onChange={event => change(index, 'score', event.target.value)} /></label>
            <label>Total marks<input type="number" min="1" max="10000" step="any" value={entry.total ?? ''} onChange={event => change(index, 'total', event.target.value)} /></label>
          </div>
          <button type="button" onClick={() => setEntries(current => current.filter((_, i) => i !== index))}>Remove item</button>
        </div>)}
        <button type="button" disabled={entries.length >= 20} onClick={() => setEntries(current => [...current, { type: 'assignment', title: '', status: 'assigned' }])}>+ Add learning item</button>
      </fieldset>
      <div className="learning-editor-actions">
        <button type="submit" className="learning-save" disabled={feedback.busy}>{feedback.busy ? 'Saving…' : 'Save learning record'}</button>
        {feedback.message && <p role="status">{feedback.message}</p>}
        {feedback.error && <p role="alert">{feedback.error}</p>}
      </div>
    </form>;
  return expanded ? <div className="learning-editor learning-editor-inline">{form}</div> : <details className="learning-editor">
    <summary>Progress, coursework and tests</summary>
    {form}
  </details>;
}
