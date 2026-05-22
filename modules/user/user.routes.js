import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";

import { validate } from "../../middlewares/validate.middleware.js";

import userScopeMiddleware from "../../middlewares/userScope.midleware.js";

import { createUserSchema } from "./user.schema.js";

import {
  createUser,
  getAllUsers,
  getUserById,
  getUserByMobile,
  searchUsersByMobile,
} from "./user.controller.js";

const router = express.Router();

//
// CREATE USER
//
router.post(
  "/create",

  authMiddleware,

  validate(createUserSchema),

  userScopeMiddleware,

  createUser,
);

//
// GET ALL USERS
//
router.get(
  "/all",

  authMiddleware,

  getAllUsers,
);

//
// GET USER BY ID
//
router.get(
  "/:id",

  authMiddleware,

  getUserById,
);
router.get(
  "/mobile/:mobile",

  authMiddleware,

  getUserByMobile,
);
router.get("/search", authMiddleware, searchUsersByMobile);
export default router;
