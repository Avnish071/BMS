import prisma from "../../config/prisma.js";

import * as repo from "./user.repository.js";

import { BadRequest, NotFound } from "../../utils/errors.js";
import { roleGeoMap } from "../../utils/roleGeoMap.js";
import { userCreationRules } from "../../utils/userCreationRules.js";
import { logActivity } from "../../utils/activityLogger.js";

//
// CREATE USER
//
const isWithinGeoScope =
  async (
    creatorGeoId,
    targetGeoId
  ) => {

    const allGeo =
      await prisma.geography.findMany({

        select: {
          id: true,
          parentId: true,
        },
      });

    const queue = [
      creatorGeoId,
    ];

    while (queue.length) {

      const current =
        queue.shift();

      if (
        current === targetGeoId
      ) {

        return true;
      }

      const children =
        allGeo.filter(
          (g) =>
            g.parentId === current
        );

      for (const child of children) {

        queue.push(
          child.id
        );
      }
    }

    return false;
  };

//
// CREATE USER
//
export const createUser =
  async ({
    body,
    creator,
  }) => {

    //
    // 1. MOBILE CHECK
    //
    const existingMobile =
      await prisma.user.findUnique({

        where: {
          mobile: body.mobile,
        },
      });

    if (existingMobile) {

      throw BadRequest(
        "Mobile already exists"
      );
    }

    //
    // 2. GEOGRAPHY CHECK
    //
    const geography =
      await prisma.geography.findUnique({

        where: {
          id: body.geographyId,
        },
      });

    if (!geography) {

      throw NotFound(
        "Geography not found"
      );
    }

    //
    // 3. ROLE PERMISSION CHECK
    //
    const allowedRoles =
      userCreationRules[
        creator.role
      ];

    if (
      !allowedRoles?.includes(
        body.role
      )
    ) {

      throw BadRequest(
        `You cannot create ${body.role}`
      );
    }

    //
    // 4. ROLE → GEOGRAPHY TYPE CHECK
    //
    const expectedGeoType =
      roleGeoMap[body.role];

    if (
      geography.type !==
      expectedGeoType
    ) {

      throw BadRequest(
        `${body.role} must be created only in ${expectedGeoType} geography`
      );
    }

    //
    // 5. GEO SCOPE CHECK
    //
    if (
      creator.role !==
      "SUPER_ADMIN"
    ) {

      const allowed =
        await isWithinGeoScope(

          creator.geographyId,

          body.geographyId
        );

      if (!allowed) {

        throw BadRequest(
          "You can only create users inside your own geography region"
        );
      }
    }

    //
    // 6. CREATE USER
    //
    const createdUser =
      await prisma.user.create({

        data: {

          name: body.name,

          age: body.age,

          gender: body.gender,

          dob:
            body.dob
              ? new Date(body.dob)
              : null,

          mobile:
            body.mobile,

          alternateMobile:
            body.alternateMobile,

          whatsappPrimary:
            body.whatsappPrimary ||
            false,

          whatsappAlternate:
            body.whatsappAlternate ||
            false,

          aadhaarNumber:
            body.aadhaarNumber,

          voterIdNumber:
            body.voterIdNumber,

          photo:
            body.photo,

          aadhaarDocument:
            body.aadhaarDocument,

          voterIdDocument:
            body.voterIdDocument,

          educationLevel:
            body.educationLevel,

          role:
            body.role,

          geographyId:
            body.geographyId,

          createdById:
            creator.role ===
            "SUPER_ADMIN"
              ? null
              : creator.id,

          address:
            body.address
              ? {
                  create:
                    body.address,
                }
              : undefined,
        },

        include: {

          geography: true,

          address: true,
        },
      });

    //
    // ACTIVITY LOG
    //
    await logActivity({

      performedById:
        creator.id,

      action: "CREATE",

      entity: "USER",

      entityId:
        createdUser.id,

      description:
        `${creator.name} created user ${createdUser.name}`,

      metadata: {

        createdUserRole:
          createdUser.role,

        geography:
          createdUser.geography?.name,
      },
    });

    return createdUser;
  };

export const getAllUsers = async () => {
  return repo.getAllUsers();
};

// GET USER BY MOBILE
export const getUserByMobile = async (mobile) => {
  const user = await repo.findUserByMobileWithDetails(mobile);

  if (!user) {
    throw NotFound("User not found");
  }

  return user;
};

export const searchUsersByMobile = async (mobile) => {
  const users = await repo.findUsersByMobile(mobile);

  return users;
};

export const getAccessibleGeographies = async ({ user }) => {
  const allGeographies = await repo.findAllGeographies();

  const allowedTypes = geoAccessRules[user.role] || [];

  //
  // SUPER ADMIN → full access
  //
  if (user.role === "SUPER_ADMIN") {
    return allGeographies;
  }

  return buildAccessibleTree({
    allGeographies,
    startGeoId: user.geographyId,
    allowedTypes,
  });
};

// BFS + FILTER LOGIC
const buildAccessibleTree = ({
  allGeographies,
  startGeoId,
  allowedTypes,
}) => {
  const result = [];
  const visited = new Set();
  const queue = [];

  //
  // start from children ONLY
  //
  const startChildren = allGeographies.filter(
    (g) => g.parentId === startGeoId
  );

  queue.push(...startChildren);

  while (queue.length) {
    const current = queue.shift();

    if (visited.has(current.id)) continue;
    visited.add(current.id);

    //
    // only include allowed types
    //
    if (allowedTypes.includes(current.type)) {
      result.push(current);
    }

    //
    // push children
    //
    const children = allGeographies.filter(
      (g) => g.parentId === current.id
    );

    queue.push(...children);
  }

  return result;
};


// GET USERS CREATED BY LOGGED USER
export const getMyUsers =
  async (user) => {

    //
    // SUPER ADMIN
    //
    if (
      user.role === "SUPER_ADMIN"
    ) {

      return repo.getAllUsers();
    }

    //
    // NORMAL USER
    //
    return repo.getUsersByCreator(
      user.id
    );
  };

  export const getHierarchyUsers =
  async (currentUser) => {

    //
    // SUPER ADMIN
    //
    if (
      currentUser.role ===
      "SUPER_ADMIN"
    ) {

      return prisma.user.findMany({

        include: {
          geography: true,
          address: true,
        },

        orderBy: {
          createdAt: "desc",
        },
      });
    }

    //
    // GET ALL GEOGRAPHIES
    //
    const allGeographies =
      await repo.findAllGeographies();

    //
    // BFS
    //
    const allowedGeoIds = [
      currentUser.geographyId,
    ];

    const queue = [
      currentUser.geographyId,
    ];

    while (queue.length > 0) {

      const currentGeoId =
        queue.shift();

      const children =
        allGeographies.filter(
          (g) =>
            g.parentId ===
            currentGeoId
        );

      for (const child of children) {

        allowedGeoIds.push(
          child.id
        );

        queue.push(child.id);
      }
    }

    //
    // GET USERS
    //
    return repo
      .findUsersByGeographyIds(
        allowedGeoIds
      );
  };