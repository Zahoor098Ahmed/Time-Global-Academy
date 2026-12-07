import { useEffect, useState } from 'react';
import { api } from './api';
import { invalidatePublicContent } from './content-cache';
import { SiteLink } from './preferences';

export default function TrainerManagement() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState({});
  const [busyCourse, setBusyCourse] = useState('');
  const [courseQuery, setCourseQuery] = useState('');
  const [resetId, setResetId] = useState('');
  useEffect(() => {
    let active = true;
    api('/admin/trainers').then(result => { if (active) setData(result); })
      .catch(error => { if (active) setStatus({ error: error.message }); });
    return () => { active = false; };
  }, []);

  async function create(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus({ busy: true });
    try {
      const { trainer } = await api('/admin/trainers', { method: 'POST', data: fields });
      setData(current => ({ ...current, trainers: [...current.trainers, trainer] }));
      form.reset();
      setStatus({ message: 'Trainer account created. Assign a course below.' });
    } catch (error) { setStatus({ error: error.message }); }
  }

  async function assign(course, trainerId) {
    setBusyCourse(course);
    setStatus({});
    try {
      await api('/admin/trainer-courses/' + encodeURIComponent(course), { method: 'PUT', data: { trainerId: trainerId || null } });
      setData(current => ({
        ...current,
        assignments: [
          ...current.assignments.filter(item => item._id !== course),
          ...(trainerId ? [{ _id: course, trainerId }] : []),
        ],
      }));
      setStatus({ message: trainerId ? 'Trainer dashboard access saved.' : 'Trainer dashboard access removed.' });
    } catch (error) { setStatus({ error: error.message }); }
    finally { setBusyCourse(''); }
  }
  async function assignPublic(courseId, profileId) {
    setBusyCourse(courseId);
    setStatus({});
    try {
      const { instructorProfile } = await api('/admin/courses/' + encodeURIComponent(courseId) + '/public-instructor', {
        method: 'PATCH', data: { profileId: profileId || null },
      });
      setData(current => ({
        ...current,
        courses: current.courses.map(course => course.id === courseId ? { ...course, instructorProfile } : course),
      }));
      invalidatePublicContent();
      setStatus({ message: 'Website trainer updated.' });
    } catch (error) { setStatus({ error: error.message }); }
    finally { setBusyCourse(''); }
  }
  async function resetPassword(event, trainerId) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get('password');
    setStatus({ busy: true });
    try {
      await api('/admin/trainers/' + trainerId + '/password', { method: 'PATCH', data: { password } });
      setData(current => ({ ...current, trainers: current.trainers.map(trainer =>
        trainer._id === trainerId ? { ...trainer, mustChangePassword: true } : trainer) }));
      setResetId('');
      setStatus({ message: 'Temporary password saved. The trainer must change it at next sign-in.' });
    } catch (error) { setStatus({ error: error.message }); }
  }
  const visibleCourses = data?.courses.filter(course => course.title.toLowerCase().includes(courseQuery.trim().toLowerCase()));
  return <div className="trainer-management">
    {status.error && <p role="alert">{status.error}</p>}
    {status.message && <p role="status">{status.message}</p>}
    {!data && !status.error && <p role="status">Loading trainers…</p>}
    {data && <>
      <div className="trainer-management-grid">
      <div className="trainer-management-controls">
      <section className="trainer-management-panel">
        <h2>Add a trainer</h2>
        <form className="learning-editor-form" onSubmit={create}>
          <label>Name<input name="name" required maxLength={120} /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Initial password<input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required /></label>
          <button type="submit" className="learning-save" disabled={status.busy || Boolean(busyCourse)}>Create trainer</button>
        </form>
        <SiteLink href="/trainer/login" className="trainer-login-link" target="_blank" rel="noopener">Open trainer login <span aria-hidden="true">↗</span></SiteLink>
      </section>
      <section className="trainer-management-panel trainer-assignments-panel">
        <h2>Course assignments</h2>
        <div className="learning-editor-form"><label>Search courses<input type="search" value={courseQuery} onChange={event => setCourseQuery(event.target.value)} /></label></div>
        <div className="trainer-assignment-list">
        {visibleCourses.map(course => {
          const courseSpecific = course.instructorProfile !== null && !course.instructorProfile && course.instructor;
          const publicTrainer = courseSpecific ? '__legacy__' : course.instructorProfile || '';
          return <fieldset className="trainer-course-assignment" key={course.id}>
            <legend>{course.title}</legend>
            <label className="trainer-assignment">
              <span>Website trainer</span>
              <select value={publicTrainer}
                disabled={Boolean(busyCourse) || status.busy} onChange={event => assignPublic(course.id, event.target.value)}>
                <option value="">Unassigned</option>
                {courseSpecific &&
                  <option value="__legacy__" disabled>{course.instructor} (course details)</option>}
                {data.profiles.filter(({ record, published }) => published || record.id === course.instructorProfile)
                  .map(({ record, published }) => <option key={record.id} value={record.id} disabled={!published}>{record.name}{!published ? ' (Draft)' : ''}</option>)}
              </select>
            </label>
            <label className="trainer-assignment">
              <span>Trainer dashboard access</span>
              <select value={data.assignments.find(item => item._id === course.id)?.trainerId || ''} disabled={Boolean(busyCourse) || status.busy || !data.trainers.length}
                onChange={event => assign(course.id, event.target.value)}>
                <option value="">{data.trainers.length ? 'Unassigned' : 'No trainer login accounts'}</option>
                {data.trainers.map(trainer => <option key={trainer._id} value={trainer._id}>{trainer.name} ({trainer.email})</option>)}
              </select>
            </label>
          </fieldset>;
        })}
        {!visibleCourses.length && <p className="portal-meta">No matching courses.</p>}
        </div>
      </section>
      </div>
      <section className="trainer-management-panel trainer-directory">
        <div className="trainer-directory-heading">
          <h2>Trainer directory</h2>
          <span className="trainer-directory-count">{data.trainers.length} {data.trainers.length === 1 ? 'trainer' : 'trainers'}</span>
        </div>
        {data.trainers.length ? <ul className="trainer-directory-list">{data.trainers.map(trainer => {
          const assigned = data.courses.filter(course => data.assignments.some(item => item._id === course.id && item.trainerId === trainer._id));
          const initials = trainer.name.trim().split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase();
          return <li className="trainer-directory-card" key={trainer._id}>
            <div className="trainer-directory-card-head">
              <span className="trainer-directory-avatar" aria-hidden="true">{initials}</span>
              <div className="trainer-directory-identity"><h3>{trainer.name}</h3><p className="portal-meta">{trainer.email}</p></div>
              {trainer.mustChangePassword && <span className="trainer-directory-password-status">Password change required</span>}
            </div>
            <div className="trainer-directory-courses">
              <p>{assigned.length ? 'Assigned courses' : 'No courses assigned'}</p>
              {assigned.length > 0 && <ul>{assigned.map(course => <li key={course.id}>{course.title}</li>)}</ul>}
            </div>
            <div className="trainer-directory-actions">
              <SiteLink href={'/admin?trainer=' + trainer._id} target="_blank" rel="noopener">View portal <span aria-hidden="true">↗</span></SiteLink>
              <button type="button" aria-expanded={resetId === trainer._id} aria-controls={'trainer-reset-' + trainer._id} disabled={status.busy} onClick={() => setResetId(current => current === trainer._id ? '' : trainer._id)}>Reset password</button>
            </div>
            {resetId === trainer._id && <form id={'trainer-reset-' + trainer._id} className="learning-editor-form trainer-directory-reset" onSubmit={event => resetPassword(event, trainer._id)}>
              <label>Temporary password<input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={128} required /></label>
              <button type="submit" className="learning-save" disabled={status.busy}>Save temporary password</button>
            </form>}
          </li>;
        })}</ul> : <p className="portal-meta">No trainer accounts yet.</p>}
      </section>
      </div>
    </>}
  </div>;
}
