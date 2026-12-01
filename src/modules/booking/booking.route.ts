import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";

const router = Router();

router.post(
  "/",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.bookingEvent,
);

router.get(
  "/",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingController.bookingEventGet,
);

export const bookingRouter = router;
