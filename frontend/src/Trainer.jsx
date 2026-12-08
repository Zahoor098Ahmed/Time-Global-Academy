import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from './api';
import { SiteLink } from './preferences';
import { LearningEditor, LearningWork } from './LearningRecord';
import { PasswordField, SignInHeader } from './auth';
import WorkspaceNavigation from './WorkspaceNavigation';
import { TrainerBatchList, TrainerClassrooms, TrainerRecordsTable } from './TrainerScreens';
import { TeachingClassroom } from './Classroom';
import { formatLabel } from './class-format';
import './admin.css';

const trainerScreens = {
  dashboard: 'Dashboard', classrooms: 'Classrooms', students: 'Students', batches: 'Current batches',
  history: 'Enrolment history', results: 'Results',
};
const trainerIcons = {
  dashboard: 'M3 4h7v7H3z M14 4h7v4h-7z M3 15h7v5H3z M14 12h7v8h-7z',
  classrooms: 'M3 5h18v12H3z M8 21l4-4 4 4 M7 9h10m-10 4h6',
  students: 'M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4 M13.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M17 3.4a4 4 0 0 1 0 7.2',
  batches: 'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16 M8 14h2m4 0h2m-8 3h2',
  history: 'M4 12a8 8 0 1 1 3 6m-3-6V7m0 5h5m3-5v5l3 2',
  results: 'M6 3h12v18H6z M9 8h6m-6 4h6m-6 4h3',
};

function TrainerIcon({ name }) {
  return <svg className="trainer-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={trainerIcons[name]} />
  </svg>;
}

