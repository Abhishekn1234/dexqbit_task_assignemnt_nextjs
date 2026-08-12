import express from "express";
import usercontrollers from "../controllers/usercontrollers";

const router = express.Router();

router.post("/login", usercontrollers.login);
router.post("/register", usercontrollers.register);
router.post(
"/refresh-token",
usercontrollers.refreshAccessToken
);
export default router;