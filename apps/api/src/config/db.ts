import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "../lib/logger";


export async function connectDB(): Promise<void> {
  await mongoose.connect(env.MONGO_URL);
  logger.info("monodb connected");
  
}  