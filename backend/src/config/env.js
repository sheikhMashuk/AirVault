import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const { PORT, MONGODB_URI, JWT_SECRET = '', CORS_ORIGIN } = process.env;

if (!MONGODB_URI || JWT_SECRET.length < 32) {
  console.error('Set MONGODB_URI and a JWT_SECRET of at least 32 characters in backend/.env.');
  process.exit(1);
}

export const env = {
  port: Number(PORT) || 5000,
  mongodbUri: MONGODB_URI,
  jwtSecret: JWT_SECRET,
  corsOrigins: (CORS_ORIGIN || 'http://localhost:5173').split(',').map((origin) => origin.trim()),
};
