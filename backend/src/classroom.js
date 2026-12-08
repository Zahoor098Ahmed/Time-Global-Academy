import { ObjectId } from 'mongodb';
import { badRequest } from './validation.js';

const types = new Set(['announcement', 'lesson', 'assignment', 'project', 'quiz']);
const assessable = new Set(['assignment', 'project', 'quiz']);
const attendanceStatuses = new Set(['present', 'absent', 'late', 'excused']);
const failure = (status, message) => Object.assign(new Error(message), { status });
const objectId = value => typeof value === 'string' && /^[a-f\d]{24}$/i.test(value) ? new ObjectId(value) : null;
const dateInKarachi = () => new Date(Date.now() + 5 * 3600_000).toISOString().slice(0, 10);

function text(value, max, label, required = false) {
  if (typeof value !== 'string' || value.trim().length > max || (required && !value.trim())) {
    throw badRequest('Enter a valid ' + label + '.');
  }
  return value.trim();
}

function calendarDate(value) {
  const parsed = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value) : null;
  if (!parsed || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw badRequest('Enter a valid date.');
  }
  return value;
}

function link(value) {
  if (!value) return '';
  const input = text(value, 1000, 'HTTPS link');
  let url;
  try { url = new URL(input); } catch { throw badRequest('Enter an HTTPS link.'); }
  if (url.protocol !== 'https:' || url.username || url.password) throw badRequest('Enter an HTTPS link.');
  return url.href;
}

export async function indexClassroom(db) {
  await Promise.all([
    db.collection('classroom_items').createIndex({ course: 1, createdAt: -1 }),
    db.collection('classroom_submissions').createIndex({ course: 1, submittedAt: -1 }),
    db.collection('classroom_submissions').createIndex({ enrollmentId: 1, submittedAt: -1 }),
    db.collection('classroom_attendance').createIndex({ course: 1, date: -1 }),
    db.collection('classroom_attendance').createIndex({ enrollmentId: 1, date: -1 }),
  ]);
}

