import { Schema, model, InferSchemaType } from "mongoose";

const fieldDefinitionSchema = new Schema(
  {
    fieldName: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["string", "number", "boolean", "select"],
      required: true,
    },
    options: {
      type: [String],
      default: undefined,
    },
  },
  { _id: false },
);

const journalSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    strategyTag: {
      type: String,
      trim: true,
      default: "",
    },
    fieldSchema: {
      type: [fieldDefinitionSchema],
      default: [],
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

export type Journal = InferSchemaType<typeof journalSchema>;

export const JournalModel = model("Journal", journalSchema);