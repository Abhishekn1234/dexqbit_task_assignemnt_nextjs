import { DataTypes, Model } from "sequelize";
import dbConnection from "../config/db";
import { EventAttributes } from "../entities/events";

export interface EventCreationAttributes
  extends Omit<EventAttributes, "id" | "createdAt" | "updatedAt"> {}

class Events
  extends Model<EventAttributes, EventCreationAttributes>
  implements EventAttributes
{
  declare id: number;
  declare title: string;
  declare description?: string;
  declare location: string;
  declare startDateTime: Date;
  declare endDateTime: Date;
  declare createdBy: number;

  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Events.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    location: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    startDateTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    endDateTime: {
      type: DataTypes.DATE,
      allowNull: false,
    },

    createdBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize: dbConnection,
    tableName: "events",
    timestamps: true,
  }
);

export default Events;