import asyncHandler from "../../utils/asyncHandler.js";

import { successResponse, createdResponse } from "../../utils/apiResponse.js";

import * as userService from "./user.service.js";

//
// CREATE USER
//
export const createUser = asyncHandler(async (req, res) => {

  const data = await userService.createUser({
    body: req.body,

    creator: req.user,
  });

  return createdResponse(res, data, "User created successfully");
});

//
// GET ALL USERS
//
export const getAllUsers = asyncHandler(async (req, res) => {
  const data = await userService.getAllUsers();

  return successResponse(res, data, "Users fetched successfully");
});

export const getUserById = asyncHandler(async (req, res) => {
  const data = await userService.getUserById(req.params.id);

  return successResponse(res, data, "User fetched successfully");
});


//
// GET USER BY MOBILE
//
export const getUserByMobile =
  asyncHandler(async (req, res) => {

    const { mobile } = req.params;

    const data =
      await userService.getUserByMobile(mobile);

    return successResponse(
      res,
      data,
      "User fetched successfully"
    );
  });

  export const searchUsersByMobile = asyncHandler(async (req, res) => {
  const { mobile } = req.query;

  const data = await userService.searchUsersByMobile(mobile);

  return successResponse(res, data, "Users fetched successfully");
});