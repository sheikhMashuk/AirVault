import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const LOCAL_APPS = 'http://localhost:5173,http://localhost:5174,http://localhost:5175';

const { PORT, MONGODB_URI, JWT_SECRET = '', CORS_ORIGIN } = process.env;

if (!MONGODB_URI || JWT_SECRET.length < 32) {
  console.error('Set MONGODB_URI and a JWT_SECRET of at least 32 characters in backend/.env.');
  process.exit(1);
}

export const env = {
  port: Number(PORT) || 5000,
  mongodbUri: MONGODB_URI,
  jwtSecret: JWT_SECRET,
  corsOrigins: (CORS_ORIGIN || LOCAL_APPS).split(',').map((origin) => origin.trim()),
};