export default function Trainer({ previewId }) {
  const [state, setState] = useState({});
  const [selectedStudent, setSelectedStudent] = useState('');
  const [studentQuery, setStudentQuery] = useState('');
  const [feeFilter, setFeeFilter] = useState('');
  const [formatFilter, setFormatFilter] = useState('');
  const [batchFilter, setBatchFilter] = useState('');
  const [historyBatch, setHistoryBatch] = useState('');
  const [resultFilter, setResultFilter] = useState('');
  const [passwordState, setPasswordState] = useState({});
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const requestedScreen = params.get('view');
  const screen = requestedScreen === 'classroom' ? 'classroom'
    : ['coursework', 'teaching'].includes(requestedScreen) ? 'classrooms'
    : Object.hasOwn(trainerScreens, requestedScreen) ? requestedScreen : 'dashboard';
  const endpoint = previewId ? '/admin/trainers/' + encodeURIComponent(previewId) + '/dashboard' : '/trainer/dashboard';
  useEffect(() => {
    let active = true;
    let request = 0;
    async function load() {
      const id = ++request;
      try {
        const data = await api(endpoint);
        if (active && id === request) setState({ data });
      } catch (error) {
        if (active && id === request) setState(current => ({ ...current, error: error.message, unauthorized: error.status === 401 }));
      }
    }
    load();
    window.addEventListener('focus', load);
    return () => {
      active = false;
      window.removeEventListener('focus', load);
    };
  }, [endpoint]);

  async function changePassword(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (fields.get('password') !== fields.get('confirm')) {
      setPasswordState({ error: 'Passwords do not match.' });
      return;
    }
    setPasswordState({ busy: true });
    try {
      await api('/auth/trainer/change-password', { method: 'POST', data: { password: fields.get('password') } });
      setState({ data: await api(endpoint) });
      setPasswordState({});
    } catch (error) { setPasswordState({ error: error.message }); }
  }

  if (state.unauthorized) return <Navigate to={previewId ? '/admin/login' : '/trainer/login'} replace />;
  if (!state.data) return <main className="portal"><div className="portal-container">
    <h1>Trainer dashboard</h1>
    {state.error ? <p role="alert">{state.error}</p> : <p role="status">Loading dashboard…</p>}
  </div></main>;

  const greeting = state.data.greeting;
  if (state.data.mustChangePassword) return <main className="academy-signin trainer-password-screen">
    <SignInHeader />
    <section className="trainer-password-setup" aria-labelledby="trainer-password-title">
      <div className="trainer-password-art">
        <p>Trainer portal</p>
      </div>
      <div className="trainer-password-content">
        <h1 id="trainer-password-title">{greeting ? <><bdi>{greeting}</bdi>, please set a new password</> : 'Set a new password'}</h1>
        <p className="portal-meta">Replace your temporary password to open your trainer dashboard. Use at least 8 characters.</p>
        <form className="trainer-password-form" onSubmit={changePassword}>
          <PasswordField name="password" label="New password" changePassword />
          <PasswordField name="confirm" label="Confirm password" changePassword />
          {passwordState.error && <p className="signin-error" role="alert">{passwordState.error}</p>}
          <button type="submit" className="portal-action" disabled={passwordState.busy}>
            {passwordState.busy ? 'Saving…' : 'Save password and continue'} <span aria-hidden="true">→</span>
          </button>
        </form>
        <button className="trainer-password-signout" type="button" onClick={logout}>Sign out</button>
        {state.error && <p className="signin-error" role="alert">{state.error}</p>}
      </div>
    </section>
  </main>;

  const { trainer, courses, students, batches = [] } = state.data;
  const courseNames = new Map(courses.map(course => [course.id, course.title]));
  const requestedCourse = params.get('course');
  const activeCourse = courseNames.has(requestedCourse) ? requestedCourse : '';
  const visibleCourses = activeCourse ? courses.filter(course => course.id === activeCourse) : courses;
  const visible = activeCourse ? students.filter(student => student.course === activeCourse) : students;
  const courseBatches = activeCourse ? batches.filter(batch => batch.course === activeCourse) : batches;
  const batchMap = new Map(batches.map(batch => [batch._id, batch]));
  const currentBatches = courseBatches.filter(batch => batch.status === 'current');
  const currentEnrolments = visible.filter(student => batchMap.get(student.batchId)?.status === 'current').length;
  const paid = visible.filter(student => student.feeStatus === 'Paid').length;
  const completed = visible.filter(student => student.progress === 100).length;
  const matching = visible.filter(student => (!feeFilter || student.feeStatus === feeFilter) &&
    (!formatFilter || student.mode === formatFilter) &&
    (!batchFilter || student.batchId === batchFilter) &&
    (student.student_name || '').toLowerCase().includes(studentQuery.trim().toLowerCase()));
  const active = matching.find(student => student._id === selectedStudent) || matching[0];
  async function logout() {
    try {
      await api('/auth/trainer/logout', { method: 'POST' });
      navigate('/trainer/login', { replace: true });
    } catch (error) { setState(current => ({ ...current, error: error.message })); }
  }
  function updateStudent(id, learning) {
    setState(current => ({ data: { ...current.data, students: current.data.students.map(student =>
      student._id === id ? { ...student, ...learning } : student) } }));
  }
  function updateBatch(batch) {
    setState(current => ({ data: { ...current.data, batches: current.data.batches.map(row => row._id === batch._id ? batch : row) } }));
  }
  function openScreen(view, courseId = activeCourse) {
    const next = new URLSearchParams(params);
    if (view === 'dashboard') next.delete('view');
    else next.set('view', view);
    if (courseId) next.set('course', courseId);
    else next.delete('course');
    setParams(next);
  }
  function openStudent(id) {
    setStudentQuery('');
    setFeeFilter('');
    setBatchFilter('');
    setSelectedStudent(id);
    openScreen('students');
  }
  function openBatch(id) {
    setStudentQuery('');
    setFeeFilter('');
    setFormatFilter('');
    setBatchFilter(id);
    setSelectedStudent('');
    openScreen('students');
  }
  function changeCourse(id) {
    setBatchFilter('');
    setSelectedStudent('');
    setHistoryBatch('');
    openScreen(screen === 'classroom' && !id ? 'classrooms' : screen, id);
  }
  const tableProps = { courseNames, batchMap, onOpen: openStudent };
  return <main className="academy-admin trainer-workspace" data-screen={screen}>
    <div className="academy-admin-layout">
      <WorkspaceNavigation title="Trainer portal" label="Trainer screens">
          {Object.entries(trainerScreens).map(([key, label]) => <button type="button" key={key}
            aria-pressed={(screen === 'classroom' ? 'classrooms' : screen) === key}
            onClick={() => openScreen(key, key === 'classrooms' ? '' : activeCourse)}><TrainerIcon name={key} />{label}</button>)}
      </WorkspaceNavigation>
      <div className="academy-admin-workspace">
        <header className="academy-admin-topbar">
          <div className="trainer-screen-heading">
            <h1 className="font-heading text-xl font-bold">{screen === 'dashboard' ? 'Trainer dashboard' : screen === 'classroom' ? 'Classroom' : trainerScreens[screen]}</h1>
            {courses.length > 0 && <label className="trainer-page-filter trainer-course-selector">Course
              <select value={activeCourse} onChange={event => changeCourse(event.target.value)}>
                <option value="">All assigned courses</option>
                {courses.map(course => <option key={course.id} value={course.id}>{course.title}</option>)}
              </select>
            </label>}
          </div>
          <div className="academy-admin-account">
            <div className="trainer-topbar-identity">
              <span aria-hidden="true">{Array.from(trainer.name.trim())[0]?.toUpperCase()}</span>
              <p><bdi>{trainer.name}</bdi>{previewId && <small>Admin preview</small>}</p>
            </div>
            {previewId ? <SiteLink href="/admin" className="trainer-workspace-action">Back to admin</SiteLink> :
              <button className="trainer-workspace-action" type="button" onClick={logout}>Sign out</button>}
          </div>
        </header>
        {state.error && <p role="alert">{state.error}</p>}
        {screen === 'dashboard' && <>
        <section className="trainer-overview" aria-label="Enrolment overview">
          <h2 className="font-heading text-xl font-bold">{courseNames.get(activeCourse) || 'All assigned courses'}</h2>
          <dl className="trainer-workspace-metrics">
            <div><dt>Enrolments</dt><dd>{visible.length.toLocaleString()}</dd></div>
            <div><dt>In current batches</dt><dd>{currentEnrolments.toLocaleString()}</dd></div>
            <div><dt>Online / in person</dt><dd>{visible.filter(student => student.mode === 'Online').length.toLocaleString()} / {visible.filter(student => student.mode !== 'Online').length.toLocaleString()}</dd></div>
            <div><dt>Completed</dt><dd>{completed.toLocaleString()}</dd></div>
            <div><dt>Fee pending</dt><dd>{(visible.length - paid).toLocaleString()}</dd></div>
          </dl>
        </section>
        <div className="trainer-dashboard-sections">
          <section className="trainer-workspace-panel trainer-dashboard-recent">
            <div className="trainer-panel-heading">
              <h2>Recent enrolments</h2>
              {visible.length > 0 && <button className="trainer-panel-link" type="button" onClick={() => openScreen('history')}>View history <span aria-hidden="true">→</span></button>}
            </div>
            <TrainerRecordsTable {...tableProps} students={visible.slice(0, 5)} />
          </section>
          <section className="trainer-workspace-panel trainer-dashboard-batches"><h2>Current batches</h2>
            <TrainerBatchList batches={currentBatches} students={visible} courseNames={courseNames} onOpen={openBatch} onSaveBatch={previewId ? undefined : updateBatch} />
          </section>
        </div>
        </>}
        {screen === 'batches' && <section className="trainer-workspace-panel">
          <h2>{courseNames.get(activeCourse) || 'All assigned courses'}</h2>
          <TrainerBatchList batches={currentBatches} students={visible} courseNames={courseNames} onOpen={openBatch} onSaveBatch={previewId ? undefined : updateBatch} />
        </section>}
        {screen === 'history' && <section className="trainer-workspace-panel">
          <h2>{courseNames.get(activeCourse) || 'All assigned courses'}</h2>
          <label className="trainer-page-filter">Batch <select value={historyBatch} onChange={event => setHistoryBatch(event.target.value)}>
            <option value="">All batches</option><option value="__unassigned">Unassigned</option>
            {courseBatches.map(batch => <option key={batch._id} value={batch._id}>{batch.name} ({batch.status})</option>)}
          </select></label>
          <TrainerRecordsTable {...tableProps} students={visible.filter(student => !historyBatch || (historyBatch === '__unassigned' ? !student.batchId : student.batchId === historyBatch))} />
        </section>}
        {screen === 'results' && <section className="trainer-workspace-panel">
          <h2>{courseNames.get(activeCourse) || 'All assigned courses'}</h2>
          <label className="trainer-page-filter">Result status <select value={resultFilter} onChange={event => setResultFilter(event.target.value)}>
            <option value="">All results</option><option value="published">Published</option><option value="pending">Not published</option>
          </select></label>
          <TrainerRecordsTable {...tableProps} kind="results" students={visible.filter(student => !resultFilter || Boolean(student.result) === (resultFilter === 'published'))} />
        </section>}
        {screen === 'classrooms' && <TrainerClassrooms courses={visibleCourses} students={visible} batches={courseBatches} onOpen={id => openScreen('classroom', id)} />}
        {screen === 'classroom' && (activeCourse
          ? <TeachingClassroom key={activeCourse} course={visibleCourses[0]} previewId={previewId} />
          : <TrainerClassrooms courses={visibleCourses} students={visible} batches={courseBatches} onOpen={id => openScreen('classroom', id)} />)}
        {screen === 'students' && <>
        <section className="trainer-overview" aria-label="Student selection">
          <h2 className="font-heading text-xl font-bold">{batchMap.get(batchFilter)?.name || courseNames.get(activeCourse) || 'All assigned courses'}</h2>
          {batchFilter && <button type="button" className="trainer-workspace-action" onClick={() => setBatchFilter('')}>Show all students</button>}
        </section>
        <div className="academy-editor-layout trainer-workspace-panes">
          <section className="trainer-workspace-panel academy-admin-records">
            <h2>{previewId ? 'Assigned students' : 'My students'} <span className="academy-admin-count">{matching.length}</span></h2>
            {visible.length > 0 && <div className="trainer-roster-filters">
              <label>Search students<input type="search" value={studentQuery} onChange={event => setStudentQuery(event.target.value)} placeholder="Student name" /></label>
              <label>Fee status<select value={feeFilter} onChange={event => setFeeFilter(event.target.value)}>
                <option value="">All</option><option>Paid</option><option>Pending</option>
              </select></label>
              <label>Class format<select value={formatFilter} onChange={event => setFormatFilter(event.target.value)}>
                <option value="">All</option><option value="Online">Online</option><option value="Onsite">In person</option>
              </select></label>
            </div>}
            {!visible.length && <p className="text-sm text-muted-foreground">{courses.length ? 'No students enrolled in this selection yet.' : 'An admin can assign a course to this account.'}</p>}
            {!!visible.length && !matching.length && <p className="text-sm text-muted-foreground">No matching students.</p>}
            <ul className="academy-admin-record-list trainer-student-list">
              {matching.map(student => <li key={student._id}><button type="button" aria-pressed={active?._id === student._id} onClick={() => setSelectedStudent(student._id)}>
                <span className="trainer-student-name"><strong>{student.student_name}</strong><span>{courseNames.get(student.course) || student.course} · {formatLabel(student.mode)}</span></span>
                <span className="portal-badge" data-completed={student.feeStatus === 'Paid'}>Fee {student.feeStatus.toLowerCase()}</span>
              </button></li>)}
            </ul>
          </section>
          {active && <article className="trainer-workspace-panel trainer-record-panel" aria-label="Student learning record">
            <div className="portal-card-head">
              <div className="trainer-record-identity"><span aria-hidden="true">{active.student_name?.trim().slice(0, 1).toUpperCase()}</span><div><h2>{active.student_name}</h2><p className="text-sm text-muted-foreground">{courseNames.get(active.course) || active.course} · {formatLabel(active.mode)}{batchMap.get(active.batchId) ? ' · ' + batchMap.get(active.batchId).name : ''}</p></div></div>
              <span className="portal-badge" data-completed={active.feeStatus === 'Paid'}>Fee {active.feeStatus.toLowerCase()}</span>
            </div>
            <div className="trainer-record-scroll" key={active._id} tabIndex={0} role="region" aria-label="Progress, coursework and tests">
              <div className="portal-progress trainer-progress-summary">
                <div><p>Course progress</p><strong>{active.progress ?? 0}%</strong></div>
                <progress value={active.progress ?? 0} max={100} aria-label="Course progress" />
                {active.result && <p className="trainer-published-result">Result <strong>{active.result.score} / {active.result.total}</strong></p>}
              </div>
              {previewId && <LearningWork entries={active.learningWork} />}
              {!previewId && <LearningEditor item={active} realm="trainer" onSave={learning => updateStudent(active._id, learning)} expanded />}
            </div>
          </article>}
        </div>
        </>}
      </div>
    </div>
  </main>;
}
