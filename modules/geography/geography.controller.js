import asyncHandler from "../../utils/asyncHandler.js";

import * as geographyService from "./geography.service.js";

import {
  createdResponse,
  successResponse,
} from "../../utils/apiResponse.js";

//
// CREATE GEOGRAPHY
//
export const createGeography =
  asyncHandler(async (req, res) => {

    const data =
      await geographyService.createGeography({
        body: req.body,
      });

    return createdResponse(
      res,
      data,
      "Geography created successfully"
    );
  });

//
// GET ALL GEOGRAPHIES
//
export const getAllGeographies =
  asyncHandler(async (req, res) => {

    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 10;

    const data =
      await geographyService.getAllGeographies({
        page,
        limit,
      });

    return successResponse(
      res,
      data,
      "Geographies fetched successfully"
    );
  });

//
// GET SINGLE GEOGRAPHY
//
export const getGeographyById =
  asyncHandler(async (req, res) => {

    const data =
      await geographyService.getGeographyById(
        req.params.id
      );

    return successResponse(
      res,
      data,
      "Geography fetched successfully"
    );
  });

//
// GET CHILD GEOGRAPHIES
//
export const getChildGeographies =
  asyncHandler(async (req, res) => {

    const data =
      await geographyService.getChildGeographies(
        req.params.id
      );

    return successResponse(
      res,
      data,
      "Child geographies fetched successfully"
    );
  });

//
// GET ACCESSIBLE GEOGRAPHIES
//
export const getAccessibleGeographies =
  asyncHandler(async (req, res) => {

    const data =
      await geographyService.getAccessibleGeographies(
        req.admin
      );

    return successResponse(
      res,
      data,
      "Accessible geographies fetched successfully"
    );
  });

//
// UPDATE GEOGRAPHY
//
export const updateGeography =
  asyncHandler(async (req, res) => {

    const data =
      await geographyService.updateGeography({
        id: req.params.id,
        body: req.body,
      });

    return successResponse(
      res,
      data,
      "Geography updated successfully"
    );
  });

//
// DELETE GEOGRAPHY
//
export const deleteGeography =
  asyncHandler(async (req, res) => {

    const data =
      await geographyService.deleteGeography(
        req.params.id
      );

    return successResponse(
      res,
      data,
      "Geography deleted successfully"
    );
  });