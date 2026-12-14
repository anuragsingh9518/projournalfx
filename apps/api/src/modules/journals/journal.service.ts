import { JournalModel } from "./journal.model";
import type { CreateJournalInput, UpdateJournalInput } from "./journal.validation";

export function listJournals(userId: string) {
  return JournalModel.find({ userId, deletedAt: null }).sort({ createdAt: -1 });
}

export function getJournal(userId: string, journalId: string) {
  return JournalModel.findOne({ _id: journalId, userId, deletedAt: null });
}

export function createJournal(userId: string, input: CreateJournalInput) {
  return JournalModel.create({ ...input, userId });
}

export function updateJournal(
  userId: string,
  journalId: string,
  input: UpdateJournalInput,
) {
  return JournalModel.findOneAndUpdate(
    { _id: journalId, userId, deletedAt: null },
    { $set: input },
    { new: true, runValidators: true },
  );
}

export function deleteJournal(userId: string, journalId: string) {
  return JournalModel.findOneAndUpdate(
    { _id: journalId, userId, deletedAt: null },
    { $set: { deletedAt: new Date() } },
    { new: true },
  );
}