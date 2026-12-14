import { z } from "zod";

const fieldDefinitionSchema = z.object({
  fieldName: z.string().trim().min(1),
  type: z.enum(["string", "number", "boolean", "select"]),
  options: z.array(z.string()).optional(),
});

export const createJournalSchema = z.object({
  name: z.string().trim().min(1),
  strategyTag: z.string().trim().optional(),
  fieldSchema: z.array(fieldDefinitionSchema).optional(),
});

export const updateJournalSchema = createJournalSchema
  .partial()
  .refine(
    (
      value: Partial<{
        name: string;
        strategyTag: string;
        fieldSchema: z.infer<typeof fieldDefinitionSchema>[];
      }>,
    ) => Object.keys(value).length > 0,
    {
    message: "At least one field must be provided",
    },
  );

export type CreateJournalInput = z.infer<typeof createJournalSchema>;
export type UpdateJournalInput = z.infer<typeof updateJournalSchema>;