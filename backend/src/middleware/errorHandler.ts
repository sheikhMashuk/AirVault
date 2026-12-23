import type { ErrorRequestHandler, NextFunction, Request, Response } from 'express';

/** The JSON body of every error response. */
interface ErrorBody {
  status: 'error';
  message: string;
  /** Only for server errors outside production. */
  stack?: string;
}

/**
 * Fields that Express, body-parser and http-errors put on errors. Anything can be passed to
 * next(), so each field is checked before it is used.
 */
interface ErrorFields {
  status?: unknown;
  statusCode?: unknown;
  type?: unknown;
  message?: unknown;
  stack?: unknown;
}

/**
 * Sends every error passed to next() as JSON. Client errors (4xx) keep their message.
 * Server errors (5xx) are logged, and in production the response hides their message and
 * stack, which could reveal internals.
 */
export function createErrorHandler({ isProduction }: { isProduction: boolean }): ErrorRequestHandler {
  return function errorHandler(err: unknown, _req: Request, res: Response, next: NextFunction): void {
    if (res.headersSent) {
      next(err);
      return;
    }

    const fields = fieldsOf(err);
    const status = toHttpStatus(fields.status ?? fields.statusCode);
    if (status >= 500) console.error(err);

    const body: ErrorBody = { status: 'error', message: messageFor(fields, status, isProduction) };
    if (status >= 500 && !isProduction && typeof fields.stack === 'string') body.stack = fields.stack;

    res.status(status).json(body);
  };
}

function fieldsOf(err: unknown): ErrorFields {
  return typeof err === 'object' && err !== null ? (err as ErrorFields) : {};
}

function toHttpStatus(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 400 && value <= 599
    ? value
    : 500;
}

function messageFor(fields: ErrorFields, status: number, isProduction: boolean): string {
  if (fields.type === 'entity.parse.failed') return 'Request body is not valid JSON.';
  if (status >= 500 && isProduction) return 'Internal server error';
  return typeof fields.message === 'string' && fields.message ? fields.message : 'Something went wrong';
}
