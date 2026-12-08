import { ObjectId } from 'mongodb';
import { badRequest, validateSubmission } from './validation.js';
import { courseResult } from './trainers.js';

const failure = (status, message) => Object.assign(new Error(message), { status });
const id = value => typeof value === 'string' && /^[a-f0-9]{24}$/i.test(value) ? new ObjectId(value) : null;

async function member(req, currentUser) {
  const user = await currentUser(req);
  if (!user) throw failure(401, 'Sign in to your student or parent account to continue.');
  return user;
}

function childFields(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const age = body?.age;
  if (!name || name.length > 120 || !Number.isInteger(age) || age < 5 || age > 17) {
    throw badRequest('Enter a name and an age from 5 to 17.');
  }
  return { name, age };
}

export async function enroll(req, res, db, currentUser) {
  const owner = await member(req, currentUser);
  const body = { ...req.body, email: owner.email };
  let student = null;
  if (body.studentId) {
    const studentId = id(body.studentId);
    if (!studentId) throw badRequest('Select a valid child profile.');
    student = await db.collection('learner_profiles').findOne({ _id: studentId, ownerId: owner._id });
    if (!student) throw failure(404, 'Child profile not found.');
    body.student_name = student.name;
    body.student_age = String(student.age);
    body.parent_name = owner.name;
  }
  const content = db.collection('site_content');
  const data = await validateSubmission('enrollment', body, content);
  const course = await content.findOne({ _id: 'courses/' + data.course, published: true });
  if (!course) throw badRequest('Select an available course.');
  const enrollmentKey = [owner._id, student?._id || 'self', data.course].join(':');
  const batch = await db.collection('course_batches').findOne({ course: data.course, mode: data.mode, status: 'current' }, { projection: { _id: 1 } });
  const record = {
    ...data, enrollmentKey, ownerId: owner._id, studentId: student?._id || null, batchId: batch?._id || null,
    courseTitle: course.record.title, feeDue: course.record.price ?? null, feePaid: 0, progress: 0,
    status: 'new', result: null, createdAt: new Date(),
  };
  try {
    const result = await db.collection('enrollment_requests').insertOne(record);
    res.status(201).json({ ok: true, id: result.insertedId });
  } catch (error) {
    if (error.code === 11000) throw failure(409, 'This learner already has an enrolment for this course.');
    throw error;
  }
}

function number(value, min, max, message) {
  if (!Number.isFinite(value) || value < min || value > max) throw badRequest(message);
  return value;
}

export function attachPortal(app, db, currentUser) {
  const children = db.collection('learner_profiles');
  const enrollments = db.collection('enrollment_requests');
  app.use('/api/portal', (_, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  app.get('/api/portal/dashboard', async (req, res) => {
    const owner = await member(req, currentUser);
    const [profiles, courses] = await Promise.all([
      children.find({ ownerId: owner._id }, { projection: { name: 1, age: 1 } }).sort({ createdAt: 1 }).toArray(),
      enrollments.find({ ownerId: owner._id }, { projection: {
        course: 1, courseTitle: 1, studentId: 1, student_name: 1, mode: 1, status: 1,
        feeDue: 1, feePaid: 1, progress: 1, result: 1, learningWork: 1, batchId: 1, createdAt: 1,
      } }).sort({ createdAt: -1 }).toArray(),
    ]);
    const batchIds = courses.map(course => course.batchId).filter(Boolean);
    const batches = batchIds.length ? await db.collection('course_batches').find({ _id: { $in: batchIds } }, {
      projection: { name: 1, mode: 1, schedule: 1, location: 1, meetingLink: 1, status: 1 },
    }).toArray() : [];
    for (const course of courses) {
      const batch = batches.find(row => course.batchId && row._id.equals(course.batchId));
      if (!batch) continue;
      // The class link is shared only after the academy confirms the enrolment.
      const { meetingLink, ...details } = batch;
      course.batch = course.status === 'confirmed' ? batch : { ...details, linkPending: Boolean(meetingLink) };
    }
    const ownCourses = courses.filter(course => !course.studentId);
    const [classwork, submissions] = ownCourses.length ? await Promise.all([
      db.collection('classroom_items').find({
        course: { $in: ownCourses.map(course => course.course) }, published: true,
      }, { projection: { course: 1, type: 1, title: 1, date: 1 } }).toArray(),
      db.collection('classroom_submissions').find({
        enrollmentId: { $in: ownCourses.map(course => course._id) },
      }, { projection: { enrollmentId: 1, itemId: 1, grade: 1, maxPoints: 1 } }).toArray(),
    ]) : [[], []];
    res.json({ user: { name: owner.name, email: owner.email }, profiles, courses, classwork, submissions });
  });

  app.post('/api/portal/children', async (req, res) => {
    const owner = await member(req, currentUser);
    const data = childFields(req.body);
    const result = await children.insertOne({ ...data, ownerId: owner._id, createdAt: new Date() });
    res.status(201).json({ profile: { _id: result.insertedId, ...data } });
  });

  app.patch('/api/portal/children/:id', async (req, res) => {
    const owner = await member(req, currentUser);
    const childId = id(req.params.id);
    if (!childId) throw failure(404, 'Child profile not found.');
    const data = childFields(req.body);
    const result = await children.updateOne({ _id: childId, ownerId: owner._id }, { $set: data });
    if (!result.matchedCount) throw failure(404, 'Child profile not found.');
    res.json({ profile: { _id: childId, ...data } });
  });

  app.patch('/api/admin/enrollments/:id/academics', async (req, res) => {
    const enrollmentId = id(req.params.id);
    if (!enrollmentId) throw failure(404, 'Enrolment not found.');
    const feeDue = req.body?.feeDue === null ? null : number(req.body?.feeDue, 0, 10_000_000, 'Enter a valid fee amount.');
    const feePaid = number(req.body?.feePaid, 0, feeDue ?? 0, 'Paid amount must be between zero and the fee.');
    const fields = { feeDue, feePaid };
    if (Object.hasOwn(req.body, 'progress')) {
      fields.progress = number(req.body.progress, 0, 100, 'Progress must be between 0 and 100.');
      if (!Number.isInteger(fields.progress)) throw badRequest('Progress must be a whole percentage.');
    }
    if (Object.hasOwn(req.body, 'result')) fields.result = courseResult(req.body.result);
    const update = { $set: { ...fields, updatedAt: new Date() } };
    if ('progress' in fields || 'result' in fields) update.$inc = { learningRevision: 1 };
    const saved = await enrollments.updateOne({ _id: enrollmentId }, update);
    if (!saved.matchedCount) throw failure(404, 'Enrolment not found.');
    res.json({ academics: fields });
  });
}

export async function indexPortal(db) {
  await Promise.all([
    db.collection('learner_profiles').createIndex({ ownerId: 1, createdAt: 1 }),
    db.collection('enrollment_requests').createIndex({ ownerId: 1, createdAt: -1 }),
    db.collection('enrollment_requests').createIndex({ course: 1, createdAt: -1 }),
    db.collection('enrollment_requests').createIndex({ enrollmentKey: 1 }, { unique: true, sparse: true }),
  ]);
}
