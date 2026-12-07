import { ObjectId } from 'mongodb';
import { badRequest } from './validation.js';

const batchId = value => typeof value === 'string' && /^[a-f0-9]{24}$/i.test(value) ? new ObjectId(value) : null;
const missing = message => Object.assign(new Error(message), { status: 404 });
const conflict = () => Object.assign(new Error('That course already has a current batch. Close it first.'), { status: 409 });

export async function indexBatches(db) {
  await db.collection('course_batches').createIndex({ course: 1 }, {
    unique: true, partialFilterExpression: { status: 'current' }, name: 'one_current_batch_per_course',
  });
}

export function attachBatches(app, db) {
  const batches = db.collection('course_batches');
  const courses = db.collection('site_content');
  const enrolments = db.collection('enrollment_requests');

  app.get('/api/admin/batches', async (_, res) => {
    const [records, catalogue] = await Promise.all([
      batches.find().sort({ createdAt: -1 }).toArray(),
      courses.find({ group: 'courses' }, { projection: { 'record.id': 1, 'record.title': 1 } }).sort({ order: 1 }).toArray(),
    ]);
    res.json({ batches: records, courses: catalogue.map(item => item.record) });
  });

  app.post('/api/admin/batches', async (req, res) => {
    const { course, status } = req.body ?? {};
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    if (!name || name.length > 120 || typeof course !== 'string' || !['current', 'completed'].includes(status)) {
      throw badRequest('Enter a batch name, course and status.');
    }
    if (!await courses.findOne({ _id: 'courses/' + course }, { projection: { _id: 1 } })) throw missing('Course not found.');
    const now = new Date();
    const batch = { course, name, status, createdAt: now, ...(status === 'completed' ? { endedAt: now } : {}) };
    try {
      const { insertedId } = await batches.insertOne(batch);
      res.status(201).json({ batch: { ...batch, _id: insertedId } });
    } catch (error) {
      if (error.code === 11000) throw conflict();
      throw error;
    }
  });

  app.patch('/api/admin/batches/:id', async (req, res) => {
    const _id = batchId(req.params.id);
    if (!_id) throw missing('Batch not found.');
    const { status } = req.body ?? {};
    if (!['current', 'completed'].includes(status)) throw badRequest('Choose a batch status.');
    try {
      const update = status === 'completed'
        ? { $set: { status, endedAt: new Date() } }
        : { $set: { status }, $unset: { endedAt: '' } };
      const batch = await batches.findOneAndUpdate({ _id }, update, { returnDocument: 'after' });
      if (!batch) throw missing('Batch not found.');
      res.json({ batch });
    } catch (error) {
      if (error.code === 11000) throw conflict();
      throw error;
    }
  });

  app.patch('/api/admin/enrollments/:id/batch', async (req, res) => {
    const _id = batchId(req.params.id);
    const enrollment = _id && await enrolments.findOne({ _id }, { projection: { course: 1 } });
    if (!enrollment) throw missing('Enrolment not found.');
    const selected = req.body?.batchId === null ? null : batchId(req.body?.batchId);
    if (req.body?.batchId !== null && (!selected || !await batches.findOne({ _id: selected, course: enrollment.course }, { projection: { _id: 1 } }))) {
      throw badRequest('Select a batch for this enrolment’s course.');
    }
    await enrolments.updateOne({ _id }, { $set: { batchId: selected } });
    res.json({ batchId: selected });
  });
}
