import mongoose from 'mongoose';
import { connectDatabase } from './config/database.js';
import User from './models/User.js';

const email = process.argv[2]?.trim().toLowerCase();

if (!email) {
  console.error('Usage: npm run make-admin -- you@example.com');
  process.exit(1);
}

await connectDatabase();
const user = await User.findOneAndUpdate({ email }, { role: 'admin' });
await mongoose.disconnect();

console.log(user ? `${email} is now an admin.` : `No account uses the email ${email}.`);
