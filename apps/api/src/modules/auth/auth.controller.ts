import { Request, Response } from "express";
import * as authService from "./auth.service";
import { findUserById, toPublicUser } from "../users/user.service";
import { AppError } from "../../lib/AppError";

export async function registerHandler(req: Request, res: Response) {
  const result = await authService.register(req.body);
  res.status(201).json(result);
}

export async function loginHandler(req: Request, res: Response) {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  res.json(result);
}

export async function refreshHandler(req: Request, res: Response) {
  const result = await authService.refresh(req.body.refreshToken);
  res.json(result);
}

export async function logoutHandler(req: Request, res: Response) {
  await authService.logout(req.body.refreshToken);
  res.status(204).send();
}

export async function meHandler(req: Request, res: Response) {
  if (!req.user) {
    throw new AppError(401, "Not authenticated");
  }
  const user = await findUserById(req.user.id);
  if (!user) {
    throw new AppError(401, "Not authenticated");
  }
  res.json({ user: toPublicUser(user) });
}