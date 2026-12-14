import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { validate } from "../../middleware/validate";
import { validateObjectId } from "../../middleware/validateObjectId";
import {
  createJournalHandler,
  deleteJournalHandler,
  getJournalHandler,
  listJournalsHandler,
  updateJournalHandler,
} from "./journal.controller";
import {
  createJournalSchema,
  updateJournalSchema,
} from "./journal.validation";

const router = Router();

router.use(requireAuth);
router.get("/", listJournalsHandler);
router.post("/", validate(createJournalSchema), createJournalHandler);
router.get("/:id", validateObjectId(), getJournalHandler);
router.patch(
  "/:id",
  validateObjectId(),
  validate(updateJournalSchema),
  updateJournalHandler,
);
router.delete("/:id", validateObjectId(), deleteJournalHandler);

export default router;