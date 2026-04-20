import { NextFunction, Request, Response } from "express";
import logger from "../utils/logger";

export default function errorMiddleware(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  logger.error({
    message: err.message,
    stack: err.stack,
    method: req.method,
    url: req.url,
  });

  res.status(err.statusCode || 500).json({
    message: err.message || "Internal Server Error",
  });
}
