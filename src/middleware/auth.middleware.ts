import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types";
import sendResponse from "../utils/sendResponse";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config/env";
import { AppError } from "../utils/AppError";
import { pool } from "../config/db";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader) {
        return sendResponse(res, {
          success: false,
          statusCode: 401,
          message: "Authorization header missing",
        });
      }

      const token = authHeader?.startsWith("Bearer ")
        ? authHeader?.split(" ")[1]
        : authHeader?.trim();

      if (!token) {
        return sendResponse(res, {
          success: false,
          statusCode: 401,
          message: "Token missing",
        });
      }

      const decoded = jwt.verify(
        token as string,
        config.jwt_secret as string,
      ) as JwtPayload;

      const user = await pool.query(
        `
        SELECT * FROM users WHERE id=$1
        `,
        [decoded.id],
      );

      if (user.rowCount === 0) {
        return sendResponse(res, {
          success: false,
          statusCode: 401,
          message: "Unauthorized Access",
        });
      }

      if (roles.length && !roles.includes(user.rows[0].role)) {
        return sendResponse(res, {
          success: false,
          statusCode: 403,
          message: "Forbidden Access",
        });
      }

      req.user = decoded;

      next();
    } catch (error) {
      if (error instanceof AppError) {
        next(error);
      }

      if (error instanceof jwt.TokenExpiredError) {
        return next(new AppError("Token has expired", 401));
      }

      if (error instanceof jwt.JsonWebTokenError) {
        return next(new AppError("Invalid token", 401));
      }
      next(error);
    }
  };
};

export default auth;
