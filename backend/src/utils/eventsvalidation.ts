
import { Request, Response, NextFunction } from "express";

export function createEventValidation(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const {
    title,
    description,
    location,
    startDateTime,
    endDateTime,
  } = req.body;

  const errors: string[] = [];

  if (
    typeof title !== "string" ||
    title.trim().length === 0
  ) {
    errors.push("Title is required");
  } else if (title.trim().length < 3) {
    errors.push("Title must be at least 3 characters");
  } else if (title.trim().length > 100) {
    errors.push("Title cannot exceed 100 characters");
  }

  if (
    description !== undefined &&
    typeof description !== "string"
  ) {
    errors.push("Description must be a string");
  } else if (
    typeof description === "string" &&
    description.trim().length > 1000
  ) {
    errors.push("Description cannot exceed 1000 characters");
  }

  if (
    typeof location !== "string" ||
    location.trim().length === 0
  ) {
    errors.push("Location is required");
  } else if (location.trim().length < 3) {
    errors.push("Location must be at least 3 characters");
  } else if (location.trim().length > 255) {
    errors.push("Location cannot exceed 255 characters");
  }

  if (
    typeof startDateTime !== "string" ||
    startDateTime.trim().length === 0
  ) {
    errors.push("Start date and time is required");
  } else if (
    Number.isNaN(Date.parse(startDateTime))
  ) {
    errors.push("Start date and time is invalid");
  }

  if (
    typeof endDateTime !== "string" ||
    endDateTime.trim().length === 0
  ) {
    errors.push("End date and time is required");
  } else if (
    Number.isNaN(Date.parse(endDateTime))
  ) {
    errors.push("End date and time is invalid");
  }

  if (
    typeof startDateTime === "string" &&
    typeof endDateTime === "string" &&
    !Number.isNaN(Date.parse(startDateTime)) &&
    !Number.isNaN(Date.parse(endDateTime))
  ) {
    const startDate = new Date(startDateTime);
    const endDate = new Date(endDateTime);

    if (endDate <= startDate) {
      errors.push(
        "End date and time must be after start date and time"
      );
    }

    if (startDate <= new Date()) {
      errors.push(
        "Event start date and time must be in the future"
      );
    }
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

export function updateEventValidation(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const {
    title,
    description,
    location,
    startDateTime,
    endDateTime,
  } = req.body;

  const errors: string[] = [];

  const allowedFields = [
    "title",
    "description",
    "location",
    "startDateTime",
    "endDateTime",
  ];

  const receivedFields = Object.keys(req.body);

  const invalidFields = receivedFields.filter(
    (field) => !allowedFields.includes(field)
  );

  if (invalidFields.length > 0) {
    errors.push(
      `Invalid fields: ${invalidFields.join(", ")}`
    );
  }

  if (receivedFields.length === 0) {
    errors.push("At least one field is required");
  }

  if (title !== undefined) {
    if (
      typeof title !== "string" ||
      title.trim().length === 0
    ) {
      errors.push("Title cannot be empty");
    } else if (title.trim().length < 3) {
      errors.push("Title must be at least 3 characters");
    } else if (title.trim().length > 100) {
      errors.push("Title cannot exceed 100 characters");
    }
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      errors.push("Description must be a string");
    } else if (description.trim().length > 1000) {
      errors.push(
        "Description cannot exceed 1000 characters"
      );
    }
  }

  if (location !== undefined) {
    if (
      typeof location !== "string" ||
      location.trim().length === 0
    ) {
      errors.push("Location cannot be empty");
    } else if (location.trim().length < 3) {
      errors.push(
        "Location must be at least 3 characters"
      );
    } else if (location.trim().length > 255) {
      errors.push(
        "Location cannot exceed 255 characters"
      );
    }
  }

  if (startDateTime !== undefined) {
    if (
      typeof startDateTime !== "string" ||
      startDateTime.trim().length === 0 ||
      Number.isNaN(Date.parse(startDateTime))
    ) {
      errors.push(
        "Start date and time is invalid"
      );
    } else if (
      new Date(startDateTime) <= new Date()
    ) {
      errors.push(
        "Event start date and time must be in the future"
      );
    }
  }

  if (endDateTime !== undefined) {
    if (
      typeof endDateTime !== "string" ||
      endDateTime.trim().length === 0 ||
      Number.isNaN(Date.parse(endDateTime))
    ) {
      errors.push(
        "End date and time is invalid"
      );
    }
  }

  if (
    typeof startDateTime === "string" &&
    typeof endDateTime === "string" &&
    !Number.isNaN(Date.parse(startDateTime)) &&
    !Number.isNaN(Date.parse(endDateTime))
  ) {
    const startDate = new Date(startDateTime);
    const endDate = new Date(endDateTime);

    if (endDate <= startDate) {
      errors.push(
        "End date and time must be after start date and time"
      );
    }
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

export function eventIdValidation(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      success: false,
      message: "Event ID must be a valid positive integer",
    });

    return;
  }

  next();
}

