import type { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";

const eventCreate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const organizer_id = req?.user?.id;
    const result = await eventService.eventCreateFromDB(req.body, organizer_id);
    sendResponse(res, {
      success: true,
      statusCode: 201,
      message: "Event created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

const allEvents = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { search } = req.query;
    const result = await eventService.allEventFromDB(search as string);
    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Events retrieved successfully",
      data: result.rows,
    });
  } catch (error) {
    next(error);
  }
};

const singelEvents = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const result = await eventService.singelEventFromDB(id);
    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Events retrieved successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

const eventUpdate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const organizerId = req.user?.id;
    const result = await eventService.eventUpdateFromDB(
      organizerId,
      id,
      req.body,
    );
    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Event updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
};

const eventDelete = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const eventId = Number(req.params.id);
    const userId = Number(req.user?.id);
    const result = await eventService.eventDeleteFromDB(userId, eventId);
    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "Event deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

export const eventController = {
  eventCreate,
  allEvents,
  singelEvents,
  eventUpdate,
  eventDelete,
};
