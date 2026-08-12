import { Request, Response, NextFunction } from "express";
import { rsvpstatus } from "../entities/rsvpstatus";

export function rsvpValidation(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const eventId = Number(req.params.eventId);
  const { status } = req.body;

  const errors: string[] = [];

  if (!Number.isInteger(eventId) || eventId <= 0) {
    errors.push("Event ID must be a valid positive integer");
  }

  if (!Object.values(rsvpstatus).includes(status)) {
    errors.push(
      "Status must be GOING, MAYBE, or DECLINED"
    );
  }

  if (errors.length > 0) {
    res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });

    return;
  }

  next();
}