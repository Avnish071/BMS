import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";

import userScopeMiddleware from "../../middlewares/userScope.midleware.js";

import { createUser, getAllUsers } from "./user.controller.js";

const router = express.Router();

router.post(
  "/create",

  authMiddleware,

  userScopeMiddleware,

  createUser,
);

router.get(
  "/all",

  authMiddleware,

  getAllUsers,
);

export default router;
