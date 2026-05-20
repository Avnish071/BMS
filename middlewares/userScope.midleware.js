import prisma from "../config/prisma.js";

import { Forbidden } from "../utils/errors.js";

import { userCreationRules } from "../utils/userCreationRules.js";

const userScopeMiddleware =
  async (
    req,
    res,
    next
  ) => {
    try {

      //
      // SUPER ADMIN BYPASS
      //
      if (
        req.admin?.role ===
        "SUPER_ADMIN"
      ) {
        return next();
      }

      const {
        geographyId,
        role,
      } = req.body;

      //
      // FIND TARGET GEOGRAPHY
      //
      let currentGeo =
        await prisma.geography.findUnique({
          where: {
            id: geographyId,
          },
        });

      if (!currentGeo) {
        throw Forbidden(
          "Invalid geography"
        );
      }

      //
      // CHECK USER ROLE CREATION
      //
      const allowedRoles =
        userCreationRules[
          req.user.role
        ];

      if (
        !allowedRoles.includes(
          role
        )
      ) {
        throw Forbidden(
          `You cannot create ${role}`
        );
      }

      //
      // CHECK GEOGRAPHY ACCESS
      //
      while (
        currentGeo
      ) {

        if (
          currentGeo.id ===
          req.user.geographyId
        ) {
          return next();
        }

        if (
          !currentGeo.parentId
        ) {
          break;
        }

        currentGeo =
          await prisma.geography.findUnique({
            where: {
              id:
                currentGeo.parentId,
            },
          });
      }

      throw Forbidden(
        "Access denied"
      );

    } catch (err) {
      next(err);
    }
  };

export default userScopeMiddleware;