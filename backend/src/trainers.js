import { ObjectId } from 'mongodb';
import { passwordRecord } from './auth.js';
import { badRequest, emailAddress } from './validation.js';
import { batchDetails } from './batches.js';

const failure = (status, message) => Object.assign(new Error(message), { status });
const objectId = value => typeof value === 'string' && /^[a-f\d]{24}$/i.test(value) ? new ObjectId(value) : null;
const workTypes = new Set(['assignment', 'task', 'project', 'test']);
const workStatuses = new Set(['assigned', 'in progress', 'completed']);
const academyTrainerTitles = new Map([
  ['ayesha', 'Miss'], ['fatima', 'Miss'], ['sana', 'Miss'],
  ['bilal', 'Sir'], ['hamza', 'Sir'], ['usman', 'Sir'],
]);

export function trainerGreeting({ name, honorific }) {
  const words = name.trim().split(/\s+/);
  const prefix = words[0].replace(/\.$/, '').toLowerCase();
  const explicitTitle = prefix === 'sir' ? 'Sir' : prefix === 'miss' ? 'Miss' : '';
  const firstName = (explicitTitle ? words[1] : words[0]) || '';
  const title = explicitTitle || academyTrainerTitles.get(firstName.toLowerCase()) ||
    (honorific === 'Sir' || honorific === 'Miss' ? honorific : '');
  return [firstName && title, firstName].filter(Boolean).join(' ');
}

function workEntries(entries) {
  if (!Array.isArray(entries) || entries.length > 20) throw badRequest('Enter up to 20 learning items.');
  return entries.map(entry => {
    const { type, status, score, total } = entry ?? {};
    const title = typeof entry?.title === 'string' ? entry.title.trim() : '';
    if (!workTypes.has(type) || !workStatuses.has(status) || !title || title.length > 120) {
      throw badRequest('Enter a title, type and status for each learning item.');
    }
    if (score == null && total == null) return { type, title, status };
    if (!Number.isFinite(score) || !Number.isFinite(total) || total < 1 || total > 10_000 || score < 0 || score > total) {
      throw badRequest('Enter valid marks for each graded item.');
    }
    return { type, title, status, score, total };
  });
}

export function courseResult(result) {
  if (result == null) return null;
  const { score, total } = result;
  const notes = typeof result.notes === 'string' ? result.notes.trim() : '';
  if (!Number.isFinite(score) || !Number.isFinite(total) || total < 1 || total > 10_000 || score < 0 || score > total || notes.length > 2000) {
    throw badRequest('Enter valid result marks and notes.');
  }
  return { score, total, notes };
}

