import express from "express";
import eventscontrollers from "../controllers/eventscontrollers";
import { authenticationmiddleware } from "../middlewares/authenticationmiddleware";


const router = express.Router();

router.get("/", authenticationmiddleware,eventscontrollers.getAllEvents);

router.get("/:id", authenticationmiddleware, eventscontrollers.getEventById);

router.post(
  "/",
  authenticationmiddleware,
  eventscontrollers.createEvent
);

router.put(
  "/:id",
  authenticationmiddleware,
  eventscontrollers.updateEvent
);

router.delete(
  "/:id",
  authenticationmiddleware,
  eventscontrollers.deleteEvent
);

export default router;