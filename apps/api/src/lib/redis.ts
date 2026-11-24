import Redis from "ioredis";
import { logger } from "./logger";
import { env } from "node:process";
import { promises } from "node:dns";

let everConneted = false;

export const redis = new Redis(env.REDIS_URL,{
    lazyConnect : true,
    retryStrategy:(attempt) =>{
        if(!everConneted) return null;
        return Math.min(attempt *200,2000);
    },
});

redis.on("ready",()=>{
    everConneted =true;
});

redis.on("error",(err)=>{
    logger.error({err},"Redis error")
});
 export async function connectRedis(): Promise<void> {
  await redis.connect();
  logger.info("Redis connected");
}
