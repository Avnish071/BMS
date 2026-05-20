import prisma from "../config/prisma.js";

import {
  BadRequest,
  NotFound,
  Forbidden,
} from "../utils/errors.js";

import {
  geographyParentRules,
} from "../utils/geographyParentRules.js";

const geoScopeMiddleware =
  async (
    req,
    res,
    next
  ) => {
    try {

      //
      // ONLY SUPER_ADMIN
      //
      if (
        req.admin.role !==
        "SUPER_ADMIN"
      ) {
        throw Forbidden(
          "Only SUPER_ADMIN can create geography"
        );
      }

      const {
        type,
        parentGeographyId,
      } = req.body;

      //
      // TYPE REQUIRED
      //
      if (!type) {
        throw BadRequest(
          "Type is required"
        );
      }

      //
      // ROOT LEVEL
      //
      if (
        type ===
        "LOK_SABHA"
      ) {
        return next();
      }

      //
      // PARENT REQUIRED
      //
      if (
        !parentGeographyId
      ) {
        throw BadRequest(
          "Parent geography ID required"
        );
      }

      //
      // FIND PARENT
      //
      const parentGeo =
        await prisma.geography.findUnique(
          {
            where: {
              id:
                parentGeographyId,
            },
          }
        );

      //
      // NOT FOUND
      //
      if (!parentGeo) {
        throw NotFound(
          "Parent geography not found"
        );
      }

      //
      // VALIDATE HIERARCHY
      //
      const expectedParentType =
        geographyParentRules[
          type
        ];

      if (
        parentGeo.type !==
        expectedParentType
      ) {
        throw BadRequest(
          `${type} must be created under ${expectedParentType}`
        );
      }

      next();

    } catch (err) {
      next(err);
    }
  };

export default geoScopeMiddleware;