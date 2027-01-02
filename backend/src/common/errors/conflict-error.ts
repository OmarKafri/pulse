import { AppError } from "./app-error.js";

export class ConflictError extends AppError {
  statusCode = 409;
  constructor(message: string) {
    super(message);
  }
  serializeErrors(): { message: string; field?: string }[] {
    return [{message:this.message}];
  }
}
