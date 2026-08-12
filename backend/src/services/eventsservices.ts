import { CreateEventData } from "../entities/createeventdata";
import { UpdateEventData } from "../entities/updateeventdata";
import Events from "../models/events";

class EventsService {
  async createEvent(data: CreateEventData) {
    if (
      !data.title ||
      !data.description ||
      !data.location ||
      !data.startDateTime ||
      !data.endDateTime ||
      data.createdBy === undefined ||
      data.createdBy === null
    ) {
      throw new Error("All fields are required");
    }

    const title = data.title.trim();
    const description = data.description.trim();
    const location = data.location.trim();

    if (!title || !description || !location) {
      throw new Error("All fields are required");
    }

    const startDateTime = new Date(data.startDateTime);
    const endDateTime = new Date(data.endDateTime);

    if (Number.isNaN(startDateTime.getTime())) {
      throw new Error("Invalid start date and time");
    }

    if (Number.isNaN(endDateTime.getTime())) {
      throw new Error("Invalid end date and time");
    }

    const currentDateTime = new Date();

    if (startDateTime < currentDateTime) {
      throw new Error(
        "Start date and time cannot be earlier than the current date and time"
      );
    }

    if (endDateTime <= startDateTime) {
      throw new Error(
        "End date and time must be after start date and time"
      );
    }

    const event = await Events.create({
      title,
      description,
      location,
      startDateTime,
      endDateTime,
      createdBy: data.createdBy,
    });

    return event;
  }

  async getAllEvents(userId: number) {
    return await Events.findAll({
      where: {
        createdBy: userId,
      },
      order: [["createdAt", "DESC"]],
    });
  }

  async getEventById(id: number, userId: number) {
    const event = await Events.findOne({
      where: {
        id,
        createdBy: userId,
      },
    });

    if (!event) {
      throw new Error("Event not found");
    }

    return event;
  }

  async updateEvent(
    id: number,
    userId: number,
    data: UpdateEventData
  ) {
    const event = await Events.findByPk(id);

    if (!event) {
      throw new Error("Event not found");
    }

    if (event.createdBy !== userId) {
      throw new Error("You can only update your own event");
    }

    const updateData: {
      title?: string;
      description?: string;
      location?: string;
      startDateTime?: Date;
      endDateTime?: Date;
    } = {};

    if (data.title !== undefined) {
      const trimmedTitle = data.title.trim();
      if (!trimmedTitle) {
        throw new Error("Title cannot be empty");
      }
      updateData.title = trimmedTitle;
    }

    if (data.description !== undefined) {
      const trimmedDescription = data.description.trim();
      if (!trimmedDescription) {
        throw new Error("Description cannot be empty");
      }
      updateData.description = trimmedDescription;
    }

    if (data.location !== undefined) {
      const trimmedLocation = data.location.trim();
      if (!trimmedLocation) {
        throw new Error("Location cannot be empty");
      }
      updateData.location = trimmedLocation;
    }

    const startDateTime = data.startDateTime
      ? new Date(data.startDateTime)
      : event.startDateTime;

    const endDateTime = data.endDateTime
      ? new Date(data.endDateTime)
      : event.endDateTime;

    if (data.startDateTime !== undefined) {
      if (Number.isNaN(startDateTime.getTime())) {
        throw new Error("Invalid start date and time");
      }
      const currentDateTime = new Date();
      if (startDateTime < currentDateTime) {
        throw new Error(
          "Start date and time cannot be earlier than the current date and time"
        );
      }
      updateData.startDateTime = startDateTime;
    }

    if (data.endDateTime !== undefined) {
      if (Number.isNaN(endDateTime.getTime())) {
        throw new Error("Invalid end date and time");
      }
      updateData.endDateTime = endDateTime;
    }

    if (endDateTime <= startDateTime) {
      throw new Error(
        "End date and time must be after start date and time"
      );
    }

    await event.update(updateData);

    return event;
  }

  async deleteEvent(
    id: number,
    userId: number
  ): Promise<boolean> {
    const event = await Events.findByPk(id);

    if (!event) {
      throw new Error("Event not found");
    }

    if (event.createdBy !== userId) {
      throw new Error("You can only delete your own event");
    }

    await event.destroy();

    return true;
  }
}

export default new EventsService();