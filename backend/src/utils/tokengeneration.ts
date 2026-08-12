import { TokenPayload } from "../entities/tokenpayload";
import jwt from "jsonwebtoken";



export function generateAccessToken(userId: number): string {
  const accessSecret = process.env.JWT_SECRET;

  if (!accessSecret) {
    throw new Error("JWT secret is not configured");
  }

  return jwt.sign({ userId } satisfies TokenPayload, accessSecret, {
    expiresIn: "15m",
  });
}

export const generateTokens = (userId: number) => {
  const accessSecret = process.env.JWT_SECRET;
  const refreshSecret = process.env.JWT_REFRESH_SECRET;

  if (!accessSecret || !refreshSecret) {
    throw new Error("JWT secrets are not configured");
  }

  const accessToken = jwt.sign({ userId } satisfies TokenPayload, accessSecret, {
    expiresIn: "15m",
  });

  const refreshToken = jwt.sign({ userId } satisfies TokenPayload, refreshSecret, {
    expiresIn: "7d",
  });

  return {
    accessToken,
    refreshToken,
  };
};