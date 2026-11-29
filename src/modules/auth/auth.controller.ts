import type { NextFunction, Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";

const userSignUp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.signUpFromDB(req.body);
    sendResponse(res, {
      success: true,
      statusCode: 201,
      message: "User registered successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

const userLogin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.loginFromDB(req.body);
    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const authController = {
  userSignUp,
  userLogin,
};
