import asyncHandler from "../../utils/asyncHandler.js";

import * as adminService from "./admins.service.js";

import {
  createdResponse,
} from "../../utils/apiResponse.js";

export const createAdmin =
  asyncHandler(async (req, res) => {

    const admin =
      await adminService.createAdmin({
        body: req.body,

        loggedInAdmin: req.admin,
      });

    return createdResponse(
      res,
      admin
    );
  });