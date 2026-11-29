import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { IUser } from "./auth.interface";
import { AppError } from "../../utils/AppError";

const signUpFromDB = async (payload: IUser) => {
  const { name, email, password, role } = payload;

  if (!name || !email || !password) {
    throw new AppError("name, email, password is required", 400);
  }

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1;
    `,
    [email],
  );

  if (user.rows[0]) {
    throw new AppError("Email already registered", 409);
  }

  const hashPassword = await bcrypt.hash(password, 14);

  const newUser = await pool.query(
    `
    INSERT INTO users(name, email, password, role)
    VALUES($1, $2, $3, COALESCE($4::user_role, 'attendee')) RETURNING *
  `,
    [name, email, hashPassword, role],
  );

  delete newUser.rows[0].password;

  return newUser;
};

export const authService = {
  signUpFromDB,
};
