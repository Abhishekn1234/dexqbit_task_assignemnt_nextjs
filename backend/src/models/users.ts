import {
DataTypes,
Model,
Optional,
} from "sequelize";

import dbConnection from "../config/db";
import { User } from "../entities/user";

export type UserCreationAttributes = Optional<
User,
"id" | "createdAt" | "updatedAt"> ;

class UserModel
extends Model<User, UserCreationAttributes>
implements User
{
declare id: number;
declare name: string;
declare email: string;
declare password: string;
declare phone?: string;
declare readonly createdAt: Date;
declare readonly updatedAt: Date;
}

UserModel.init(
{
id: {
type: DataTypes.INTEGER,
autoIncrement: true,
primaryKey: true,
},


name: {
  type: DataTypes.STRING(100),
  allowNull: false,
},

email: {
  type: DataTypes.STRING(255),
  allowNull: false,
  unique: true,
},

password: {
  type: DataTypes.STRING(255),
  allowNull: false,
},

phone: {
  type: DataTypes.STRING(20),
  allowNull: true,
  unique: true,
},


},
{
sequelize: dbConnection,
tableName: "users",
timestamps: true,
}
);

export default UserModel;
