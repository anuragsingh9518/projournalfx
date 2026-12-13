import "dotenv/config";
import {z} from "zod";

const envSchema = z.object({
    NODE_ENV:z.enum(["development","production","test"]).default("development"),
    PORT:z.coerce.number().default(5000),
    MONGO_URL:z.string().min(1,"MONGO_URL"),
     REDIS_URL: z.string().min(1, "REDIS_URL is required"),
     JWT_ACCESS_SECRET: z.string().min(32, "JWT_ACCESS_SECRET must be at least 32 characters"),
ACCESS_TOKEN_TTL_SECONDS: z.coerce.number().default(900),
REFRESH_TOKEN_TTL_SECONDS: z.coerce.number().default(604800),
});
const parsed = envSchema.safeParse(process.env);

if(!parsed.success){
    console.error("invalid envorment variable");
    parsed.error.issues.forEach((issue)=>{
        console.error(`-${issue.path.join(".")}:${issue.message}`);
    });
    process.exit(1);
}

export const env = parsed.data;