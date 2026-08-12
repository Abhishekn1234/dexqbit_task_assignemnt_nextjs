import { Response,Request } from "express";
import eventsService from "../services/eventsservices";


class EventsController {
  async createEvent(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const { title, description, location, startDateTime, endDateTime } =
        req.body;

      const userId = req.user.id;

      const event = await eventsService.createEvent({
        title,
        description,
        location,
        startDateTime,
        endDateTime,
        createdBy: userId,
      });

      return res.status(201).json({
        success: true,
        message: "Event created successfully",
        data: event,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to create event",
      });
    }
  }

  
    async getAllEvents(req: Request, res: Response) {
      try {
        if (!req.user) {
          return res.status(401).json({
            success: false,
            message: "Unauthorized",
          });
        }

        const userId = req.user.id;

        const events = await eventsService.getAllEvents(userId);

        return res.status(200).json({
          success: true,
          data: events,
        });
      } catch (error: any) {
        return res.status(500).json({
          success: false,
          message: error.message || "Failed to fetch events",
        });
      }
    }
    
      async getEventById(req: Request, res: Response) {
        try {
          if (!req.user) {
            return res.status(401).json({
              success: false,
              message: "Unauthorized",
            });
          }

          const id = Number(req.params.id);
          const userId = req.user.id;

          if (isNaN(id)) {
            return res.status(400).json({
              success: false,
              message: "Invalid event ID",
            });
          }

          const event = await eventsService.getEventById(
            id,
            userId
          );

          return res.status(200).json({
            success: true,
            data: event,
          });
        } catch (error: any) {
          if (error.message === "Event not found") {
            return res.status(404).json({
              success: false,
              message: error.message,
            });
          }

          return res.status(500).json({
            success: false,
            message: "Failed to fetch event",
          });
        }
      }




      async updateEvent(req: Request, res: Response) {
        try {
          if (!req.user) {
            return res.status(401).json({
              success: false,
              message: "Unauthorized",
            });
          }

          const id = Number(req.params.id);
          const userId = req.user.id;

          if (isNaN(id)) {
            return res.status(400).json({
              success: false,
              message: "Invalid event ID",
            });
          }

          const event = await eventsService.updateEvent(id, userId, req.body);

          return res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: event,
          });
        } catch (error: any) {
          if (error.message === "Event not found") {
            return res.status(404).json({
              success: false,
              message: error.message,
            });
          }

          if (error.message.includes("only update")) {
            return res.status(403).json({
              success: false,
              message: error.message,
            });
          }

          return res.status(500).json({
            success: false,
            message: "Failed to update event",
          });
        }
      }

  async deleteEvent(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const id = Number(req.params.id);
    const userId = req.user.id;

    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID",
      });
    }

    await eventsService.deleteEvent(id, userId);

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully",
      data: null,
    });
  } catch (error: any) {
    if (error.message === "Event not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    if (error.message.includes("only delete")) {
      return res.status(403).json({
        success: false,
        message: error.message,
      });
    }

    console.error("Delete event error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete event",
    });
  }
}
}

export default new EventsController();