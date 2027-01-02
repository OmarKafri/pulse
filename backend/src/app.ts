import express from "express";
import cookieParser from "cookie-parser";

import pool from "./db/pool.js";
import { errorHandler } from "./common/middlewares/error-handler.js";
import authRouter from "./modules/auth/auth.routes.js";
import { NotFoundError } from "./common/errors/not-found-error.js";


const app = express();

app.use(cookieParser());

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ cookies: req.cookies });
});

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).send("Server is healthy");
  } catch (error) {
    console.error("Health check failed:", error);
    res.status(503).send("Server is unhealthy");
  }
});
app.use("/api/auth", authRouter);


app.use(() => {
  throw new NotFoundError();
});

app.use(errorHandler);

export { app };
