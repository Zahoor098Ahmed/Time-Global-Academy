import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from './api';
import { SiteLink } from './preferences';
import { useContent } from './ContentContext';
import EnrollmentNotice from './EnrollmentNotice';
import { LearningWork } from './LearningRecord';
import { StudentClassroom } from './Classroom';
import WorkspaceNavigation from './WorkspaceNavigation';
import { courseFormats, formatLabel } from './class-format';
import './admin.css';
import './portal.css';

const courseLayoutKey = 'tga:student-course-layout';

const money = value => 'PKR ' + (value || 0).toLocaleString('en-PK');
const label = value => value === 'new' ? 'Awaiting confirmation' : value.charAt(0).toUpperCase() + value.slice(1);

// Where and when the class meets: the join link for online batches, the campus room for in-person ones.
function ClassDetails({ item }) {
  const { batch } = item;
  const online = item.mode === 'Online';
  return <div className="portal-class-details">
    <p><strong>{formatLabel(item.mode)}</strong>{batch?.schedule && <> · {batch.schedule}</>}</p>
    {!batch ? <p className="portal-meta">The academy will share your class timing once you are placed in a batch.</p>
      : online ? (batch.meetingLink
        ? <a className="portal-action" href={batch.meetingLink} target="_blank" rel="noopener noreferrer">Join online class <span aria-hidden="true">↗</span></a>
        : <p className="portal-meta">{batch.linkPending ? 'Your class link appears here once your enrolment is confirmed.' : 'Your trainer will share the class link here before the first class.'}</p>)
      : <p className="portal-meta">Time Global Tech campus, Karachi{batch.location && ' · ' + batch.location}</p>}
  </div>;
}

function EnrollmentCard({ item, course }) {
  const progress = item.progress || 0;
  const paid = item.feePaid || 0;
  const due = item.feeDue;
  return <article className="portal-card portal-course">
    {course?.image && <img className="portal-course-cover" src={course.image} alt="" width="320" height="160" loading="lazy" />}
    <div className="portal-course-body">
    <div className="portal-card-head"><div className="portal-course-identity">
      <div><h3><SiteLink href={'/courses/' + item.course}>{item.courseTitle || item.course}</SiteLink></h3>
        <p className="portal-meta">{item.student_name} · {formatLabel(item.mode)}</p></div></div>
      <span className="portal-badge" data-completed={progress === 100}>{progress === 100 ? 'Completed' : label(item.status || 'new')}</span></div>
    <ClassDetails item={item} />
    <div className="portal-progress"><label>Course progress <strong>{progress}%</strong></label><progress max={100} value={progress} aria-label="Course progress">{progress}%</progress></div>
    <dl className="portal-details">
      <div><dt>Fee status</dt><dd>{due == null ? 'Fee to be announced' : due === 0 ? 'No fee due' : paid >= due ? 'Paid' : paid ? 'Partially paid' : 'Unpaid'}</dd>{due != null && <dd className="portal-meta">{money(paid)} paid · {money(Math.max(0, due - paid))} outstanding</dd>}</div>
      <div><dt>Result</dt><dd>{item.result ? item.result.score + ' / ' + item.result.total : 'Not published yet'}</dd>
      {item.result?.notes && <dd className="portal-meta portal-notes">{item.result.notes}</dd>}</div>
    </dl>
    <LearningWork entries={item.learningWork} />
    <SiteLink className="student-classroom-link" href={classroomLink(item)}>Open classroom <span aria-hidden="true">&rarr;</span></SiteLink>
    </div>
  </article>;
}

