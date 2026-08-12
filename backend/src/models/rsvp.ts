import { DataTypes } from "sequelize";
import dbConnection from "../config/db";

const rsvp = dbConnection.define(
  "RSVP",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },

    eventId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "events",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },

    status: {
      type: DataTypes.ENUM(
        "GOING",
        "MAYBE",
        "DECLINED"
      ),
      allowNull: false,
    },
  },
  {
    tableName: "rsvps",
    timestamps: true,

    indexes: [
      {
        unique: true,
        fields: ["userId", "eventId"],
      },
    ],
  }
);

export default rsvp;