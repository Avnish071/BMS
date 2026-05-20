import asyncHandler from "../../utils/asyncHandler.js";

import * as userService from "./user.service.js";

import {
  createdResponse,
  successResponse,
} from "../../utils/apiResponse.js";

export const createUser =
  asyncHandler(
    async (
      req,
      res
    ) => {

      const data =
        await userService.createUser({

          body:
            req.body,

          currentUser:
            req.user,
        });

      return createdResponse(
        res,
        data,
        "User created successfully"
      );
    }
  );

export const getAllUsers =
  asyncHandler(
    async (
      req,
      res
    ) => {

      const page =
        Number(
          req.query.page
        ) || 1;

      const limit =
        Number(
          req.query.limit
        ) || 10;

      const data =
        await userService.getAllUsers({
          page,
          limit,
        });

      return successResponse(
        res,
        data,
        "Users fetched successfully"
      );
    }
  );