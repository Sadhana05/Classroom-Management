import express from "express";
import { register, verifyOTP, login, getProfile } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify", verifyOTP);
router.post("/login", login);
router.get("/profile/:userId", getProfile);

export default router;
