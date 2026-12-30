import { API_URL } from './config.js';

export async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { method, headers, body: JSON.stringify(body) });
  } catch {
    throw new Error('Cannot reach the AirVault server. Please try again.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message ?? 'Something went wrong. Please try again.');
    throw Object.assign(error, { status: response.status, data });
  }
  return data;
}
