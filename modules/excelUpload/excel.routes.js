import express from "express";
import multer from "multer";
import authMiddleware from "../../middlewares/auth.middleware.js";
import allowRoles from "../../middlewares/rbac.middleware.js";
import { uploadExcelUsers, downloadUserTemplate } from "./excel.controller.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post(
  "/upload-users",
  authMiddleware,
  allowRoles(
    "SUPER_ADMIN",
    "VIDHAN_SABHA_USER",
    "BLOCK_USER",
    "PANCHAYAT_USER",
  ),
  upload.single("file"),
  uploadExcelUsers,
);
 
router.get("/user-template", authMiddleware, downloadUserTemplate);

export default router;
