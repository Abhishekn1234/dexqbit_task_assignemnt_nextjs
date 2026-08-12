import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectToDB } from "./config/db";

import userRoutes from "./routes/userroutes";
import eventsRoutes from "./routes/eventsroutes";
import rsvproutes from "./routes/rsvproutes";

import syncdb from "./config/syncdb";
import "./models/associations";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/users", userRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/rsvp", rsvproutes);


app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});
app.get("/",(req:Request,res:Response)=>{
    res.send("Hello world! backend is working");
})


app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("Unhandled Error:", err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

const port = Number(process.env.PORT || 5000);

const startServer = async (): Promise<void> => {
  try {
  
    await connectToDB();

   
    await syncdb();

    
    app.listen(port, "0.0.0.0", () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();