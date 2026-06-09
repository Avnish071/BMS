import otpGenerator from "otp-generator";
import jwt from "jsonwebtoken";

import redis from "../../config/redis.js";

import * as repo from "./auth.repository.js";

import { logActivity } from "../../utils/activityLogger.js";

import { NotFound, Unauthorized, BadRequest } from "../../utils/errors.js";

// ROLE LEVELS

const getRoleLevel = (role) => {
  const levels = {
    LOK_SABHA_USER: 1,
    VIDHAN_SABHA_USER: 2,
    BLOCK_USER: 3,
    PANCHAYAT_USER: 4,
    BOOTH_USER: 5,
  };

  return levels[role] || 0;
};

// SEND OTP
export const sendOtp = async ({ mobile }) => {
  // CHECK ADMIN
  const admin = await repo.findAdminByMobile(mobile);

  // CHECK USER
  const user = await repo.findUserByMobile(mobile);

  if (!admin && !user) {
    throw NotFound("User not found");
  }

  // ADMIN STATUS
  if (admin && !admin.isActive) {
    throw Unauthorized("Admin disabled");
  }

  // USER STATUS
  if (user && !user.isActive) {
    throw Unauthorized("User disabled");
  }

  // GENERATE OTP
  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });

  // SAVE OTP
  await redis.set(`otp:${mobile}`, otp, "EX", 300);

  console.log("OTP:", otp);

  // RETURN ONLY DATA
  return null;
};

// VERIFY OTP
export const verifyOtp = async ({ mobile, otp }) => {
  // GET STORED OTP
  const storedOtp = await redis.get(`otp:${mobile}`);

  if (!storedOtp) {
    throw BadRequest("OTP expired or not found");
  }

  // INVALID OTP
  if (storedOtp !== otp) {
    throw Unauthorized("Invalid OTP");
  }

  // ADMIN LOGIN
  // ADMIN LOGIN
  const admin = await repo.findAdminByMobile(mobile);

  if (admin) {
    if (!admin.isActive) {
      throw Unauthorized("Admin disabled");
    }

    const token = jwt.sign(
      {
        id: admin.id,
        role: admin.role,
        type: "ADMIN",
        level: 0,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    //
    // ACTIVITY LOG
    //
    await logActivity({
      performedById: null,
      action: "LOGIN",
      entity: "ADMIN",
      entityId: admin.id,
      description: `${admin.name} logged in`,
    });

    await redis.del(`otp:${mobile}`);

    return {
      token,
      userType: "ADMIN",
      user: admin,
    };
  }
  // USER LOGIN
  const user = await repo.findUserByMobile(mobile);

  if (user) {
    if (!user.isActive) {
      throw Unauthorized("User disabled");
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        type: "USER",
        geographyId: user.geographyId,
        level: getRoleLevel(user.role),
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    //
    // ACTIVITY LOG
    //
    await logActivity({
      performedById: user.id,
      action: "LOGIN",
      entity: "USER",
      entityId: user.id,
      description: `${user.name} logged in`,
    });

    await redis.del(`otp:${mobile}`);

    return {
      token,

      userType: "USER",

      user,
    };
  }

  throw NotFound("User not found");
};
