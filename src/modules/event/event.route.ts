import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";

const router = Router();

router.post("/", auth(USER_ROLE.organizer), eventController.eventCreate);
router.get("/", eventController.allEvents);
router.get("/:id", eventController.singelEvents);
router.patch("/:id", auth(USER_ROLE.organizer), eventController.eventUpdate);
router.delete("/:id", auth(USER_ROLE.organizer), eventController.eventDelete);

export const eventRouter = router;
