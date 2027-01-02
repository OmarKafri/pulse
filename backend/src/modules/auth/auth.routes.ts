import { Router } from "express";
import { getCurrentUser, signIn, signUp } from "./auth.service.js";
import { registerSchema, loginSchema } from "./auth.schema.js";
import { validate } from "../../common/middlewares/validate.js";
import { deleteSession } from "./session.services.js";
import { requireAuth } from "../../common/middlewares/require-auth.js";
import { COOKIE_NAME, setSessionCookie } from "./session.cookie.js";

const router = Router();

router.post("/register", validate(registerSchema), async (req, res) => {
  const addedUser = await signUp(req.body);
  const { user, session } = addedUser;
  setSessionCookie(res, session);
  res.status(201).json(user);
});

router.post("/login", validate(loginSchema), async (req, res) => {
  const rawUser = await signIn(req.body);
  const { user, session } = rawUser;

  setSessionCookie(res, session);
  res.status(200).send(user);
});

router.get("/me", requireAuth, async (req, res) => {
  const user = await getCurrentUser(req.userId!);
  res.status(200).send(user);
});

router.post("/logout", async (req, res) => {
  const token = req.cookies[COOKIE_NAME];
  if (token) {
    await deleteSession(token);
  }
  res.clearCookie(COOKIE_NAME);
  res.status(200).send({ message: "Logged out successfully" });
});

export default router;
