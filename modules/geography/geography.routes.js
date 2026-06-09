import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";

import allowRoles from "../../middlewares/rbac.middleware.js";

import {validate} from "../../middlewares/validate.middleware.js";
import {
  createGeographySchema,
} from "./geography.schema.js";

import {
  createGeography,
  getAllGeographies,
  getGeographyById,
  getChildGeographies,
  updateGeography,
  deleteGeography,
  getAccessibleGeographies,
  getMyGeographyTree,
} from "./geography.controller.js";

const router = express.Router();

// CREATE GEOGRAPHY
router.post(
  "/create",
  authMiddleware,
  allowRoles("SUPER_ADMIN"),
  validate(createGeographySchema),
  createGeography
);

// GET ALL
router.get(
  "/all",
  authMiddleware,
  getAllGeographies
);

// ACCESSIBLE GEOGRAPHIES
router.get(
  "/accessible",
  authMiddleware,
  getAccessibleGeographies
);


// GET CHILDREN
router.get(
  "/children/:id",
  authMiddleware,
  getChildGeographies
);

// GET FULL TREE
router.get(

  "/my-tree",

  authMiddleware,

  getMyGeographyTree
);


// GET SINGLE

router.get(
  "/:id",
  authMiddleware,
  getGeographyById
);

// UPDATE

router.put(
  "/update/:id",
  authMiddleware,
  allowRoles("SUPER_ADMIN"),
  updateGeography
);


// DELETE

router.delete(
  "/delete/:id",
  authMiddleware,
  allowRoles("SUPER_ADMIN"),
  deleteGeography
);

export default router;