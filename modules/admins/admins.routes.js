import express from "express";
import * as controller from "./admins.controller.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import allowRoles from "../../middlewares/rbac.middleware.js";


const router = express.Router();


router.post(
  "/admins",

  authMiddleware,

  allowRoles(
    "SUPER_ADMIN",
    "GEO_ADMIN"
  ),

  controller.createAdmin
);

export default router;