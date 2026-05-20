import express from "express";
import * as controller from "./auth.controller.js";


const router = express.Router();

router.post("/login",controller.sendOtp);
router.post("/verify-otp",controller.verifyOtp);



export default router;