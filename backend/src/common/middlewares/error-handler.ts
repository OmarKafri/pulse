import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "../errors/app-error.js";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).send({ errors: err.serializeErrors() });
  }
  console.log(err);
  res.status(500).send({ errors: [{ message: "Something Went Wrong!" }] });
};
