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

const bookingEventGet = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = req.user?.id;
    const result = await bookingService.bookingEventDataGetFromDB(id);
    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Bookings retrieved successfully",
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

const eventBookingCancel = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const bookingId = req.params.id;
    const userId = req.user?.id;
    
    const result = await bookingService.bookingEventCancelFromDB(
      userId,
      bookingId as string,
    );

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Booking cancelled successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

export const bookingController = {
  bookingEvent,
  bookingEventGet,
  eventBookingCancel,
};
