import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../../config/env";
import { redis } from "../../lib/redis";
import { AppError } from "../../lib/AppError";
import {
  createUser,
  findUserByEmailWithPassword,
  findUserById,
  toPublicUser,
} from "../users/user.service";
import type { RegisterInput } from "./auth.validation";

const BCRYPT_COST = 12;
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", BCRYPT_COST);

function signAccessToken(userId: string): string {
  return jwt.sign({}, env.JWT_ACCESS_SECRET, {
    subject: userId,
    expiresIn: env.ACCESS_TOKEN_TTL_SECONDS,
  });
}

export function verifyAccessToken(token: string): string {
  const payload = jwt.verify(token, env.JWT_ACCESS_SECRET, {
    algorithms: ["HS256"],
  });
  if (typeof payload === "string" || typeof payload.sub !== "string") {
    throw new Error("Malformed token payload");
  }
  return payload.sub;
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function refreshKey(tokenHash: string): string {
  return `refresh:${tokenHash}`;
}

async function issueRefreshToken(userId: string): Promise<string> {
  const token = crypto.randomBytes(48).toString("base64url");
  await redis.set(
    refreshKey(hashToken(token)),
    userId,
    "EX",
    env.REFRESH_TOKEN_TTL_SECONDS,
  );
  return token;
}

async function issueTokens(userId: string) {
  return {
    accessToken: signAccessToken(userId),
    refreshToken: await issueRefreshToken(userId),
  };
}

function isDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code: unknown }).code === 11000
  );
}

export async function register(input: RegisterInput) {
  const passwordHash = await bcrypt.hash(input.password, BCRYPT_COST);

  let user;
  try {
    user = await createUser({
      email: input.email,
      passwordHash,
      name: input.name,
    });
  } catch (err) {
    if (isDuplicateKeyError(err)) {
      throw new AppError(409, "Email already registered");
    }
    throw err;
  }

  const tokens = await issueTokens(user.id);
  return { user: toPublicUser(user), ...tokens };
}

export async function login(email: string, password: string) {
  const user = await findUserByEmailWithPassword(email);

  const passwordMatches = await bcrypt.compare(
    password,
    user ? user.passwordHash : DUMMY_HASH,
  );

  if (!user || !passwordMatches) {
    throw new AppError(401, "Invalid email or password");
  }

  const tokens = await issueTokens(user.id);
  return { user: toPublicUser(user), ...tokens };
}

export async function refresh(refreshToken: string) {
  const userId = await redis.getdel(refreshKey(hashToken(refreshToken)));
  if (!userId) {
    throw new AppError(401, "Invalid or expired refresh token");
  }

  const user = await findUserById(userId);
  if (!user) {
    throw new AppError(401, "Invalid or expired refresh token");
  }

  return issueTokens(userId);
}

export async function logout(refreshToken: string): Promise<void> {
  await redis.del(refreshKey(hashToken(refreshToken)));
}