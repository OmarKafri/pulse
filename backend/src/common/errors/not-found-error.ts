import { AppError } from "./app-error.js";

export class NotFoundError extends AppError {
  statusCode = 404;
  constructor(message: string = "Resource not found") {
    super(message);
  }
  serializeErrors(): { message: string; field?: string }[] {
    return [{ message: this.message }];
  }
}
