import pool from "../../db/pool.js";

type NewUser = {
  email: string;
  username: string;
  passwordHash: string;
  phoneNumber?: string | undefined;
};

export type User = {
  id: number;
  email: string;
  username: string;
};

export type UserWithPassword = User & {
  hashed_password: string;
  is_active: boolean;
};

export async function addUser(data: NewUser): Promise<User> {
  const query = `
        INSERT INTO users(email, username, hashed_password, phone_number)
        VALUES($1, $2, $3, $4)
        RETURNING id, email, username
    `;
  const values = [
    data.email,
    data.username,
    data.passwordHash,
    data.phoneNumber,
  ];

  const result = await pool.query<User>(query, values);

  return result.rows[0]!;
}

export async function findUserByEmail(
  email: string,
): Promise<UserWithPassword | null> {
  const query =
    "select id,email,username,hashed_password,is_active from users where email=$1";
  const values = [email];
  const result = await pool.query<UserWithPassword>(query, values);
  return result.rows[0] || null;
}

export async function findUserById(id: number): Promise<User | null> {
  const query =
    "select id,email,username from users where id=$1 AND is_active=true";
  const values = [id];
  const result = await pool.query<User>(query, values);
  return result.rows[0] || null;
}
