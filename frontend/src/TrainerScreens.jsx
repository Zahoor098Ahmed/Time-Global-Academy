import { useState } from 'react';
import { api } from './api';
import { BatchDetailsFields, BatchSummary } from './BatchManagement';
import { formatLabel } from './class-format';

const batchLabels = { current: 'Current', completed: 'Completed' };
const dateFormat = new Intl.DateTimeFormat('en-PK', { dateStyle: 'medium', timeZone: 'Asia/Karachi' });

function enrolmentDate(value) {
  const date = new Date(value);
  return value && Number.isFinite(date.getTime()) ? dateFormat.format(date) : '—';
}

export function TrainerBatchList({ batches, students, courseNames, onOpen, onSaveBatch }) {
  const [editing, setEditing] = useState('');
  const [feedback, setFeedback] = useState({});
  if (!batches.length) return <p className="text-sm text-muted-foreground">No current batches for this selection.</p>;
  async function save(event, batch) {
    event.preventDefault();
    setFeedback({ busy: true });
    try {
      const result = await api('/trainer/batches/' + batch._id, { method: 'PATCH', data: Object.fromEntries(new FormData(event.currentTarget)) });
      onSaveBatch(result.batch);
      setEditing('');
      setFeedback({ message: 'Class details saved. Students see them in their portal.' });
    } catch (error) { setFeedback({ error: error.message }); }
  }
  return <>
  {feedback.error && <p role="alert">{feedback.error}</p>}
  {feedback.message && <p role="status" className="text-sm">{feedback.message}</p>}
  <ul className="trainer-screen-batches">
    {batches.map(batch => {
      const roster = students.filter(student => student.batchId === batch._id);
      const completed = roster.filter(student => student.progress === 100).length;
      return <li key={batch._id}>
        <div><h3>{batch.name}</h3><p className="text-sm text-muted-foreground">{courseNames.get(batch.course) || batch.course}</p>
          <BatchSummary batch={batch} /></div>
        <div className="trainer-batch-count"><strong>{roster.length}</strong> enrolled <span>·</span> <strong>{completed}</strong> completed</div>
        <div className="trainer-classroom-actions">
          <button className="trainer-workspace-action" type="button" onClick={() => onOpen(batch._id)}>View students</button>
          {onSaveBatch && <button className="trainer-workspace-action" type="button" aria-expanded={editing === batch._id}
            onClick={() => setEditing(current => current === batch._id ? '' : batch._id)}>Class details</button>}
        </div>
        {editing === batch._id && <form className="learning-editor-form" onSubmit={event => save(event, batch)}>
          <BatchDetailsFields mode={batch.mode || 'Onsite'} batch={batch} />
          <button type="submit" className="learning-save" disabled={feedback.busy}>Save class details</button>
        </form>}
      </li>;
    })}
  </ul>
  </>;
}

export function TrainerRecordsTable({ students, courseNames, batchMap, kind = 'history', onOpen }) {
  const results = kind === 'results';
  if (!students.length) return <p className="text-sm text-muted-foreground">No matching enrolments.</p>;
  return <div className="trainer-table-wrap"><table className="trainer-records-table">
    <thead><tr><th scope="col">Student</th><th scope="col">Course</th><th scope="col">Format</th><th scope="col">Batch</th>
      <th scope="col">{results ? 'Result' : 'Enrolled'}</th><th scope="col">{results ? 'Progress' : 'Fee status'}</th><th scope="col">Record</th>
    </tr></thead>
    <tbody>{students.map(student => {
      const batch = batchMap.get(student.batchId);
      return <tr key={student._id}>
        <th scope="row">{student.student_name}</th>
        <td>{courseNames.get(student.course) || student.course}</td>
        <td>{formatLabel(student.mode)}</td>
        <td>{batch ? <>{batch.name}<span className="trainer-table-meta">{batchLabels[batch.status]}</span></> : 'Unassigned'}</td>
        <td>{results ? (student.result ? student.result.score + ' / ' + student.result.total : 'Not published') : enrolmentDate(student.createdAt)}</td>
        <td>{results ? (student.progress ?? 0) + '%' : <span className="portal-badge" data-completed={student.feeStatus === 'Paid'}>{student.feeStatus}</span>}</td>
        <td><button type="button" className="trainer-workspace-action" aria-label={'View record for ' + student.student_name} onClick={() => onOpen(student._id)}>View</button></td>
      </tr>;
    })}</tbody>
  </table></div>;
}

export function TrainerClassrooms({ courses, students, batches, onOpen }) {
  if (!courses.length) return <p className="trainer-workspace-panel text-sm text-muted-foreground">No courses have been assigned to this trainer yet.</p>;
  return <div className="trainer-classroom-grid">
    {courses.map(course => {
      const roster = students.filter(student => student.course === course.id);
      const current = batches.filter(item => item.course === course.id && item.status === 'current');
      return <article className="trainer-workspace-panel trainer-classroom-card" key={course.id}>
        <div><h2>{course.title}</h2>
          {current.length ? current.map(batch => <p className="portal-meta" key={batch._id}>{formatLabel(batch.mode)} batch: {batch.name}{batch.schedule && ' · ' + batch.schedule}</p>)
            : <p className="portal-meta">No current batch</p>}</div>
        <dl className="trainer-classroom-stats">
          <div><dt>Online</dt><dd>{roster.filter(student => student.mode === 'Online').length}</dd></div>
          <div><dt>In person</dt><dd>{roster.filter(student => student.mode !== 'Online').length}</dd></div>
          <div><dt>Completed</dt><dd>{roster.filter(student => student.progress === 100).length}</dd></div>
        </dl>
        <div className="trainer-classroom-actions">
          <button type="button" className="trainer-workspace-action classroom-primary" onClick={() => onOpen(course.id)}>Open classroom <span aria-hidden="true">→</span></button>
        </div>
      </article>;
    })}
  </div>;
}

