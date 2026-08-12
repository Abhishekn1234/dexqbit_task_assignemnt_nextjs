
import express from "express";
import rsvpcontroller from "../controllers/rsvpcontrollers";
import {
  authenticationmiddleware,
} from "../middlewares/authenticationmiddleware";
import { rsvpValidation } from "../utils/rsvpvalidation";

const router = express.Router();

router.put(
  "/events/:eventId/rsvp",
  authenticationmiddleware,
  rsvpValidation,
  rsvpcontroller.createOrUpdateRSVP
);
router.get(
  "/event/:eventId/attendees",
  rsvpcontroller.getEventAttendees
);
router.get(
  "/events/:eventId/rsvps",
  authenticationmiddleware,
  rsvpcontroller.getEventRSVPs
);

router.get(
  "/events/:eventId/rsvp",
  authenticationmiddleware,
  rsvpcontroller.getUserRSVP
);

export default router;
