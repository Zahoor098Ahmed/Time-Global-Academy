const batchLabels = { current: 'Current', completed: 'Completed' };
const dateFormat = new Intl.DateTimeFormat('en-PK', { dateStyle: 'medium', timeZone: 'Asia/Karachi' });

function enrolmentDate(value) {
  const date = new Date(value);
  return value && Number.isFinite(date.getTime()) ? dateFormat.format(date) : '—';
}

export function TrainerBatchList({ batches, students, courseNames, onOpen }) {
  if (!batches.length) return <p className="text-sm text-muted-foreground">No current batches for this selection.</p>;
  return <ul className="trainer-screen-batches">
    {batches.map(batch => {
      const roster = students.filter(student => student.batchId === batch._id);
      const completed = roster.filter(student => student.progress === 100).length;
      return <li key={batch._id}>
        <div><h3>{batch.name}</h3><p className="text-sm text-muted-foreground">{courseNames.get(batch.course) || batch.course}</p></div>
        <div className="trainer-batch-count"><strong>{roster.length}</strong> enrolled <span>·</span> <strong>{completed}</strong> completed</div>
        <button className="trainer-workspace-action" type="button" onClick={() => onOpen(batch._id)}>View students</button>
      </li>;
    })}
  </ul>;
}

export function TrainerRecordsTable({ students, courseNames, batchMap, kind = 'history', onOpen }) {
  const results = kind === 'results';
  if (!students.length) return <p className="text-sm text-muted-foreground">No matching enrolments.</p>;
  return <div className="trainer-table-wrap"><table className="trainer-records-table">
    <thead><tr><th scope="col">Student</th><th scope="col">Course</th><th scope="col">Batch</th>
      <th scope="col">{results ? 'Result' : 'Enrolled'}</th><th scope="col">{results ? 'Progress' : 'Fee status'}</th><th scope="col">Record</th>
    </tr></thead>
    <tbody>{students.map(student => {
      const batch = batchMap.get(student.batchId);
      return <tr key={student._id}>
        <th scope="row">{student.student_name}</th>
        <td>{courseNames.get(student.course) || student.course}</td>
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
      const batch = batches.find(item => item.course === course.id && item.status === 'current');
      return <article className="trainer-workspace-panel trainer-classroom-card" key={course.id}>
        <div><h2>{course.title}</h2><p className="portal-meta">{batch ? 'Current batch: ' + batch.name : 'No current batch'}</p></div>
        <dl className="trainer-classroom-stats">
          <div><dt>Enrolments</dt><dd>{roster.length}</dd></div>
          <div><dt>Completed</dt><dd>{roster.filter(student => student.progress === 100).length}</dd></div>
        </dl>
        <div className="trainer-classroom-actions">
          <button type="button" className="trainer-workspace-action classroom-primary" onClick={() => onOpen(course.id)}>Open classroom <span aria-hidden="true">→</span></button>
        </div>
      </article>;
    })}
  </div>;
}

