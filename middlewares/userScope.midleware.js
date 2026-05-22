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
        req.user.role === "SUPER_ADMIN"
      ) {
        return next();
      }

      const {
        geographyId,
        role,
      } = req.body;

      //
      // ROLE CREATION CHECK
      //
      const allowedRoles =
        userCreationRules[
          req.user.role
        ] || [];

      console.log(
        "REQ USER:",
        req.user
      );

      console.log(
        "ROLE FROM TOKEN:",
        req.user.role
      );

      console.log(
        "REQUESTED ROLE:",
        JSON.stringify(role)
      );

      console.log(
        "ALLOWED:",
        JSON.stringify(allowedRoles)
      );

      console.log(
        "INCLUDES:",
        allowedRoles.includes(role)
      );

      //
      // BLOCK INVALID ROLE CREATION
      //
      if (
        !allowedRoles.includes(role)
      ) {

        throw Forbidden(
          `You cannot create ${role}`
        );
      }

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
      // HIERARCHY CHECK
      //
      while (currentGeo) {

        console.log(
          "CURRENT GEO:",
          currentGeo.name
        );

        console.log(
          "CURRENT GEO ID:",
          currentGeo.id
        );

        console.log(
          "USER GEO ID:",
          req.user.geographyId
        );

        //
        // USER HAS ACCESS
        //
        if (
          currentGeo.id ===
          req.user.geographyId
        ) {

          return next();
        }

        //
        // ROOT REACHED
        //
        if (!currentGeo.parentId) {
          break;
        }

        //
        // MOVE TO PARENT
        //
        currentGeo =
          await prisma.geography.findUnique({
            where: {
              id: currentGeo.parentId,
            },
          });
      }

      //
      // OUTSIDE REGION
      //
      throw Forbidden(
        "You cannot create users outside your region"
      );

    } catch (err) {

      next(err);
    }
  };

export default userScopeMiddleware;