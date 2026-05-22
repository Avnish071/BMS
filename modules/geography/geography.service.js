import prisma from "../../config/prisma.js";
import * as repository from "./geography.repository.js";

import {
  BadRequest,
  NotFound,
} from "../../utils/errors.js";

//
// CREATE
//


import {
  geographyHierarchyRules,
} from "../../utils/geographyHierarchyRules.js";

//
// CREATE GEOGRAPHY
//
export const createGeography =
  async (body) => {

    const {
      name,
      type,
      code,
      parentId,

      //
      // ONLY FOR ROOT
      //
      state,
      district,
      subDistrict,
      villageTown,
      pincode,
      latitude,
      longitude,
    } = body;

    //
    // EXPECTED PARENT
    //
    const expectedParent =
      geographyHierarchyRules[type];

    //
    // ROOT VALIDATION
    //
    if (
      expectedParent === null &&
      parentId
    ) {
      throw BadRequest(
        `${type} cannot have parent`
      );
    }

    //
    // NON ROOT VALIDATION
    //
    let parent = null;

    if (expectedParent !== null) {

      if (!parentId) {

        throw BadRequest(
          `${type} requires parent geography`
        );
      }

      parent =
        await prisma.geography.findUnique({

          where: {
            id: parentId,
          },
        });

      if (!parent) {

        throw BadRequest(
          "Parent geography not found"
        );
      }

      //
      // TYPE VALIDATION
      //
      if (
        parent.type !== expectedParent
      ) {

        throw BadRequest(
          `${type} must be under ${expectedParent}`
        );
      }
    }

    //
    // CREATE
    //
    const geography =
      await prisma.geography.create({

        data: {

          name,
          type,
          code,

          parentId:
            parentId || null,

          //
          // ROOT LOCATION
          //
          state:
            parent
              ? parent.state
              : state,

          district:
            parent
              ? parent.district
              : district,

          subDistrict:
            parent
              ? parent.subDistrict
              : subDistrict,

          villageTown:
            parent
              ? parent.villageTown
              : villageTown,

          pincode:
            parent
              ? parent.pincode
              : pincode,

          latitude:
            parent
              ? parent.latitude
              : latitude,

          longitude:
            parent
              ? parent.longitude
              : longitude,
        },
      });

    return geography;
  };

//
// GET ALL
//
export const getAllGeographies = async () => {

  return prisma.geography.findMany({
    include: {
      parent: true,
      children: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

//
// GET SINGLE
//
export const getGeographyById = async (id) => {

  const geography =
    await prisma.geography.findUnique({
      where: {
        id,
      },
      include: {
        parent: true,
        children: true,
      },
    });

  if (!geography) {
    throw NotFound("Geography not found");
  }

  return geography;
};

//
// GET CHILDREN
//
export const getChildGeographies = async (id) => {

  return prisma.geography.findMany({
    where: {
      parentId: id,
    },
  });
};

//
// ACCESSIBLE GEOGRAPHIES
//
export const getAccessibleGeographies =
  async ({
    geographyId,
    role,
  }) => {

    return repository.findAccessibleGeographies({
      geographyId,
      role,
    });
  };
//
// UPDATE
//
export const updateGeography = async ({
  id,
  body,
}) => {

  const existing =
    await prisma.geography.findUnique({
      where: {
        id,
      },
    });

  if (!existing) {
    throw NotFound("Geography not found");
  }

  return prisma.geography.update({
    where: {
      id,
    },
    data: {
      name: body.name,
    },
  });
};

//
// DELETE
//
export const deleteGeography = async (id) => {

  const existing =
    await prisma.geography.findUnique({
      where: {
        id,
      },
    });

  if (!existing) {
    throw NotFound("Geography not found");
  }

  //
  // CHECK CHILDREN
  //
  const children =
    await prisma.geography.findMany({
      where: {
        parentId: id,
      },
    });

  if (children.length > 0) {
    throw BadRequest(
      "Cannot delete geography with child geographies"
    );
  }

  //
  // CHECK USERS
  //
  const users =
    await prisma.user.count({
      where: {
        geographyId: id,
      },
    });

  if (users > 0) {
    throw BadRequest(
      "Cannot delete geography with users"
    );
  }

  await prisma.geography.delete({
    where: {
      id,
    },
  });

  return true;
};