import asyncHandler
  from "../../utils/asyncHandler.js";

import {
  successResponse,
} from "../../utils/apiResponse.js";

import * as activityService
  from "./activity.service.js";

export const getAllLogs =
  asyncHandler(async (req, res) => {

    const data =
      await activityService.getAllLogs();

    return successResponse(
      res,
      data,
      "Logs fetched successfully"
    );
  });

export const getLogsByUser =
  asyncHandler(async (req, res) => {

    const data =
      await activityService.getLogsByUser(
        req.params.userId
      );

    return successResponse(
      res,
      data,
      "User logs fetched successfully"
    );
  });