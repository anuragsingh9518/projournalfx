import { Request, Response } from "express";
import { AppError } from "../../lib/AppError";
import * as journalService from "./journal.service";

function getUserId(req: Request): string {
  if (!req.user) {
    throw new AppError(401, "Not authenticated");
  }
  return req.user.id;
}

function getJournalId(req: Request): string {
  const journalId = req.params.id;
  if (typeof journalId !== "string") {
    throw new AppError(400, "Invalid journal id");
  }
  return journalId;
}

export async function listJournalsHandler(req: Request, res: Response) {
  const journals = await journalService.listJournals(getUserId(req));
  res.json({ journals });
}

export async function getJournalHandler(req: Request, res: Response) {
  const journal = await journalService.getJournal(
    getUserId(req),
    getJournalId(req),
  );
  if (!journal) {
    throw new AppError(404, "Journal not found");
  }
  res.json({ journal });
}

export async function createJournalHandler(req: Request, res: Response) {
  const journal = await journalService.createJournal(getUserId(req), req.body);
  res.status(201).json({ journal });
}

export async function updateJournalHandler(req: Request, res: Response) {
  const journal = await journalService.updateJournal(
    getUserId(req),
    getJournalId(req),
    req.body,
  );
  if (!journal) {
    throw new AppError(404, "Journal not found");
  }
  res.json({ journal });
}

export async function deleteJournalHandler(req: Request, res: Response) {
  const journal = await journalService.deleteJournal(
    getUserId(req),
    getJournalId(req),
  );
  if (!journal) {
    throw new AppError(404, "Journal not found");
  }
  res.status(204).send();
}