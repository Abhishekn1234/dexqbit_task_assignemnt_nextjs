import { Response ,Request } from "express";
import rsvpservices from "../services/rsvpservices";

import { rsvpstatus } from "../entities/rsvpstatus";

class RSVPController {
  async createOrUpdateRSVP(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const userId = req.user.id;
      const eventId = Number(req.params.eventId);
      const { status } = req.body as { status: rsvpstatus };

      const result = await rsvpservices.createorUpdateRSVP(
        userId,
        eventId,
        status
      );

      return res.status(200).json({
        success: true,
        message: "RSVP updated successfully",
        data: result,
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Event not found") {
          return res.status(404).json({
            success: false,
            message: error.message,
          });
        }

        return res.status(500).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: "Failed to update RSVP",
      });
    }
  }

  async getEventRSVPs(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const eventId = Number(req.params.eventId);

      const result = await rsvpservices.getEventRSVPs(eventId);

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Event not found") {
          return res.status(404).json({
            success: false,
            message: error.message,
          });
        }

        return res.status(500).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: "Failed to fetch RSVPs",
      });
    }
  }

  async getUserRSVP(
    req: Request,
    res: Response
  ): Promise<Response> {
    try {
      const userId = req.user.id;
      const eventId = Number(req.params.eventId);

      const result = await rsvpservices.getUserRSVP(
        userId,
        eventId
      );

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: "Failed to fetch RSVP",
      });
    }
  }
   async getEventAttendees(req: Request, res: Response) {
    try {
      const eventId = Number(req.params.eventId);

      if (!eventId || isNaN(eventId)) {
        return res.status(400).json({
          success: false,
          message: "Valid event ID is required",
        });
      }

      const attendees =
        await rsvpservices.getEventAttendees(eventId);

      return res.status(200).json({
        success: true,
        message: "Event attendees fetched successfully",
        count: attendees.length,
        data: attendees,
      });
    } catch (error: any) {
      console.error("Get attendees error:", error);

      return res.status(500).json({
        success: false,
        message:
          error.message || "Failed to fetch event attendees",
      });
    }
  }
}

export default new RSVPController();