export function attachClassroom(app, db, currentUser) {
  const items = db.collection('classroom_items');
  const submissions = db.collection('classroom_submissions');
  const attendance = db.collection('classroom_attendance');
  const enrolments = db.collection('enrollment_requests');

  async function trainerCourse(req, res) {
    const trainer = res.locals.trainer;
    if (!trainer || trainer.mustChangePassword) throw failure(403, 'Trainer access is unavailable.');
    if (!await db.collection('trainer_courses').findOne({ _id: req.params.course, trainerId: trainer._id })) {
      throw failure(404, 'This classroom is not assigned to you.');
    }
    return req.params.course;
  }

  async function studentEnrolment(req) {
    const student = await currentUser(req);
    if (!student) throw failure(401, 'Sign in to open your classroom.');
    const _id = objectId(req.params.enrollment);
    const result = _id && await enrolments.findOne({ _id, ownerId: student._id, studentId: null }, { projection: { course: 1, status: 1 } });
    if (!result) throw failure(404, 'Classroom enrolment not found.');
    return result;
  }

  async function classroom(course) {
    const [materials, work, records, roster] = await Promise.all([
      items.find({ course }).sort({ createdAt: -1 }).toArray(),
      submissions.find({ course }).sort({ submittedAt: -1 }).toArray(),
      attendance.find({ course }).sort({ date: -1 }).toArray(),
      enrolments.find({ course }, { projection: { student_name: 1, status: 1, mode: 1, batchId: 1 } }).sort({ student_name: 1 }).toArray(),
    ]);
    return { items: materials, submissions: work, attendance: records, roster };
  }

  app.get('/api/trainer/classrooms/:course', async (req, res) => {
    res.json(await classroom(await trainerCourse(req, res)));
  });
  app.get('/api/admin/trainers/:id/classrooms/:course', async (req, res) => {
    const trainerId = objectId(req.params.id);
    if (!trainerId || !await db.collection('trainer_courses').findOne({ _id: req.params.course, trainerId })) {
      throw failure(404, 'Trainer classroom not found.');
    }
    res.json(await classroom(req.params.course));
  });

  app.post('/api/trainer/classrooms/:course/items', async (req, res) => {
    const course = await trainerCourse(req, res);
    const body = req.body ?? {};
    if (!types.has(body.type)) throw badRequest('Choose a classroom item type.');
    const maxPoints = assessable.has(body.type) ? body.maxPoints : null;
    if (assessable.has(body.type) && (!Number.isInteger(maxPoints) || maxPoints < 1 || maxPoints > 1000)) {
      throw badRequest('Enter total marks from 1 to 1000.');
    }
    const item = { course, type: body.type, maxPoints, ...itemFields(body), createdAt: new Date() };
    const { insertedId } = await items.insertOne(item);
    res.status(201).json({ item: { ...item, _id: insertedId } });
  });

  function itemFields(body) {
    if (typeof body.published !== 'boolean') throw badRequest('Choose whether to publish this item.');
    return {
      title: text(body.title, 140, 'title', true),
      body: text(body.body ?? '', 5000, 'description'),
      url: link(body.url),
      date: body.date ? calendarDate(body.date) : '',
      published: body.published,
    };
  }

  app.patch('/api/trainer/classrooms/:course/items/:id', async (req, res) => {
    const course = await trainerCourse(req, res);
    const _id = objectId(req.params.id);
    const item = _id && await items.findOneAndUpdate({ _id, course }, {
      $set: { ...itemFields(req.body ?? {}), updatedAt: new Date() },
    }, { returnDocument: 'after' });
    if (!item) throw failure(404, 'Classroom item not found.');
    res.json({ item });
  });

  app.put('/api/trainer/classrooms/:course/attendance/:date/:enrollment', async (req, res) => {
    const course = await trainerCourse(req, res);
    const date = calendarDate(req.params.date);
    const enrollmentId = objectId(req.params.enrollment);
    if (!enrollmentId || !await enrolments.findOne({ _id: enrollmentId, course }, { projection: { _id: 1 } })) {
      throw failure(404, 'Classroom enrolment not found.');
    }
    const status = req.body?.status;
    if (!attendanceStatuses.has(status)) throw badRequest('Choose an attendance status.');
    const record = { _id: enrollmentId + ':' + date, course, enrollmentId, date, status };
    const { _id, ...fields } = record;
    await attendance.updateOne({ _id }, { $set: fields }, { upsert: true });
    res.json({ record });
  });

  app.patch('/api/trainer/classrooms/:course/submissions/:id/grade', async (req, res) => {
    const course = await trainerCourse(req, res);
    const { score } = req.body ?? {};
    const submitted = await submissions.findOne({ _id: req.params.id, course });
    if (!submitted) throw failure(404, 'Submission not found.');
    if (!Number.isFinite(score) || score < 0 || score > submitted.maxPoints) throw badRequest('Enter marks within the assignment total.');
    const grade = { score, feedback: text(req.body.feedback ?? '', 3000, 'feedback'), gradedAt: new Date() };
    const saved = await submissions.findOneAndUpdate({ _id: submitted._id, course, submittedAt: submitted.submittedAt }, {
      $set: { grade },
    }, { returnDocument: 'after' });
    if (!saved) throw failure(409, 'This submission changed. Reload it before grading.');
    res.json({ submission: saved });
  });

  app.get('/api/portal/classrooms/:enrollment', async (req, res) => {
    const enrollment = await studentEnrolment(req);
    const [published, work, records] = await Promise.all([
      items.find({ course: enrollment.course, published: true }).sort({ createdAt: -1 }).toArray(),
      submissions.find({ enrollmentId: enrollment._id }).toArray(),
      attendance.find({ enrollmentId: enrollment._id }).sort({ date: -1 }).toArray(),
    ]);
    res.json({ items: published, submissions: work, attendance: records });
  });

  app.put('/api/portal/classrooms/:enrollment/submissions/:item', async (req, res) => {
    const enrollment = await studentEnrolment(req);
    const itemId = objectId(req.params.item);
    const item = itemId && await items.findOne({ _id: itemId, course: enrollment.course, published: true });
    if (!item || !assessable.has(item.type)) throw failure(404, 'Assignment not available.');
    const body = text(req.body?.body ?? '', 6000, 'response');
    const url = link(req.body?.url);
    if (!body && !url) throw badRequest('Enter a response or a link to your work.');
    const _id = enrollment._id + ':' + itemId;
    try {
      const submission = await submissions.findOneAndUpdate({ _id, grade: { $exists: false } }, {
        $set: { body, url, submittedAt: new Date(), late: Boolean(item.date && item.date < dateInKarachi()) },
        $setOnInsert: { course: enrollment.course, enrollmentId: enrollment._id, itemId, maxPoints: item.maxPoints },
      }, { upsert: true, returnDocument: 'after' });
      res.json({ submission });
    } catch (error) {
      if (error.code === 11000) throw failure(409, 'This submission has already been graded.');
      throw error;
    }
  });
}
