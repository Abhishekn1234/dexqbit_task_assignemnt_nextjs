import { rsvpstatus } from "../entities/rsvpstatus";
import Events from "../models/events";
import rsvp from "../models/rsvp";
import UserModel from "../models/users";

class RSVPService {
  async createorUpdateRSVP(
    userId: number,
    eventId: number,
    status: rsvpstatus
  ) {
    const event = await Events.findByPk(eventId);
    if (!event) {
      throw new Error("Event not found");
    }

    const existing = await rsvp.findOne({
      where: {
        userId,
        eventId,
      },
    });

    if (existing) {
      await existing.update({
        status,
      });
      return existing;
    }

    const newRSVP = await rsvp.create({
      userId,
      eventId,
      status,
    });

    return newRSVP;
  }

  async getEventRSVPs(eventId: number) {
    const event = await Events.findByPk(eventId);

    if (!event) {
      throw new Error("Event not found");
    }

    return await rsvp.findAll({
      where: {
        eventId,
      },
    });
  }

  async getUserRSVP(userId: number, eventId: number) {
    return await rsvp.findOne({
      where: {
        userId,
        eventId,
      },
    });
  }
  async getEventAttendees(eventId: number) {
    const attendees = await rsvp.findAll({
      where: {
        eventId,
        status: "GOING",
      },
      include: [
        {
          model: UserModel,
          as: "user",
          attributes: ["id", "name", "email"],
        },
      ],
      order: [["createdAt", "ASC"]],
    });

    return attendees;
  }
}

export default new RSVPService();