const DUPLICATE_KEY = 11000;

function toFieldErrors(validationError) {
  return Object.fromEntries(
    Object.entries(validationError.errors).map(([field, { name, message }]) => [
      field,
      name === 'CastError' ? 'Enter a valid value.' : message,
    ]),
  );
}

export function notFound(req, res) {
  res.status(404).json({ message: `Not found: ${req.method} ${req.path}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Please check the marked fields.',
      errors: toFieldErrors(error),
    });
  }

  if (error.code === DUPLICATE_KEY) {
    return res.status(409).json({
      message: 'Please check the marked fields.',
      errors: { email: 'An account with this email already exists.' },
    });
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'The request body is not valid JSON.' });
  }

  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  return res.status(status).json({
    message: status >= 500 ? 'Something went wrong on the server.' : error.message,
  });
}
