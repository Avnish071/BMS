import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";

import {validate} from "../../middlewares/validate.middleware.js";

import userScopeMiddleware from "../../middlewares/userScope.midleware.js";

import {
  createUserSchema,
} from "./user.schema.js";

import {

  createUser,

  getAllUsers,

  getUserById,

} from "./user.controller.js";

const router =
  express.Router();

//
// CREATE USER
//
router.post(

  "/user/create",

  authMiddleware,

  validate(createUserSchema),

  userScopeMiddleware,

  createUser
);

//
// GET ALL USERS
//
router.get(

  "/user/all",

  authMiddleware,

  getAllUsers
);

//
// GET USER BY ID
//
router.get(

  "/:id",

  authMiddleware,

  getUserById
);

export default router;