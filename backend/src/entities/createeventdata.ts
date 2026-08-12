export interface CreateEventData {
  title: string;
  description?: string;
  location: string;
  startDateTime: string | Date;
  endDateTime: string | Date;
  createdBy: number;
}