import { type Request, type Response, type NextFunction } from "express";
import { NotAuthorizedError } from "../errors/unauthorized-error.js";
import { getSession } from "../../modules/auth/session.services.js";

declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

export const requireAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const sessionId = req.cookies.auth;
  if (!sessionId) {
    throw new NotAuthorizedError("No session found");
  }
  const userId = await getSession(sessionId);
  if (!userId) {
    throw new NotAuthorizedError("Invalid session");
  }
  req.userId = userId;
  next();
};
