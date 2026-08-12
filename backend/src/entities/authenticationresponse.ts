import { User } from "./user";

export interface AuthResponse {
user: Omit<User, "password">;
accessToken: string;
refreshToken: string;
}