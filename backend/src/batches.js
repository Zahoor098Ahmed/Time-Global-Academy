import { ObjectId } from 'mongodb';
import { badRequest, classModes, httpsLink, modeLabel, offersMode } from './validation.js';

const batchId = value => typeof value === 'string' && /^[a-f0-9]{24}$/i.test(value) ? new ObjectId(value) : null;
const missing = message => Object.assign(new Error(message), { status: 404 });
const conflict = mode => Object.assign(new Error('That course already has a current ' + (mode === 'Online' ? 'online' : 'in-person') + ' batch. Close it first.'), { status: 409 });

function text(value, max, label) {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string' || value.trim().length > max) throw badRequest('Enter a valid ' + label + '.');
  return value.trim();
}

// Class details a batch shares with its students. Online batches carry a class link; in-person batches a campus room.
export function batchDetails(body, mode) {
  const details = { schedule: text(body?.schedule, 160, 'class schedule') };
  if (mode === 'Online') {
    details.meetingLink = httpsLink(body?.meetingLink, 'online class link');
    details.location = '';
  } else {
    details.location = text(body?.location, 200, 'campus room or address');
    details.meetingLink = '';
  }
  return details;
}

export async function indexBatches(db) {
  const batches = db.collection('course_batches');
  // Batches created before online classes ran at the campus.
  await batches.updateMany({ mode: { $exists: false } }, { $set: { mode: 'Onsite' } });
  try {
    await batches.dropIndex('one_current_batch_per_course');
  } catch (error) {
    if (error.codeName !== 'IndexNotFound' && error.code !== 27 && error.codeName !== 'NamespaceNotFound' && error.code !== 26) throw error;
  }
  await batches.createIndex({ course: 1, mode: 1 }, {
    unique: true, partialFilterExpression: { status: 'current' }, name: 'one_current_batch_per_course_mode',
  });
}

export function attachBatches(app, db) {
  const batches = db.collection('course_batches');
  const courses = db.collection('site_content');
  const enrolments = db.collection('enrollment_requests');

  app.get('/api/admin/batches', async (_, res) => {
    const [records, catalogue] = await Promise.all([
      batches.find().sort({ createdAt: -1 }).toArray(),
      courses.find({ group: 'courses' }, { projection: { 'record.id': 1, 'record.title': 1, 'record.mode': 1 } }).sort({ order: 1 }).toArray(),
    ]);
    res.json({ batches: records, courses: catalogue.map(item => item.record) });
  });

  app.post('/api/admin/batches', async (req, res) => {
    const { course, status, mode } = req.body ?? {};
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    if (!name || name.length > 120 || typeof course !== 'string' || !['current', 'completed'].includes(status) || !classModes.includes(mode)) {
      throw badRequest('Enter a batch name, course, class format and status.');
    }
    const record = await courses.findOne({ _id: 'courses/' + course }, { projection: { 'record.mode': 1 } });
    if (!record) throw missing('Course not found.');
    if (!offersMode(record.record.mode, mode)) {
      throw badRequest('This course runs ' + modeLabel(record.record.mode || 'Onsite') + ' only. Change the course format first.');
    }
    const now = new Date();
    const batch = { course, name, mode, ...batchDetails(req.body, mode), status, createdAt: now, ...(status === 'completed' ? { endedAt: now } : {}) };
    try {
      const { insertedId } = await batches.insertOne(batch);
      res.status(201).json({ batch: { ...batch, _id: insertedId } });
    } catch (error) {
      if (error.code === 11000) throw conflict(mode);
      throw error;
    }
  });

  app.patch('/api/admin/batches/:id', async (req, res) => {
    const _id = batchId(req.params.id);
    const existing = _id && await batches.findOne({ _id }, { projection: { mode: 1, schedule: 1, location: 1, meetingLink: 1 } });
    if (!existing) throw missing('Batch not found.');
    const { status } = req.body ?? {};
    if (status !== undefined && !['current', 'completed'].includes(status)) throw badRequest('Choose a batch status.');
    const hasDetails = ['schedule', 'location', 'meetingLink'].some(key => Object.hasOwn(req.body ?? {}, key));
    if (status === undefined && !hasDetails) throw badRequest('Nothing to update.');
    const update = { $set: { ...(hasDetails ? batchDetails({ ...existing, ...req.body }, existing.mode) : {}), updatedAt: new Date() } };
    if (status === 'completed') update.$set = { ...update.$set, status, endedAt: new Date() };
    if (status === 'current') {
      update.$set.status = status;
      update.$unset = { endedAt: '' };
    }
    try {
      const batch = await batches.findOneAndUpdate({ _id }, update, { returnDocument: 'after' });
      if (!batch) throw missing('Batch not found.');
      res.json({ batch });
    } catch (error) {
      if (error.code === 11000) throw conflict(existing.mode);
      throw error;
    }
  });

  app.patch('/api/admin/enrollments/:id/batch', async (req, res) => {
    const _id = batchId(req.params.id);
    const enrollment = _id && await enrolments.findOne({ _id }, { projection: { course: 1, mode: 1 } });
    if (!enrollment) throw missing('Enrolment not found.');
    const selected = req.body?.batchId === null ? null : batchId(req.body?.batchId);
    if (req.body?.batchId !== null && (!selected || !await batches.findOne({
      _id: selected, course: enrollment.course, mode: enrollment.mode || 'Onsite',
    }, { projection: { _id: 1 } }))) {
      throw badRequest('Select a batch for this enrolment’s course and class format.');
    }
    await enrolments.updateOne({ _id }, { $set: { batchId: selected } });
    res.json({ batchId: selected });
  });

  // Moving a student between online and in-person classes also moves them to that format's current batch.
  app.patch('/api/admin/enrollments/:id/mode', async (req, res) => {
    const _id = batchId(req.params.id);
    const enrollment = _id && await enrolments.findOne({ _id }, { projection: { course: 1 } });
    if (!enrollment) throw missing('Enrolment not found.');
    const { mode } = req.body ?? {};
    if (!classModes.includes(mode)) throw badRequest('Choose online or in person.');
    const course = await courses.findOne({ _id: 'courses/' + enrollment.course }, { projection: { 'record.mode': 1 } });
    if (course && !offersMode(course.record.mode, mode)) {
      throw badRequest('This course runs ' + modeLabel(course.record.mode || 'Onsite') + ' only.');
    }
    const batch = await batches.findOne({ course: enrollment.course, mode, status: 'current' }, { projection: { _id: 1 } });
    const fields = { mode, batchId: batch?._id || null };
    await enrolments.updateOne({ _id }, { $set: { ...fields, updatedAt: new Date() } });
    res.json(fields);
  });
}
