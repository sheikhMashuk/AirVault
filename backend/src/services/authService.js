import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import User from '../models/User.js';

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

function startSession(user) {
  const token = jwt.sign({}, env.jwtSecret, { subject: user.id, expiresIn: '7d' });
  return { token, user };
}

export async function registerUser({ name, businessName, abn, licenceNumber, email, password }) {
  const user = await User.create({ name, businessName, abn, licenceNumber, email, password });
  return startSession(user);
}

export async function loginUser({ email, password }) {
  if (typeof email !== 'string' || typeof password !== 'string') {
    throw httpError(400, 'Enter your email and password.');
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await user.checkPassword(password))) {
    throw httpError(401, 'Incorrect email or password.');
  }

  return startSession(user);
}

export async function findUserByToken(token) {
  let userId;
  try {
    userId = jwt.verify(token, env.jwtSecret).sub;
  } catch {
    throw httpError(401, 'Please log in again.');
  }

  const user = await User.findById(userId);
  if (!user) throw httpError(401, 'Please log in again.');
  return user;
}
