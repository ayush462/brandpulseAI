import AppError from "../utils/AppError.js";

export const notFound = (req, res, next) => {
  next(
    new AppError(
      `Route ${req.method} ${req.path} not found`,
      404
    )
  );
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = "Internal server error";

  if (err.isOperational) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // PostgreSQL unique constraint violation
  if (err.code === "23505") {
    statusCode = 409;
    message = "Resource already exists";
  }

  // PostgreSQL foreign key violation
  if (err.code === "23503") {
    statusCode = 409;
    message = "Related resource constraint violated";
  }

  // PostgreSQL invalid input syntax
  if (err.code === "22P02") {
    statusCode = 400;
    message = "Invalid input format";
  }

  // Invalid JSON request body
  if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON request body";
  }

  if (statusCode === 500) {
    console.error(err);
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};