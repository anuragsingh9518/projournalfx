import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { AppError } from "../lib/AppError";

export function validateObjectId(paramName = "id") {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!mongoose.isValidObjectId(req.params[paramName])) {
      return next(new AppError(400, `Invalid ${paramName}`));
    }
    next();
  };
}