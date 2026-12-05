import { createHash, randomBytes, randomInt, scrypt as deriveKey, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { ObjectId } from 'mongodb';
import nodemailer from 'nodemailer';
import { badRequest, emailAddress } from './validation.js';

const scrypt = promisify(deriveKey);
const hash = value => createHash('sha256').update(value).digest('hex');
const freshToken = () => randomBytes(32).toString('base64url');
const sessionAge = 7 * 24 * 60 * 60 * 1000;
const invalidLogin = () => Object.assign(new Error('Invalid email or password.'), { status: 401 });

function cookieValue(req, name) {
  return req.headers.cookie?.split(';').map(part => part.trim()).find(part => part.startsWith(name + '='))?.slice(name.length + 1);
}

async function passwordRecord(password) {
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
    throw badRequest('Use a password with 8 to 128 characters.');
  }
  const salt = randomBytes(16).toString('hex');
  return { salt, passwordHash: (await scrypt(password, salt, 64)).toString('hex') };
}

export function attachAuth(app, database, frontendOrigin) {
  const users = database.collection('users');
  const sessions = database.collection('sessions');
  const registrations = database.collection('pending_registrations');
  const cookie = { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' };
  const googleId = process.env.GOOGLE_CLIENT_ID;
  const googleSecret = process.env.GOOGLE_CLIENT_SECRET;
  const googleCallback = process.env.GOOGLE_REDIRECT_URI;
  const googleEnabled = Boolean(googleId && googleSecret && googleCallback);
  const mailer = process.env.SMTP_URL && process.env.MAIL_FROM ? nodemailer.createTransport(process.env.SMTP_URL) : null;

  async function startSession(res, userId) {
    const token = freshToken();
    await sessions.insertOne({ _id: hash(token), userId, expiresAt: new Date(Date.now() + sessionAge) });
    res.cookie('tga_session', token, { ...cookie, maxAge: sessionAge });
  }

  app.get('/api/auth/config', (_, res) => res.json({ google: googleEnabled, passwordReset: Boolean(mailer) }));

  async function createUser(res, record) {
    const { email, name, salt, passwordHash } = record;
    const user = { _id: new ObjectId(), email, name, salt, passwordHash, createdAt: new Date() };
    try {
      await users.insertOne(user);
    } catch (error) {
      if (error.code === 11000) throw Object.assign(new Error('An account already exists for this email.'), { status: 409 });
      throw error;
    }
    await startSession(res, user._id);
    res.status(201).json({ user: { name, email } });
  }

  async function sendRegistrationCode(challenge, record) {
    const code = String(randomInt(100000, 1000000));
    await registrations.updateOne({ _id: challenge }, { $set: {
      ...record, codeHash: hash(challenge + code), expiresAt: new Date(Date.now() + 10 * 60 * 1000),
      attempts: 0, sentAt: new Date(),
    } }, { upsert: true });
    await mailer.sendMail({
      from: process.env.MAIL_FROM, to: record.email,
      subject: 'Verify your Time Global Academy account',
      text: 'Your verification code is ' + code + '. It expires in 10 minutes.',
    });
  }

  app.post('/api/auth/register', async (req, res) => {
    const email = emailAddress(req.body?.email);
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    if (!name || name.length > 120) throw badRequest('Enter your name.');
    const credentials = await passwordRecord(req.body?.password);
    const record = { email, name, ...credentials };
    if (!mailer) return createUser(res, record);
    if (await users.findOne({ email }, { projection: { _id: 1 } })) {
      throw Object.assign(new Error('An account already exists for this email.'), { status: 409 });
    }
    const challenge = freshToken();
    await sendRegistrationCode(challenge, record);
    res.status(202).json({ challenge });
  });

  app.post('/api/auth/verify-registration', async (req, res) => {
    const { challenge, code } = req.body || {};
    if (typeof challenge !== 'string' || !/^[\w-]{43}$/.test(challenge) || typeof code !== 'string' || !/^\d{6}$/.test(code)) {
      throw badRequest('Enter the six-digit verification code.');
    }
    const active = { _id: challenge, expiresAt: { $gt: new Date() }, attempts: { $lt: 5 } };
    const registration = await registrations.findOneAndDelete({ ...active, codeHash: hash(challenge + code) });
    if (!registration) {
      await registrations.updateOne(active, { $inc: { attempts: 1 } });
      throw badRequest('The code is incorrect or expired. Request a new code if needed.');
    }
    await createUser(res, registration);
  });

  app.post('/api/auth/resend-registration', async (req, res) => {
    const { challenge } = req.body || {};
    if (!mailer || typeof challenge !== 'string' || !/^[\w-]{43}$/.test(challenge)) throw badRequest('Start a new registration.');
    const record = await registrations.findOneAndUpdate(
      { _id: challenge, expiresAt: { $gt: new Date() }, sentAt: { $lte: new Date(Date.now() - 30000) } },
      { $set: { sentAt: new Date() } },
    );
    if (!record) throw badRequest('Wait 30 seconds between requests or start a new registration.');
    const { email, name, salt, passwordHash } = record;
    await sendRegistrationCode(challenge, { email, name, salt, passwordHash });
    res.json({ ok: true });
  });

  app.post('/api/auth/login', async (req, res) => {
    const email = emailAddress(req.body?.email);
    const password = req.body?.password;
    if (typeof password !== 'string' || password.length > 128) throw invalidLogin();
    const user = await users.findOne({ email });
    const candidate = await scrypt(password, user?.salt || 'dummy-salt-for-nonexistent-user', 64);
    if (!user?.passwordHash || !timingSafeEqual(candidate, Buffer.from(user.passwordHash, 'hex'))) throw invalidLogin();
    await startSession(res, user._id);
    res.json({ user: { name: user.name, email } });
  });

  app.get('/api/auth/me', async (req, res) => {
    const token = cookieValue(req, 'tga_session');
    const session = token && await sessions.findOne({ _id: hash(token), expiresAt: { $gt: new Date() } });
    const user = session && await users.findOne({ _id: session.userId }, { projection: { name: 1, email: 1 } });
    res.set('Cache-Control', 'no-store').json({ user: user ? { name: user.name, email: user.email } : null });
  });

  app.post('/api/auth/logout', async (req, res) => {
    const token = cookieValue(req, 'tga_session');
    if (token) await sessions.deleteOne({ _id: hash(token) });
    res.clearCookie('tga_session', cookie).json({ ok: true });
  });

  app.post('/api/auth/forgot-password', async (req, res) => {
    const email = emailAddress(req.body?.email);
    if (!mailer) throw Object.assign(new Error('Password reset email is currently unavailable.'), { status: 503 });
    const token = freshToken();
    const user = await users.findOneAndUpdate({ email }, { $set: {
      resetHash: hash(token), resetExpiresAt: new Date(Date.now() + 30 * 60 * 1000),
    } });
    if (user) {
      const link = new URL('/reset-password', frontendOrigin);
      link.searchParams.set('token', token);
      await mailer.sendMail({ from: process.env.MAIL_FROM, to: email, subject: 'Reset your Time Global Academy password', text: 'Reset your password using this link. It expires in 30 minutes.\n\n' + link.href });
    }
    res.json({ ok: true });
  });

  app.post('/api/auth/reset-password', async (req, res) => {
    const token = req.body?.token;
    if (typeof token !== 'string' || !/^[\w-]{43}$/.test(token)) throw badRequest('This password reset link is invalid or expired.');
    const credentials = await passwordRecord(req.body?.password);
    const user = await users.findOneAndUpdate(
      { resetHash: hash(token), resetExpiresAt: { $gt: new Date() } },
      { $set: credentials, $unset: { resetHash: '', resetExpiresAt: '' } },
    );
    if (!user) throw badRequest('This password reset link is invalid or expired.');
    await sessions.deleteMany({ userId: user._id });
    res.json({ ok: true });
  });

  app.get('/api/auth/google', (_, res) => {
    if (!googleEnabled) return res.redirect(new URL('/login?error=google', frontendOrigin).href);
    const state = freshToken();
    const verifier = freshToken();
    res.cookie('tga_oauth', state + '.' + verifier, { ...cookie, maxAge: 10 * 60 * 1000 });
    const authorize = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    authorize.search = new URLSearchParams({
      client_id: googleId, redirect_uri: googleCallback, response_type: 'code', scope: 'openid email profile',
      state, code_challenge: createHash('sha256').update(verifier).digest('base64url'), code_challenge_method: 'S256',
    });
    res.redirect(authorize.href);
  });

  app.get('/api/auth/google/callback', async (req, res) => {
    const [state, verifier] = (cookieValue(req, 'tga_oauth') || '').split('.');
    res.clearCookie('tga_oauth', cookie);
    const redirectError = () => res.redirect(new URL('/login?error=google', frontendOrigin).href);
    if (!googleEnabled || !state || state !== req.query.state || !verifier || typeof req.query.code !== 'string') return redirectError();
    try {
      const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST', body: new URLSearchParams({
          code: req.query.code, client_id: googleId, client_secret: googleSecret, redirect_uri: googleCallback,
          grant_type: 'authorization_code', code_verifier: verifier,
        }), signal: AbortSignal.timeout(10000),
      });
      if (!tokenResponse.ok) return redirectError();
      const { access_token: accessToken } = await tokenResponse.json();
      if (!accessToken) return redirectError();
      const response = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
        headers: { Authorization: 'Bearer ' + accessToken }, signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return redirectError();
      const profile = await response.json();
      if (!profile.email_verified || typeof profile.sub !== 'string') return redirectError();
      const email = emailAddress(profile.email);
      const name = typeof profile.name === 'string' ? profile.name.slice(0, 120) : email;
      const user = await users.findOneAndUpdate(
        { email, googleSubject: profile.sub },
        { $setOnInsert: { email, name, googleSubject: profile.sub, createdAt: new Date() } },
        { upsert: true, returnDocument: 'after' },
      );
      await startSession(res, user._id);
      return res.redirect(new URL('/account', frontendOrigin).href);
    } catch {
      return redirectError();
    }
  });
}