export function attachTrainers(app, db, currentUser) {
  const users = db.collection('users');
  const courses = db.collection('site_content');
  const assignments = db.collection('trainer_courses');
  const enrollments = db.collection('enrollment_requests');
  const courseTitle = { 'record.id': 1, 'record.title': 1 };

  // These routes run after the existing /api/admin authorization middleware.
  app.get('/api/admin/trainers', async (_, res) => {
    const [trainers, catalogue, assigned, profiles] = await Promise.all([
      users.find({ role: 'trainer' }, { projection: { name: 1, email: 1, mustChangePassword: 1 } }).sort({ name: 1 }).toArray(),
      courses.find({ group: 'courses' }, { projection: { ...courseTitle, 'record.instructorProfile': 1, 'record.instructor': 1 } }).sort({ order: 1 }).toArray(),
      assignments.find({}, { projection: { trainerId: 1 } }).toArray(),
      courses.find({ group: 'instructors' }, { projection: { 'record.id': 1, 'record.name': 1, published: 1 } }).sort({ order: 1 }).toArray(),
    ]);
    res.json({ trainers, courses: catalogue.map(item => item.record), assignments: assigned, profiles });
  });

  app.post('/api/admin/trainers', async (req, res) => {
    const email = emailAddress(req.body?.email);
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    if (!name || name.length > 120) throw badRequest('Enter a trainer name.');
    const credentials = await passwordRecord(req.body?.password);
    try {
      const { insertedId } = await users.insertOne({ name, email, ...credentials, role: 'trainer', mustChangePassword: true, createdAt: new Date() });
      res.status(201).json({ trainer: { _id: insertedId, name, email, mustChangePassword: true } });
    } catch (error) {
      if (error.code === 11000) throw failure(409, 'An account already exists for this email.');
      throw error;
    }
  });

  app.patch('/api/admin/trainers/:id/password', async (req, res) => {
    const trainerId = objectId(req.params.id);
    if (!trainerId) throw failure(404, 'Trainer not found.');
    const credentials = await passwordRecord(req.body?.password);
    const result = await users.updateOne({ _id: trainerId, role: 'trainer' }, {
      $set: { ...credentials, mustChangePassword: true },
      $inc: { passwordVersion: 1 },
      $unset: { resetCode: '', resetGrant: '', resetHash: '', resetExpiresAt: '' },
    });
    if (!result.matchedCount) throw failure(404, 'Trainer not found.');
    res.json({ ok: true });
  });

  app.put('/api/admin/trainer-courses/:course', async (req, res) => {
    const course = req.params.course;
    if (!await courses.findOne({ _id: 'courses/' + course, group: 'courses' }, { projection: { _id: 1 } })) {
      throw failure(404, 'Course not found.');
    }
    if (req.body?.trainerId === null) {
      await assignments.deleteOne({ _id: course });
      return res.json({ trainerId: null });
    }
    const trainerId = objectId(req.body?.trainerId);
    if (!trainerId || !await users.findOne({ _id: trainerId, role: 'trainer' }, { projection: { _id: 1 } })) {
      throw badRequest('Select a valid trainer.');
    }
    await assignments.updateOne({ _id: course }, { $set: { trainerId } }, { upsert: true });
    res.json({ trainerId });
  });

  app.use('/api/trainer', async (req, res, next) => {
    const trainer = await currentUser(req, 'trainer');
    if (!trainer) throw failure(401, 'Sign in to your trainer account.');
    res.locals.trainer = trainer;
    res.set('Cache-Control', 'no-store');
    next();
  });

  async function assignedCourses(trainerId) {
    return (await assignments.find({ trainerId }, { projection: { _id: 1 } }).toArray()).map(item => item._id);
  }

  async function dashboard(trainer) {
    const assigned = await assignedCourses(trainer._id);
    const [catalogue, students, batches] = await Promise.all([
      courses.find({ group: 'courses', 'record.id': { $in: assigned } }, { projection: courseTitle }).sort({ order: 1 }).toArray(),
      enrollments.aggregate([
        { $match: { course: { $in: assigned } } },
        { $sort: { createdAt: -1 } },
        { $project: {
          course: 1, student_name: 1, mode: { $ifNull: ['$mode', 'Onsite'] }, progress: 1, result: 1, learningWork: 1, learningRevision: 1, status: 1, batchId: 1, createdAt: 1,
          feeStatus: { $cond: [
            { $and: [
              { $isNumber: '$feeDue' },
              { $gte: [{ $ifNull: ['$feePaid', 0] }, '$feeDue'] },
            ] },
            'Paid', 'Pending',
          ] },
        } },
      ]).toArray(),
      db.collection('course_batches').find({ course: { $in: assigned } }).sort({ createdAt: -1 }).toArray(),
    ]);
    return { trainer: { name: trainer.name }, courses: catalogue.map(item => item.record), students, batches };
  }

  app.get('/api/trainer/dashboard', async (_, res) => {
    const trainer = res.locals.trainer;
    res.json(trainer.mustChangePassword ? {
      mustChangePassword: true, greeting: trainerGreeting(trainer),
    } : await dashboard(trainer));
  });

  // Trainers keep the class schedule, online class link or campus room of their own batches up to date.
  app.patch('/api/trainer/batches/:id', async (req, res) => {
    const trainer = res.locals.trainer;
    if (trainer.mustChangePassword) throw failure(403, 'Change your temporary password first.');
    const _id = objectId(req.params.id);
    const batches = db.collection('course_batches');
    const batch = _id && await batches.findOne({ _id, course: { $in: await assignedCourses(trainer._id) } });
    if (!batch) throw failure(404, 'Batch not found.');
    const saved = await batches.findOneAndUpdate({ _id }, {
      $set: { ...batchDetails({ ...batch, ...req.body }, batch.mode || 'Onsite'), updatedAt: new Date() },
    }, { returnDocument: 'after' });
    res.json({ batch: saved });
  });

  app.get('/api/admin/trainers/:id/dashboard', async (req, res) => {
    const trainerId = objectId(req.params.id);
    const trainer = trainerId && await users.findOne({ _id: trainerId, role: 'trainer' }, { projection: { name: 1 } });
    if (!trainer) throw failure(404, 'Trainer not found.');
    res.json(await dashboard(trainer));
  });

  app.patch(['/api/trainer/enrollments/:id/learning', '/api/admin/enrollments/:id/learning'], async (req, res) => {
    const trainer = res.locals.trainer;
    if (trainer?.mustChangePassword) throw failure(403, 'Change your temporary password first.');
    const enrollmentId = objectId(req.params.id);
    const scope = trainer ? { course: { $in: await assignedCourses(trainer._id) } } : {};
    if (!enrollmentId) throw failure(404, 'Enrolment not found.');
    const { progress, revision } = req.body ?? {};
    if (!Number.isInteger(progress) || progress < 0 || progress > 100 || !Number.isInteger(revision) || revision < 0) {
      throw badRequest('Enter a valid progress percentage and revision.');
    }
    const learningWork = workEntries(req.body.learningWork);
    const result = courseResult(req.body.result);
    const match = { _id: enrollmentId, ...scope };
    const saved = await enrollments.findOneAndUpdate({
      ...match,
      learningRevision: revision ? revision : { $in: [null, 0] },
    }, {
      $set: { learningWork, progress, result, updatedAt: new Date() },
      $inc: { learningRevision: 1 },
    }, { returnDocument: 'after', projection: { learningWork: 1, progress: 1, result: 1, learningRevision: 1 } });
    if (!saved) {
      if (!await enrollments.findOne(match, { projection: { _id: 1 } })) throw failure(404, 'Enrolment not found.');
      throw failure(409, 'This record changed. Reload it before saving.');
    }
    res.json({ learning: saved });
  });
}