function EnrollmentForm({ user, onSave }) {
  const { courses } = useContent();
  const [params] = useSearchParams();
  const [courseId, setCourse] = useState(params.get('course') || '');
  const [mode, setMode] = useState('');
  const [status, setStatus] = useState({});
  const formats = courseFormats(courses.find(course => course.id === courseId)?.mode);
  const chosenMode = formats.includes(mode) ? mode : formats[0];
  async function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const learnerName = user.name;
    setStatus({ busy: true });
    try {
      await api('/forms/enrollment', { method: 'POST', data: { ...data, student_name: learnerName } });
      setStatus({ message: 'Enrolment submitted. The academy will review it.', learnerName });
      await onSave();
    } catch (error) { setStatus({ error: error.message }); }
  }
  return <form className="portal-form" onSubmit={submit}>
    <h3>Enrol in a course</h3>
    <p className="portal-meta">Enrolling as <strong>{user.name}</strong></p>
    <label>Course<select name="course" value={courseId} onChange={event => setCourse(event.target.value)} required>
      <option value="">Select a course</option>{courses.map(course => <option key={course.id} value={course.id}>{course.title} ({formatLabel(course.mode)})</option>)}
    </select></label>
    {courseId && <fieldset className="portal-format-choice">
      <legend>Class format</legend>
      {formats.map(value => <label key={value}><input type="radio" name="mode" value={value} checked={chosenMode === value} onChange={() => setMode(value)} required />
        {value === 'Online' ? 'Online: live classes from home' : 'In person: at the Karachi campus'}</label>)}
    </fieldset>}
    <label>Phone / WhatsApp<input name="phone" type="tel" required maxLength={40} /></label>
    <button type="submit" className="portal-action" disabled={status.busy}>{status.busy ? 'Submitting…' : 'Submit enrolment'}</button>
    {status.message && <p>{status.message}</p>}{status.error && <p role="alert">{status.error}</p>}
    {status.message && <EnrollmentNotice name={status.learnerName} />}
  </form>;
}

const screens = {
  dashboard: 'Overview', courses: 'My courses', work: 'Classwork',
  results: 'Grades & results', attendance: 'Attendance', fees: 'Fees', enrol: 'New enrolment',
};
const assessmentTypes = new Set(['assignment', 'project', 'quiz']);
const accountLink = view => view === 'dashboard' ? '/account' : '/account?view=' + view;
const classroomLink = (row, attendance = false) =>
  accountLink('classroom') + '&enrolment=' + encodeURIComponent(row._id) + (attendance ? '&tab=attendance' : '');
const courseTitle = row => row.courseTitle || row.course;
const balance = row => Math.max(0, (row.feeDue || 0) - (row.feePaid || 0));

function RecordHeading({ title, count }) {
  return <div className="student-record-heading"><h2>{title}</h2><span>{count}</span></div>;
}

function RecordEmpty({ title, detail, action }) {
  return <div className="student-record-empty">
    <strong>{title}</strong><p>{detail}</p>{action}
  </div>;
}

function RecordTabs({ label, active, onChange, options }) {
  return <div className="student-record-tabs" role="group" aria-label={label}>
    {options.map(([value, title, count]) => <button key={value} type="button"
      aria-pressed={active === value} onClick={() => onChange(value)}>
      {title}<span>{count}</span>
    </button>)}
  </div>;
}

function WorkList({ work, empty }) {
  if (!work.length) return <p className="portal-meta">{empty}</p>;
  return <ul className="student-records">{work.map(({ item, row, submission }) =>
    <li key={row._id + ':' + item._id}>
      <div><SiteLink href={classroomLink(row)}>{item.title}</SiteLink>
        <p className="portal-meta">{courseTitle(row)} &middot; {label(item.type)}</p></div>
      <div className="student-record-status"><span className="portal-badge">{submission?.grade ? 'Graded' : submission ? 'Submitted' : 'To do'}</span>
        {item.date && <time dateTime={item.date}>{item.date}</time>}</div>
    </li>)}</ul>;
}

