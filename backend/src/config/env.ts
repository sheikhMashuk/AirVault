/**
 * Reads the API's settings from environment variables and checks them up front, so a
 * missing or mistyped value stops the server at startup with a clear message instead of
 * failing later on a request.
 *
 * Required: MONGODB_URI, JWT_SECRET. Optional: PORT (default 5000), NODE_ENV, CORS_ORIGIN,
 * TRUST_PROXY. See .env.example.
 */

export interface RateLimitSettings {
  /** Length of one window, in milliseconds. */
  readonly windowMs: number;
  /** Requests one IP address may make per window before it gets 429 Too Many Requests. */
  readonly limit: number;
}

/** The checked settings the rest of the API uses. */
export interface Config {
  readonly nodeEnv: string;
  readonly isProduction: boolean;
  readonly port: number;
  readonly mongodbUri: string;
  readonly jwtSecret: string;
  /** Browser origins allowed to call the API (CORS). */
  readonly corsOrigins: readonly string[];
  /** false, or how many reverse proxies sit in front of the API (Express "trust proxy"). */
  readonly trustProxy: false | number;
  readonly rateLimit: RateLimitSettings;
}

/** Environment variables: process.env, or a plain object in tests. */
export type Env = Readonly<Record<string, string | undefined>>;

const DEFAULT_PORT = 5000;
const DEFAULT_CORS_ORIGIN = 'http://localhost:5173';
const MIN_JWT_SECRET_LENGTH = 32;

const RATE_LIMIT: RateLimitSettings = Object.freeze({ windowMs: 15 * 60 * 1000, limit: 300 });

export class ConfigError extends Error {
  readonly problems: readonly string[];

  constructor(problems: readonly string[]) {
    super(`Invalid environment configuration:\n- ${problems.join('\n- ')}`);
    this.name = 'ConfigError';
    this.problems = problems;
  }
}

export function loadConfig(env: Env = process.env): Config {
  const problems: string[] = [];

  const nodeEnv = env.NODE_ENV?.trim() || 'development';
  const port = readPort(env.PORT, problems);
  const mongodbUri = readMongodbUri(env.MONGODB_URI, problems);
  const jwtSecret = readJwtSecret(env.JWT_SECRET, problems);
  const corsOrigins = readCorsOrigins(env.CORS_ORIGIN, problems);
  const trustProxy = readTrustProxy(env.TRUST_PROXY, problems);

  if (problems.length > 0) throw new ConfigError(problems);

  return Object.freeze({
    nodeEnv,
    isProduction: nodeEnv === 'production',
    port,
    mongodbUri,
    jwtSecret,
    corsOrigins,
    trustProxy,
    rateLimit: RATE_LIMIT,
  });
}

function readPort(value: string | undefined, problems: string[]): number {
  if (!value?.trim()) return DEFAULT_PORT;

  const port = Number(value);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    problems.push(`PORT must be a whole number from 0 to 65535, not "${value}".`);
  }
  return port;
}

function readMongodbUri(value: string | undefined, problems: string[]): string {
  const uri = value?.trim() ?? '';
  if (!uri) {
    problems.push('MONGODB_URI is missing.');
  } else if (!/^mongodb(\+srv)?:\/\//.test(uri)) {
    problems.push('MONGODB_URI must start with mongodb:// or mongodb+srv://.');
  }
  return uri;
}

// The secret itself never appears in an error message.
function readJwtSecret(value: string | undefined, problems: string[]): string {
  if (!value?.trim()) {
    problems.push('JWT_SECRET is missing.');
    return '';
  }
  if (value.length < MIN_JWT_SECRET_LENGTH) {
    problems.push(`JWT_SECRET must be at least ${MIN_JWT_SECRET_LENGTH} characters long.`);
  }
  return value;
}

function readCorsOrigins(value: string | undefined, problems: string[]): string[] {
  const origins = (value?.trim() || DEFAULT_CORS_ORIGIN)
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  for (const origin of origins) {
    if (!isOrigin(origin)) {
      problems.push(
        `CORS_ORIGIN entries must look like http://localhost:5173 (no path or trailing slash), not "${origin}".`,
      );
    }
  }
  return origins;
}

function isOrigin(value: string): boolean {
  try {
    return new URL(value).origin === value;
  } catch {
    return false;
  }
}

function readTrustProxy(value: string | undefined, problems: string[]): false | number {
  if (!value?.trim()) return false;

  const hops = Number(value);
  if (!Number.isInteger(hops) || hops < 0) {
    problems.push(`TRUST_PROXY must be a whole number of proxies (0 or more), not "${value}".`);
    return false;
  }
  return hops === 0 ? false : hops;
}
