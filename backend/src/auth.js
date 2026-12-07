import { createHash, randomBytes, randomInt, scrypt as deriveKey, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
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

export async function passwordRecord(password) {
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) {
    throw badRequest('Use a password with 8 to 128 characters.');
  }
  const salt = randomBytes(16).toString('hex');
  return { salt, passwordHash: (await scrypt(password, salt, 64)).toString('hex') };
}

export function attachAuth(app, database, frontendOrigin) {
  const users = database.collection('users');
  const sessions = database.collection('sessions');
  const cookie = { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' };
  const googleId = process.env.GOOGLE_CLIENT_ID;
  const googleSecret = process.env.GOOGLE_CLIENT_SECRET;
  const googleCallback = process.env.GOOGLE_REDIRECT_URI;
  const googleEnabled = Boolean(googleId && googleSecret && googleCallback);
  const mailer = process.env.SMTP_URL && process.env.MAIL_FROM ? nodemailer.createTransport(process.env.SMTP_URL) : null;

  function trainerTab(req, realm) {
    if (realm !== 'trainer') return undefined;
    const slot = req.get('X-Trainer-Tab');
    if (slot !== undefined && !/^[a-f0-9]{32}$/.test(slot)) throw badRequest('Invalid trainer tab.');
    return slot;
  }
  const cookieName = (realm, slot) => realm === 'trainer' && slot
    ? 'tga_trainer_' + slot : ({ admin: 'tga_admin', trainer: 'tga_trainer', member: 'tga_session' })[realm];
  const sessionScope = (realm, slot) => {
    if (realm === 'member') return { $or: [{ realm }, { realm: { $exists: false } }] };
    if (realm === 'trainer') return { realm, trainerTab: slot ?? { $exists: false } };
    return { realm };
  };

  async function startSession(res, userId, realm = 'member', passwordVersion = 0, slot) {
    const token = freshToken();
    await sessions.insertOne({ _id: hash(token), userId, realm, passwordVersion, ...(slot ? { trainerTab: slot } : {}), expiresAt: new Date(Date.now() + sessionAge) });
    res.cookie(cookieName(realm, slot), token, { ...cookie, maxAge: sessionAge });
  }

  app.get('/api/auth/config', (_, res) => res.json({ google: googleEnabled, passwordReset: Boolean(mailer) }));

  app.post('/api/auth/register', async (req, res) => {
    const email = emailAddress(req.body?.email);
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    if (!name || name.length > 120) throw badRequest('Enter a valid name.');
    const credentials = await passwordRecord(req.body?.password);
    try {
      const { insertedId } = await users.insertOne({ email, name, ...credentials, role: 'member', createdAt: new Date() });
      await startSession(res, insertedId);
      res.status(201).json({ user: { name, email, role: 'member' } });
    } catch (error) {
      if (error.code === 11000) throw Object.assign(new Error('An account already exists for this email.'), { status: 409 });
      throw error;
    }
  });

  const roleOf = user => ['admin', 'trainer'].includes(user?.role) ? user.role : 'member';

  const login = realm => async (req, res) => {
    const email = emailAddress(req.body?.email);
    const password = req.body?.password;
    if (typeof password !== 'string' || password.length > 128) throw invalidLogin();
    const user = await users.findOne({ email });
    const candidate = await scrypt(password, user?.salt || 'dummy-salt-for-nonexistent-user', 64);
    const expected = Buffer.from(user?.passwordHash || '', 'hex');
    if (expected.length !== candidate.length || !timingSafeEqual(candidate, expected) || roleOf(user) !== realm) throw invalidLogin();
    await startSession(res, user._id, realm, user.passwordVersion, trainerTab(req, realm));
    res.json({ user: { name: user.name, email, role: realm } });
  };
  app.post('/api/auth/login', login('member'));
  app.post('/api/auth/admin/login', login('admin'));
  app.post('/api/auth/trainer/login', login('trainer'));

  async function currentUser(req, realm = 'member') {
    const slot = trainerTab(req, realm);
    const token = cookieValue(req, cookieName(realm, slot));
    const scope = sessionScope(realm, slot);
    const session = token && await sessions.findOne({ _id: hash(token), ...scope, expiresAt: { $gt: new Date() } });
    const user = session && await users.findOne({ _id: session.userId }, { projection: { name: 1, email: 1, role: 1, honorific: 1, passwordVersion: 1, mustChangePassword: 1 } });
    if (!user || roleOf(user) !== realm) return null;
    if (realm === 'trainer' && (user.passwordVersion ?? 0) !== (session.passwordVersion ?? 0)) return null;
    return user;
  }

  const profile = realm => async (req, res) => {
    const user = await currentUser(req, realm);
    res.set('Cache-Control', 'no-store').json({ user: user ? { name: user.name, email: user.email, role: realm } : null });
  };
  const logout = realm => async (req, res) => {
    const slot = trainerTab(req, realm);
    const name = cookieName(realm, slot);
    const token = cookieValue(req, name);
    if (token) {
      const scope = sessionScope(realm, slot);
      await sessions.deleteOne({ _id: hash(token), ...scope });
    }
    res.clearCookie(name, cookie).json({ ok: true });
  };
  app.get('/api/auth/me', profile('member'));
  app.get('/api/auth/admin/me', profile('admin'));
  app.get('/api/auth/trainer/me', profile('trainer'));
  app.post('/api/auth/logout', logout('member'));
  app.post('/api/auth/admin/logout', logout('admin'));
  app.post('/api/auth/trainer/logout', logout('trainer'));

  const resetError = () => badRequest('The verification code is incorrect, expired, or has been used.');
  const resetFields = { resetCode: '', resetGrant: '', resetHash: '', resetExpiresAt: '' };

  app.post('/api/auth/trainer/change-password', async (req, res) => {
    const trainer = await currentUser(req, 'trainer');
    if (!trainer) throw invalidLogin();
    if (!trainer.mustChangePassword) throw badRequest('Your initial password has already been changed.');
    const user = await users.findOne({ _id: trainer._id, role: 'trainer' });
    if (!user?.salt) throw invalidLogin();
    const password = req.body?.password;
    const credentials = await passwordRecord(password);
    const previous = await scrypt(password, user.salt, 64);
    if (previous.toString('hex') === user.passwordHash) throw badRequest('Choose a different password from your temporary password.');
    const saved = await users.findOneAndUpdate({
      _id: trainer._id, role: 'trainer', passwordHash: user.passwordHash, mustChangePassword: true,
      passwordVersion: trainer.passwordVersion ?? { $in: [null, 0] },
    }, {
      $set: { ...credentials, mustChangePassword: false }, $inc: { passwordVersion: 1 }, $unset: resetFields,
    }, { returnDocument: 'after', projection: { passwordVersion: 1 } });
    if (!saved) throw invalidLogin();
    await startSession(res, trainer._id, 'trainer', saved.passwordVersion, trainerTab(req, 'trainer'));
    res.json({ ok: true });
  });

  app.post('/api/auth/forgot-password', async (req, res) => {
    const email = emailAddress(req.body?.email);
    if (!mailer) throw Object.assign(new Error('Password reset email is currently unavailable.'), { status: 503 });
    const challenge = freshToken();
    const code = String(randomInt(100000, 1000000));
    const now = Date.now();
    const codeRecord = {
      challenge: hash(challenge), digest: hash(challenge + code),
      sentAt: new Date(now), expiresAt: new Date(now + 10 * 60 * 1000), attempts: 0,
    };
    const user = await users.findOneAndUpdate({
      email,
      role: { $ne: 'trainer' },
      $or: [{ 'resetCode.sentAt': { $exists: false } }, { 'resetCode.sentAt': { $lte: new Date(now - 60000) } }],
    }, { $set: { resetCode: codeRecord } });
    if (user) {
      try {
        await mailer.sendMail({
          from: process.env.MAIL_FROM, to: email,
          subject: 'Time Global Academy password reset code',
          text: 'Your password reset code is ' + code + '. It expires in 10 minutes and can only be used once.',
        });
      } catch (error) {
        await users.updateOne({ _id: user._id, 'resetCode.challenge': codeRecord.challenge }, { $unset: { resetCode: '' } });
        console.error('Password reset email delivery failed:', error.code || error.name);
      }
    }
    res.set('Cache-Control', 'no-store').json({ challenge });
  });

  app.post('/api/auth/verify-reset-code', async (req, res) => {
    const { challenge, code } = req.body || {};
    if (typeof challenge !== 'string' || !/^[\w-]{43}$/.test(challenge) || typeof code !== 'string' || !/^\d{6}$/.test(code)) {
      throw badRequest('Enter the six-digit verification code.');
    }
    const active = {
      role: { $ne: 'trainer' },
      'resetCode.challenge': hash(challenge), 'resetCode.expiresAt': { $gt: new Date() },
      'resetCode.attempts': { $lt: 5 }, 'resetCode.used': { $ne: true },
    };
    const grant = freshToken();
    const verified = await users.updateOne({ ...active, 'resetCode.digest': hash(challenge + code) }, {
      $set: { 'resetCode.used': true, resetGrant: { digest: hash(grant), expiresAt: new Date(Date.now() + 10 * 60 * 1000) } },
      $unset: { 'resetCode.digest': '' },
    });
    if (!verified.matchedCount) {
      await users.updateOne(active, { $inc: { 'resetCode.attempts': 1 } });
      throw resetError();
    }
    res.set('Cache-Control', 'no-store').json({ grant });
  });

  app.post('/api/auth/reset-password', async (req, res) => {
    const grant = req.body?.grant;
    if (typeof grant !== 'string' || !/^[\w-]{43}$/.test(grant)) throw resetError();
    const credentials = await passwordRecord(req.body?.password);
    const user = await users.findOneAndUpdate(
      { role: { $ne: 'trainer' }, 'resetGrant.digest': hash(grant), 'resetGrant.expiresAt': { $gt: new Date() } },
      { $set: credentials, $unset: resetFields },
    );
    if (!user) throw resetError();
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
      const user = await users.findOne({ email, googleSubject: profile.sub });
      if (!user || roleOf(user) !== 'member') return redirectError();
      await startSession(res, user._id);
      return res.redirect(new URL('/account', frontendOrigin).href);
    } catch {
      return redirectError();
    }
  });
  return currentUser;
}
