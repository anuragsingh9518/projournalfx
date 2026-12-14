import { NextFunction, Request, Response } from "express";
import { AppError } from "../lib/AppError";
import { logger } from "../lib/logger";
import { verifyAccessToken } from "../modules/auth/auth.service";

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return next(new AppError(401, "Missing or invalid Authorization header"));
  }

  let userId: string;
  try {
    userId = verifyAccessToken(header.slice("Bearer ".length));
  } catch (error) {
    logger.warn(
      { reason: error instanceof Error ? error.message : "Unknown token error" },
      "Access token verification failed",
    );
    return next(new AppError(401, "Invalid or expired token"));
  }

  req.user = { id: userId };
  next();
}