import app from "./app";
import { env } from "./config/env";
import { connectDB } from "./config/db";
import { connectRedis } from "./lib/redis";
import { logger } from "./lib/logger";
import "./modules/users/user.model";
import "./modules/journals/journal.model";
import "./modules/trades/trade.model";
async function start() {
  try {
    await connectDB();
    await connectRedis();
    app.listen(env.PORT, () => {
      logger.info(`server is running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error({err: error}, "Failed to start server")
    process.exit(1);
  }
} 

start();