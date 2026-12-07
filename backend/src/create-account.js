import { MongoClient } from 'mongodb';
import { passwordRecord } from './auth.js';
import { emailAddress } from './validation.js';

const [emailArgument, nameArgument] = process.argv.slice(2);
const name = nameArgument?.trim();
if (!name || name.length > 120 || !process.env.MONGODB_URI) {
  console.error('Provide a name, an email address, and MONGODB_URI in the backend environment.');
  process.exit(1);
}
const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
try {
  const email = emailAddress(emailArgument);
  const credentials = process.env.ACADEMY_NEW_PASSWORD ? await passwordRecord(process.env.ACADEMY_NEW_PASSWORD) : {};
  if (!credentials.passwordHash && !(process.env.SMTP_URL && process.env.MAIL_FROM)) {
    throw new Error('Configure reset email or provide ACADEMY_NEW_PASSWORD in this terminal.');
  }
  const users = client.db(process.env.MONGODB_DATABASE || 'time_global_academy').collection('users');
  await users.createIndex({ email: 1 }, { unique: true });
  await users.insertOne({ email, name, ...credentials, createdAt: new Date() });
  console.log(credentials.passwordHash ? 'Account created.' : 'Account created. The user can set a password by requesting a verification code.');
} catch (error) {
  console.error(error.code === 11000 ? 'This account already exists.' : error.status === 400 ? error.message : error.name === 'Error' ? error.message : 'Unable to create account: ' + error.name);
  process.exitCode = 1;
} finally {
  await client.close();
}
