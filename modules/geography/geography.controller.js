import asyncHandler from "../../utils/asyncHandler.js";

import { successResponse, createdResponse } from "../../utils/apiResponse.js";

import * as geographyService from "./geography.service.js";

// CREATE
export const createGeography =
  asyncHandler(async (req, res) => {

    const data =
      await geographyService.createGeography({

        body: req.body,

        creator: req.user,
      });

    return createdResponse(

      res,

      data,

      "Geography created successfully"
    );
  });
// GET ALL
export const getAllGeographies = asyncHandler(async (req, res) => {
  const data = await geographyService.getAllGeographies(req.user);
  return successResponse(res, data, "Geographies fetched successfully");
});
// GET BY ID
export const getGeographyById = asyncHandler(async (req, res) => {
  const data = await geographyService.getGeographyById(req.params.id);

  return successResponse(res, data, "Geography fetched successfully");
});

// GET TREE
export const getMyGeographyTree = asyncHandler(async (req, res) => {
  const data = await geographyService.getMyGeographyTree(req.user);

  return successResponse(res, data, "Geography tree fetched successfully");
});

// GET CHILDREN
export const getChildGeographies = asyncHandler(async (req, res) => {
  const data = await geographyService.getChildGeographies(req.params.id);

  return successResponse(res, data, "Child geographies fetched successfully");
});

// ACCESSIBLE GEOGRAPHIES
export const getAccessibleGeographies = asyncHandler(async (req, res) => {
  const data = await geographyService.getAccessibleGeographies({
    geographyId: req.user.geographyId,

    role: req.user.role,
  });

  return successResponse(
    res,
    data,
    "Accessible geographies fetched successfully",
  );
});

// UPDATE
export const updateGeography = asyncHandler(async (req, res) => {
  const data = await geographyService.updateGeography({
    id: req.params.id,

    body: req.body,
  });

  return successResponse(res, data, "Geography updated successfully");
});

// DELETE
export const deleteGeography = asyncHandler(async (req, res) => {
  await geographyService.deleteGeography(req.params.id);

  return successResponse(res, null, "Geography deleted successfully");
});
