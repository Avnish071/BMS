import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";

import allowRoles from "../../middlewares/rbac.middleware.js";

import geoScopeMiddleware from "../../middlewares/geoScope.middleware.js";

import {

  createGeography,

  getAllGeographies,

  getGeographyById,

  getChildGeographies,

  getAccessibleGeographies,

  updateGeography,

  deleteGeography,

} from "./geography.controller.js";

const router =
  express.Router();

//
// CREATE GEOGRAPHY
//
router.post(

  "/create",

  authMiddleware,

  allowRoles(
    "SUPER_ADMIN"
  ),

  geoScopeMiddleware,

  createGeography
);

//
// GET ACCESSIBLE GEOGRAPHIES
// IMPORTANT FOR DROPDOWNS
//
router.get(

  "/accessible",

  authMiddleware,

  getAccessibleGeographies
);


//
// GET ALL GEOGRAPHIES
//
router.get(

  "/getallgeographies",

  authMiddleware,

  getAllGeographies
);

//
// GET SINGLE GEOGRAPHY
//
router.get(

  "/:id",

  authMiddleware,

  getGeographyById
);

//
// GET CHILD GEOGRAPHIES
//
router.get(

  "/children/:id",

  authMiddleware,

  getChildGeographies
);

//
// UPDATE GEOGRAPHY
//
router.put(

  "/update/:id",

  authMiddleware,

  allowRoles(
    "SUPER_ADMIN"
  ),

  updateGeography
);

//
// DELETE GEOGRAPHY
//
router.delete(

  "/delete/:id",

  authMiddleware,

  allowRoles(
    "SUPER_ADMIN"
  ),

  deleteGeography
);

export default router;