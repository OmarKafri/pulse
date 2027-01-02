import { SESSION_TTL_SECONDS } from "./session.services.js";
import { type Response } from "express";

export const COOKIE_NAME = "auth_session";

export function setSessionCookie(res: Response, sessionId: string): void {
  res.cookie(COOKIE_NAME, sessionId, {
    httpOnly: true,
    maxAge: 1000 * SESSION_TTL_SECONDS,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}
