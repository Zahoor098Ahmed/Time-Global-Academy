import { MongoClient } from 'mongodb';
import { emailAddress } from './validation.js';

const email = emailAddress(process.argv[2]);
if (!process.env.MONGODB_URI) {
  console.error('Set MONGODB_URI in the backend environment.');
  process.exit(1);
}
const mongo = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
try {
  const result = await mongo.db(process.env.MONGODB_DATABASE || 'time_global_academy')
    .collection('users').updateOne({ email }, { $set: { role: 'admin' } });
  if (!result.matchedCount) throw new Error('Register and verify this account before granting admin access.');
  console.log('Admin access granted.');
} catch (error) {
  console.error(error.name === 'Error' ? error.message : 'Unable to grant admin access: ' + error.name);
  process.exitCode = 1;
} finally {
  await mongo.close();
}
