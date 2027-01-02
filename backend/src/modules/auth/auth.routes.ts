import { Router } from "express";
import { getCurrentUser, signIn, signUp } from "./auth.service.js";
import { registerSchema, loginSchema } from "./auth.schema.js";
import { validate } from "../../common/middlewares/validate.js";
import { deleteSession, SESSION_TTL_SECONDS } from "./session.services.js";
import { requireAuth } from "../../common/middlewares/require-auth.js";

const router = Router();

router.post("/register", validate(registerSchema), async (req, res) => {
  const user = await signUp(req.body);
  res.status(201).json(user);
});

router.post("/login", validate(loginSchema), async (req, res) => {
  const rawUser = await signIn(req.body);
  const { user, session } = rawUser;
  res.cookie("auth", session, {
    httpOnly: true,
    maxAge: 1000 * SESSION_TTL_SECONDS,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  res.status(200).send(user);
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await getCurrentUser(req.userId!);
  res.status(200).send(user);
});

router.post("/logout", async (req, res) => {
  const token = req.cookies.auth;
  if (token) {
    await deleteSession(token);
  }
  res.clearCookie("auth");
  res.status(200).send({ message: "Logged out successfully" });
});

export default router;
