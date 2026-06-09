import express from "express";

import authMiddleware
  from "../../middlewares/auth.middleware.js";

import allowRoles
  from "../../middlewares/rbac.middleware.js";

import {
  getAllLogs,
  getLogsByUser,
} from "./activity.controller.js";

const router =
  express.Router();

router.get(
  "/all",

  authMiddleware,

  allowRoles("SUPER_ADMIN"),

  getAllLogs
);

router.get(
  "/user/:userId",

  authMiddleware,

  allowRoles("SUPER_ADMIN"),

  getLogsByUser
);

export default router;