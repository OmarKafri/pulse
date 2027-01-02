import argon2 from "argon2";
import { DatabaseError } from "pg";

import type { LoginInput, RegisterInput } from "./auth.schema.js";
import {
  addUser,
  findUserByEmail,
  findUserById,
  type User,
} from "./auth.repository.js";
import { ConflictError } from "../../common/errors/conflict-error.js";
import { NotAuthorizedError } from "../../common/errors/unauthorized-error.js";
import { createSession } from "./session.services.js";

const conflictMessages: Record<string, string> = {
  users_email_key: "Email already in use",
  users_username_key: "Username already in use",
  users_phone_number_key: "Phone number already in use",
};

export async function signUp(
  data: RegisterInput,
): Promise<{ user: User; session: string }> {
  const { email, username, password, phoneNumber } = data;
  const passwordHash = await argon2.hash(password);

  try {
    const newUser = await addUser({
      email,
      username,
      passwordHash,
      phoneNumber,
    });
    const session = await createSession(newUser.id);
    return { user: newUser, session };
  } catch (error) {
    if (error instanceof DatabaseError && error.code === "23505") {
      throw new ConflictError(
        conflictMessages[error.constraint ?? ""] ?? "Account already exists",
      );
    }
    throw error;
  }
}

export async function signIn(
  data: LoginInput,
): Promise<{ user: User; session: string }> {
  const user = await findUserByEmail(data.email);
  if (!user) throw new NotAuthorizedError("Invalid email or password");

  if (!user.is_active)
    throw new NotAuthorizedError("Invalid email or password");

  const isPasswordValid = await argon2.verify(
    user.hashed_password,
    data.password,
  );
  if (!isPasswordValid) {
    throw new NotAuthorizedError("Invalid email or password");
  }
  const { hashed_password, is_active, ...safeUser } = user;
  const session = await createSession(user.id);

  return { user: safeUser, session };
}

export async function getCurrentUser(id: number): Promise<User> {
  const user = await findUserById(id);
  if (!user) throw new NotAuthorizedError("User not found");
  return user;
}
