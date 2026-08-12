import usermodel from "../models/users";
import { Op } from "sequelize";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { emailandpasswordvalidation } from "../utils/emailandpasswordvalidation";
import { User } from "../entities/user";
import { AuthResponse } from "../entities/authenticationresponse";
import { generateTokens, generateAccessToken } from "../utils/tokengeneration";

class UserService {
  register = async (
    name: string,
    email: string,
    password: string
  ): Promise<AuthResponse> => {
    if (!name || !email || !password) {
      throw new Error("Name, email and password are required");
    }

    const isValid = emailandpasswordvalidation(email, password);

    if (!isValid) {
      throw new Error("Invalid email and password");
    }

    const existingEmail = await usermodel.findOne({
      where: {
        email,
      },
    });

    if (existingEmail) {
      throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await usermodel.create({
      name,
      email,
      password: hashedPassword,
    });

    const { accessToken, refreshToken } = generateTokens(user.id);

    const userData = user.toJSON() as User;
    const { password: _, ...safeUser } = userData;

    return {
      user: safeUser,
      accessToken,
      refreshToken,
    };
  };

  login = async (email: string, password: string): Promise<AuthResponse> => {
    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    const isValid = emailandpasswordvalidation(email, password);

    if (!isValid) {
      throw new Error("Invalid email and password");
    }

    const user = await usermodel.findOne({
      where: {
        email,
      },
    });

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    const { accessToken, refreshToken } = generateTokens(user.id);

    const userData = user.toJSON() as User;
    const { password: _, ...safeUser } = userData;

    return {
      user: safeUser,
      accessToken,
      refreshToken,
    };
  };

  refreshAccessToken = async (refreshToken: string): Promise<string> => {
    if (!refreshToken) {
      throw new Error("Refresh token is required");
    }

    const refreshSecret = process.env.JWT_REFRESH_SECRET;

    if (!refreshSecret) {
      throw new Error("Refresh token secret is not configured");
    }

    try {
      const decoded = jwt.verify(refreshToken, refreshSecret) as { userId: number };

      if (typeof decoded.userId !== "number") {
        throw new Error("Invalid refresh token");
      }

      const user = await usermodel.findByPk(decoded.userId);

      if (!user) {
        throw new Error("User not found");
      }

      return generateAccessToken(user.id);
    } catch {
      throw new Error("Invalid or expired refresh token");
    }
  };
}

export default new UserService();
