import { AppError } from "./app-error.js";

export class ValidationError extends AppError {
  statusCode = 400;
  constructor(public errors: { message: string; field?: string }[]) {
    super("Invalid Request Parameters");
  }
  serializeErrors(): { message: string; field?: string }[] {
    return this.errors
  }
}