export default function Portal() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const requested = params.get('view');
  const view = requested === 'classroom' || Object.hasOwn(screens, requested) ? requested : params.has('course') ? 'enrol' : 'dashboard';
  const { courses } = useContent();
  const [state, setState] = useState({ loading: true });
  const [error, setError] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [workView, setWorkView] = useState('pending');
  const [gradeView, setGradeView] = useState('results');
  const [courseLayout, setCourseLayout] = useState(() => {
    try { return localStorage.getItem(courseLayoutKey) === 'list' ? 'list' : 'grid'; }
    catch { return 'grid'; }
  });
  function changeCourseLayout(layout) {
    setCourseLayout(layout);
    try { localStorage.setItem(courseLayoutKey, layout); }
    catch { /* The current view still works when storage is unavailable. */ }
  }
  async function reload() {
    try { setState(await api('/portal/dashboard')); }
    catch (err) {
      if (err.status === 401) {
        navigate('/login?next=%2Faccount', { replace: true });
      } else setState(current => ({ ...current, loading: false, error: err.message }));
    }
  }
  useEffect(() => {
    reload();
    window.addEventListener('focus', reload);
    return () => window.removeEventListener('focus', reload);
  }, []);
  async function logout() {
    try { await api('/auth/logout', { method: 'POST' }); navigate('/login', { replace: true }); }
    catch (err) { setError(err.message); }
  }

  if (!state.user) return <main className="portal"><div className="portal-container"><h1>My dashboard</h1>
    {state.loading ? <p role="status">Loading dashboard…</p> : <p role="alert">{state.error}</p>}
  </div></main>;
  const visible = state.courses.filter(item => !item.studentId);
  const completed = visible.filter(item => item.progress === 100).length;
  const shown = courseFilter === 'completed' ? visible.filter(item => item.progress === 100) : visible;
  const outstanding = visible.reduce((sum, item) => sum + balance(item), 0);
  const catalogue = new Map(courses.map(course => [course.id, course]));
  const submitted = new Map((state.submissions || []).map(row => [row.enrollmentId + ':' + row.itemId, row]));
  const work = visible.flatMap(row => (state.classwork || [])
    .filter(item => item.course === row.course && assessmentTypes.has(item.type))
    .map(item => ({ row, item, submission: submitted.get(row._id + ':' + item._id) })))
    .sort((first, second) => (first.item.date || '9999').localeCompare(second.item.date || '9999'));
  const pending = work.filter(entry => !entry.submission);
  const graded = work.filter(entry => entry.submission?.grade);
  const results = visible.filter(row => row.result);
  const activeCourse = visible.find(row => row._id === params.get('enrolment'));
  const nextCourse = visible.find(row => row.progress > 0 && row.progress < 100) ||
    visible.find(row => row.status === 'confirmed' && row.progress !== 100);
  return <main className="academy-admin student-workspace">
    <div className="academy-admin-layout">
      <WorkspaceNavigation title="Time Global Academy" label="Student navigation">
        {Object.entries(screens).map(([key, title]) => <SiteLink key={key} href={accountLink(key)}
          aria-current={view === key || (view === 'classroom' && key === 'courses') ? 'page' : undefined}>{title}</SiteLink>)}
        <SiteLink href="/courses">Browse catalogue</SiteLink>
      </WorkspaceNavigation>
      <div className="academy-admin-workspace">
        <header className="academy-admin-topbar">
          <h1>{screens[view] || 'Classroom'}</h1>
          <button className="trainer-workspace-action" type="button" onClick={logout}>Sign out</button>
        </header>
        {error && <p role="alert">{error}</p>}{state.error && <p role="alert">{state.error}</p>}

        {view === 'dashboard' && <>
          <section className="student-summary" aria-label="Account summary">
            <div className="student-welcome">
              <div><p>Student workspace</p><h2>Welcome, <bdi>{state.user.name}</bdi></h2></div>
              <SiteLink href={accountLink('enrol')} className="portal-action">New enrolment</SiteLink>
            </div>
            {nextCourse && <div className="student-resume">
              <div><p>Continue learning</p><strong>{courseTitle(nextCourse)}</strong></div>
              <SiteLink href={classroomLink(nextCourse)}>Open classroom &rarr;</SiteLink>
            </div>}
          </section>
          <div className="student-metrics">
            {[
              ['courses', visible.length, 'Enrolments'],
              ['courses', completed, 'Completed courses'],
              ['work', pending.length, 'Classwork to do'],
              ['fees', money(outstanding), 'Outstanding fees'],
            ].map(([destination, number, title]) => <SiteLink className="student-metric" href={accountLink(destination)} key={title}>
              <span>{title}</span><strong>{number}</strong><span aria-hidden="true">&nearr;</span>
            </SiteLink>)}
          </div>
          <div className="student-overview-grid">
            <section className="student-panel">
              <div className="student-panel-heading"><h2>Classwork to do</h2><SiteLink href={accountLink('work')}>All classwork &rarr;</SiteLink></div>
              <WorkList work={pending.slice(0, 4)} empty="You have no pending classwork." />
            </section>
            <section className="student-panel">
              <div className="student-panel-heading"><h2>Recent enrolments</h2><SiteLink href={accountLink('courses')}>My courses &rarr;</SiteLink></div>
              {visible.length ? <ul className="student-records">{visible.slice(0, 4).map(row => <li key={row._id}>
                <SiteLink href={classroomLink(row)}>{courseTitle(row)}</SiteLink>
                <span className="portal-badge">{row.progress === 100 ? 'Completed' : label(row.status || 'new')}</span>
              </li>)}</ul> : <p className="portal-meta">Your enrolments will appear here.</p>}
            </section>
          </div>
        </>}

        {view === 'courses' && <section>
          <div className="portal-section-heading">
            <h2>Enrolments</h2>
            <div className="student-course-controls">
              <div className="portal-filters" role="group" aria-label="Filter enrolments">
                <button type="button" aria-pressed={courseFilter === 'all'} onClick={() => setCourseFilter('all')}>All</button>
                <button type="button" aria-pressed={courseFilter === 'completed'} onClick={() => setCourseFilter('completed')}>Completed</button>
              </div>
              <div className="portal-filters" role="group" aria-label="Course layout">
                <button type="button" aria-pressed={courseLayout === 'grid'} onClick={() => changeCourseLayout('grid')}>Grid</button>
                <button type="button" aria-pressed={courseLayout === 'list'} onClick={() => changeCourseLayout('list')}>List</button>
              </div>
            </div>
          </div>
          {shown.length ? <div className="portal-course-grid" data-layout={courseLayout}>{shown.map(item => <EnrollmentCard key={item._id} item={item} course={catalogue.get(item.course)} />)}</div>
            : <p className="student-panel portal-meta">{visible.length ? 'No completed courses yet.' : 'No enrolments yet.'}</p>}
        </section>}
        {view === 'classroom' && <section className="student-panel">
          <div className="student-panel-heading"><h2>{activeCourse ? courseTitle(activeCourse) : 'Classroom unavailable'}</h2>
            <SiteLink href={accountLink('courses')}>My courses &rarr;</SiteLink></div>
          {activeCourse && <ClassDetails item={activeCourse} />}
          {activeCourse && <StudentClassroom key={activeCourse._id + ':' + params.get('tab')} enrollmentId={activeCourse._id}
            initialTab={params.get('tab') === 'attendance' ? 'attendance' : 'material'} onSubmission={reload} />}
        </section>}
        {view === 'work' && <section className="student-panel student-tab-panel">
          <RecordTabs label="Classwork views" active={workView} onChange={setWorkView}
            options={[[ 'pending', 'To do', pending.length ], [ 'submitted', 'Submitted', work.length - pending.length ]]} />
          {workView === 'pending' ? (pending.length ? <WorkList work={pending} /> : <RecordEmpty title="You're all caught up"
            detail="New assignments, quizzes and projects appear here when your trainer publishes them."
            action={<SiteLink href={accountLink('courses')}>Go to my courses &rarr;</SiteLink>} />)
            : (work.length > pending.length ? <WorkList work={work.filter(entry => entry.submission)} /> :
              <RecordEmpty title="No submissions yet" detail="After you submit work in your classroom, you can track it here." />)}
        </section>}
        {view === 'results' && <section className="student-panel student-tab-panel">
          <RecordTabs label="Grade views" active={gradeView} onChange={setGradeView}
            options={[[ 'results', 'Course results', results.length ], [ 'graded', 'Graded classwork', graded.length ]]} />
          {gradeView === 'results' ? (results.length ? <ul className="student-records">{results.map(row => <li key={row._id}>
            <div><strong>{courseTitle(row)}</strong>{row.result.notes && <p className="portal-meta">{row.result.notes}</p>}</div>
            <strong className="student-score">{row.result.score} / {row.result.total}</strong>
          </li>)}</ul> : <RecordEmpty title="Results pending" detail="Your final marks appear here when your trainer publishes them." />)
            : (graded.length ? <ul className="student-records">{graded.map(({ row, item, submission }) => <li key={row._id + ':' + item._id}>
              <div><SiteLink href={classroomLink(row)}>{item.title}</SiteLink><p className="portal-meta">{courseTitle(row)}</p>
                {submission.grade.feedback && <p className="portal-meta">{submission.grade.feedback}</p>}</div>
              <strong className="student-score">{submission.grade.score} / {submission.maxPoints}</strong>
            </li>)}</ul> : <RecordEmpty title="No grades yet" detail="Marks and trainer feedback appear here after your work is graded."
              action={<SiteLink href={accountLink('work')}>View classwork &rarr;</SiteLink>} />)}
        </section>}
        {view === 'attendance' && <section className="student-panel">
          <RecordHeading title="Attendance by course" count={visible.length} />
          {visible.length ? <ul className="student-records student-attendance-records">{visible.map(row => {
            const image = catalogue.get(row.course)?.image;
            return <li key={row._id}><SiteLink href={classroomLink(row, true)}>
              {image && <img src={image} alt="" width="72" height="48" loading="lazy" />}
              <div><strong>{courseTitle(row)}</strong><span>View attendance &rarr;</span></div>
            </SiteLink></li>;
          })}</ul> : <RecordEmpty title="No courses yet" detail="Choose a course to get started."
            action={<SiteLink href="/courses">Browse catalogue &rarr;</SiteLink>} />}
        </section>}
        {view === 'fees' && <div className="student-fees">
          <dl className="student-fee-summary">
            <div><dt>Total outstanding</dt><dd>{money(outstanding)}</dd></div>
            <div><dt>Total paid</dt><dd>{money(visible.reduce((sum, row) => sum + (row.feePaid || 0), 0))}</dd></div>
          </dl>
          <section className="student-panel">
            <RecordHeading title="Course fees" count={visible.length} />
            {visible.length ? <ul className="student-records student-fee-records">{visible.map(row => {
              const status = row.feeDue == null ? 'Fee to be announced' : row.feeDue === 0 ? 'No fee due'
                : balance(row) === 0 ? 'Paid' : row.feePaid > 0 ? 'Partially paid' : 'Unpaid';
              return <li key={row._id}>
                <div><strong>{courseTitle(row)}</strong><span className="portal-badge" data-completed={row.feeDue != null && balance(row) === 0}>{status}</span></div>
                {row.feeDue != null && <dl>
                  <div><dt>Total fee</dt><dd>{money(row.feeDue)}</dd></div>
                  <div><dt>Paid</dt><dd>{money(row.feePaid)}</dd></div>
                  <div><dt>Outstanding</dt><dd>{money(balance(row))}</dd></div>
                </dl>}
                {row.feeDue > 0 && <progress aria-label="Share of course fee paid" max={row.feeDue}
                  value={Math.min(row.feePaid || 0, row.feeDue)} />}
              </li>;
            })}</ul> : <RecordEmpty title="No fees to show" detail="Course fees appear here after you enrol." />}
          </section>
        </div>}
        {view === 'enrol' && <div className="student-enrol-form"><EnrollmentForm user={state.user} onSave={reload} /></div>}
      </div>
    </div>
  </main>;
}
