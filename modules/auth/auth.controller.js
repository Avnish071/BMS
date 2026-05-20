import asyncHandler from "../../utils/asyncHandler.js";

import * as service from "./auth.service.js";

export const sendOtp = asyncHandler(
  async (req, res) => {
    const data = await service.sendOtp(
      req.body
    );

    return res.status(200).json(data);
  }
);

export const verifyOtp = asyncHandler(
  async (req, res) => {
    const data = await service.verifyOtp(
      req.body
    );

    return res.status(200).json(data);
  }
);