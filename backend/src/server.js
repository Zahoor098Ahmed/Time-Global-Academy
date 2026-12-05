import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { MongoClient } from 'mongodb';
import { attachAuth } from './auth.js';
import { validateSubmission } from './validation.js';

const port = Number(process.env.PORT || 4000);
const frontendOrigin = new URL(process.env.FRONTEND_ORIGIN || 'http://localhost:5173').origin;
const mongo = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', { serverSelectionTimeoutMS: 5000 });
const db = mongo.db(process.env.MONGODB_DATABASE || 'time_global_academy');
const app = express();

if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY));
app.use(helmet());
app.use(cors({ origin: frontendOrigin, credentials: true }));
app.use(express.json({ limit: '32kb' }));
app.use('/api', (req, res, next) => {
  const origin = req.get('origin');
  if (req.method === 'POST' && origin && origin !== frontendOrigin) return res.status(403).json({ error: 'Origin not allowed.' });
  next();
});

app.get('/api/health', async (_, res) => {
  await db.command({ ping: 1 });
  res.json({ status: 'ok', database: 'connected' });
});

function limiter(limit) {
  return rateLimit({
    windowMs: 15 * 60 * 1000, limit, standardHeaders: 'draft-8', legacyHeaders: false,
    message: { error: 'Too many attempts. Please try again shortly.' },
  });
}

app.use('/api/forms', limiter(30));
app.post('/api/forms/:kind', async (req, res) => {
  const { kind } = req.params;
  const data = validateSubmission(kind, req.body);
  if (kind === 'newsletter') {
    await db.collection('newsletter').updateOne({ _id: data.email }, { $setOnInsert: { email: data.email, createdAt: new Date() } }, { upsert: true });
  } else {
    await db.collection(kind + '_requests').insertOne({ ...data, createdAt: new Date(), status: 'new' });
  }
  res.status(201).json({ ok: true });
});

for (const route of ['login', 'register', 'forgot-password', 'reset-password', 'verify-registration', 'resend-registration', 'google']) {
  app.use('/api/auth/' + route, limiter(15));
}
attachAuth(app, db, frontendOrigin);

app.use((_, res) => res.status(404).json({ error: 'Endpoint not found.' }));
app.use((error, _req, res, _next) => {
  const status = error.status >= 400 && error.status < 500 ? error.status : error.status === 503 ? 503 : 500;
  if (status === 500) console.error('Request failed:', error.name, error.code || '');
  res.status(status).json({ error: status === 500 ? 'Something went wrong. Please try again.' : error.type === 'entity.parse.failed' ? 'Send valid JSON.' : error.message });
});

try {
  await mongo.connect();
  await Promise.all([
    db.collection('users').createIndex({ email: 1 }, { unique: true }),
    db.collection('sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection('pending_registrations').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ]);
  const server = app.listen(port, async error => {
    if (error) {
      console.error('Unable to start the API:', error.code || error.message);
      await mongo.close();
      process.exitCode = 1;
      return;
    }
    console.log('Academy API listening on port ' + port);
  });
  function shutdown() {
    server.close(async () => { await mongo.close(); process.exit(0); });
  }
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
} catch (error) {
  console.error('Unable to connect to MongoDB:', error.name);
  await mongo.close();
  process.exitCode = 1;
}
