import redis from "../../lib/redis.js";
import { randomBytes } from "node:crypto";

export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

export async function createSession(userId: number): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const session = `session:${token}`;

  await redis.set(session, userId, "EX", SESSION_TTL_SECONDS);

  return token;
}

export async function getSession(sessionId: string): Promise<number | null> {
  const value = await redis.get(`session:${sessionId}`);
  return value === null ? null : Number(value);
}

export async function deleteSession(sessionId: string): Promise<void> {
  await redis.del(`session:${sessionId}`);
}
