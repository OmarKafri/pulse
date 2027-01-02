import { type Request, type Response, type NextFunction } from "express";
import { type ZodType } from "zod";
import { ValidationError } from "../errors/validation-error.js";

export const validate = (schema: ZodType) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        message: issue.message,
        field: issue.path.join("."),
      }));
      throw new ValidationError(errors);
    }
    req.body = result.data;
    next();
  };
};