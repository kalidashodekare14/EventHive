import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";

const globalErrorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = 500;
  let message = "Internal Server Error";

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  }

  if (error instanceof Error) {
    message = error.message;
  }

  res.status(statusCode).json({
    success: false,
    message: message,
  });
};

export default globalErrorHandler;
