export interface EventAttributes {
  id: number;
  title: string;
  description?: string;
  location: string;
  startDateTime: Date;
  endDateTime: Date;
  createdBy: number;
  createdAt?: Date;
  updatedAt?: Date;
}