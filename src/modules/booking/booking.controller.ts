import type { NextFunction, Request, Response } from "express";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

const bookingEvent = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req?.user?.id;
    const result = await bookingService.bookingEventFromDB(userId, req.body);
    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Tickets booked successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const bookingController = {
  bookingEvent,
};
