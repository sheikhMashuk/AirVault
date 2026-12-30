import mongoose from 'mongoose';

export function getHealth() {
  const connected = mongoose.connection.readyState === 1;

  return {
    status: connected ? 'ok' : 'error',
    database: connected ? 'connected' : 'disconnected',
    uptime: Math.round(process.uptime()),
  };
}
