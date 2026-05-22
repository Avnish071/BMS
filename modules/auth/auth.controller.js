import asyncHandler from "../../utils/asyncHandler.js";

import {
  successResponse,
} from "../../utils/apiResponse.js";

import * as authService from "./auth.service.js";

//
// SEND OTP
//
export const sendOtp =
  asyncHandler(
    async (
      req,
      res
    ) => {

      const data =
        await authService.sendOtp(
          req.body
        );

      return successResponse(
        res,
        data,
        "OTP sent successfully"
      );
    }
  );

//
// VERIFY OTP
//
export const verifyOtp =
  asyncHandler(
    async (
      req,
      res
    ) => {

      const data =
        await authService.verifyOtp(
          req.body
        );

      return successResponse(
        res,
        data,
        "Login successful"
      );
    }
  );