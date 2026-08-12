import { rsvpstatus } from "./rsvpstatus";

export interface RSVP {
  id: number;
  userId: number;
  eventId: number;
  status: rsvpstatus;
  createdAt?: Date;
  updatedAt?: Date;
}