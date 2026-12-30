import { findUserByToken } from '../services/authService.js';

export async function authenticate(req, res, next) {
  try {
    const token = req.headers.authorization?.replace(/^Bearer /, '');
    req.user = await findUserByToken(token);
    next();
  } catch (error) {
    next(error);
  }
}
