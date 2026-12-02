import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { IUser } from "./auth.interface";
import { AppError } from "../../utils/AppError";
import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import config from "../../config/env";

type TLogin = Pick<IUser, "email" | "password">;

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

const loginFromDB = async (payload: TLogin) => {
  const { email, password } = payload;

  if (!email || !password) {
    throw new AppError("Email and password is required", 400);
  }

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );

  if (user.rowCount === 0) {
    throw new AppError("Invalid email or password", 401);
  }

  const mathPassword = await bcrypt.compare(password, user.rows[0].password);

  if (!mathPassword) {
    throw new AppError("Invalid email or password", 401);
  }

  const jwtPayload = {
    id: user.rows[0].id,
    role: user.rows[0].role,
  };

  const token = jwt.sign(jwtPayload, config.jwt_secret as string, {
    expiresIn: (config.jwt_expires_in as SignOptions["expiresIn"]) || "7d",
  });

  delete user.rows[0].password;
  delete user.rows[0].created_at;
  delete user.rows[0].updated_at;

  return { token, user: user.rows[0] };
};

export const authService = {
  signUpFromDB,
  loginFromDB,
};
