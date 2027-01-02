import { AppError } from "./app-error.js";

export class NotAuthorizedError extends AppError {
  statusCode = 401;
  constructor(message: string = "Not authorized") {
    super(message);
  }
  serializeErrors(): { message: string; field?: string }[] {
    return [{ message: this.message }];
  }
}
