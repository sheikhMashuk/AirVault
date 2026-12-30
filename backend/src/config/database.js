import mongoose from 'mongoose';
import User from '../models/User.js';
import { env } from './env.js';

export async function connectDatabase() {
  await mongoose.connect(env.mongodbUri, { serverSelectionTimeoutMS: 10000 });
  await User.init();
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}
