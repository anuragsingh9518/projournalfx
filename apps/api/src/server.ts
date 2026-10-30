import app from "./app";
import { env } from "./config/env";
import { connectDB } from "./config/db";
import { logger } from "./lib/logger";

async function start() {
  try {
    await connectDB();
    app.listen(env.PORT, () => {
      logger.info(`server is running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error({err: error}, "Failed to start server")
    process.exit(1);
  }
} 

start();