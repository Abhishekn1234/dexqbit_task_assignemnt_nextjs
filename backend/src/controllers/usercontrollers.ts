import { Request, Response } from "express";
import userservices from "../services/userservices";

class UserControllers {
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const userlogin = await userservices.login(email, password);

      return res.status(201).json({
        success: true,
        message: "Login successful",
        data: userlogin,
      });
    } catch (err: any) {
      return res.status(500).json({
        success: false,
        message: err.message || "Login failed",
      });
    }
  };
  async register(req: Request, res: Response) {
  try {
    const { email, password, name } = req.body;

    

    const userregister = await userservices.register(
      name,
      email,
      password
    );

    return res.status(201).json({
      success: true,
      message: "Registered Successfully",
      data: userregister,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message || "Register failed",
    });
  }
  }
    async refreshAccessToken(
      req: Request,
      res: Response
      ) {
      try {
      const { refreshToken } = req.body;


      if (!refreshToken) {
        return res.status(401).json({
          success: false,
          message: "Refresh token is required",
        });
      }

      const accessToken =
        await userservices.refreshAccessToken(
          refreshToken
        );

      return res.status(200).json({
        success: true,
        message: "Access token generated successfully",
        data: {
          accessToken,
        },
      });


      } catch (error: unknown) {
      const message =
      error instanceof Error
      ? error.message
      : "Failed to refresh access token";


      return res.status(401).json({
        success: false,
        message,
      });


      }
     }

}

export default new UserControllers();