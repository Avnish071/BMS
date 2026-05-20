import otpGenerator from "otp-generator";
import jwt from "jsonwebtoken";
import redis from "../../config/redis.js";

import * as repo from "./auth.repository.js";

import { NotFound, Unauthorized, BadRequest } from "../../utils/errors.js";

export const sendOtp = async ({ mobile }) => {
  const admin = await repo.findAdminByMobile(mobile);
  const user = await repo.findUserByMobile(mobile);

  if (!admin && !user) {
    throw NotFound("User not found");
  }

  if (admin && !admin.isActive) {
    throw Unauthorized("Admin disabled");
  }

  if (user && !user.isActive) {
    throw Unauthorized("User disabled");
  }

  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });

  await redis.set(`otp:${mobile}`, otp, "EX", 300);

  console.log("OTP:", otp);

  return {
    success: true,
    message: "OTP sent successfully",
  };
};

export const verifyOtp = async ({ mobile, otp }) => {
  const storedOtp = await redis.get(`otp:${mobile}`);

  if (!storedOtp) {
    throw BadRequest("OTP expired or not found");
  }

  if (storedOtp !== otp) {
    throw Unauthorized("Invalid OTP");
  }

  // CHECK ADMIN FIRST
  let admin = await repo.findAdminByMobile(mobile);

  if (admin) {
    if (!admin.isActive) throw Unauthorized("Admin disabled");

    const token = jwt.sign(
      {
        id: admin.id,
        role: "SUPER_ADMIN",
        type: "ADMIN",
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    await redis.del(`otp:${mobile}`);

    return {
      success: true,
      token,
      userType: "ADMIN",
      admin,
    };
  }

  // CHECK USER
  let user = await repo.findUserByMobile(mobile);

  if (user) {
    if (!user.isActive) throw Unauthorized("User disabled");

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        type: "USER",
        geographyId: user.geographyId,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    await redis.del(`otp:${mobile}`);

    return {
      success: true,
      token,
      userType: "USER",
      user,
    };
  }

  throw NotFound("User not found");
};