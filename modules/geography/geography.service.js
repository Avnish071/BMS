import prisma from "../../config/prisma.js";

import * as repository from "./geography.repository.js";

import {
  NotFound,
  BadRequest,
} from "../../utils/errors.js";

//
// CREATE GEOGRAPHY
//
export const createGeography =
  async ({
    body,
  }) => {

    const geography =
      await prisma.geography.create({
        data: {

          name:
            body.name,

          type:
            body.type,

          parentId:
            body.parentGeographyId || null,
        },
      });

    return geography;
  };

//
// GET ALL GEOGRAPHIES
//
export const getAllGeographies =
  async ({
    page,
    limit,
  }) => {

    const skip =
      (page - 1) * limit;

    const [
      geographies,
      total,
    ] =
      await Promise.all([

        repository.findManyGeographies({
          skip,
          limit,
        }),

        repository.countGeographies(),
      ]);

    return {

      geographies,

      pagination: {

        total,

        page,

        limit,

        totalPages:
          Math.ceil(
            total / limit
          ),
      },
    };
  };

//
// GET SINGLE GEOGRAPHY
//
export const getGeographyById =
  async (id) => {

    const geography =
      await repository.findGeographyById(
        id
      );

    if (!geography) {
      throw NotFound(
        "Geography not found"
      );
    }

    return geography;
  };

//
// GET CHILD GEOGRAPHIES
//
export const getChildGeographies =
  async (id) => {

    return repository.findChildGeographies(
      id
    );
  };

//
// UPDATE GEOGRAPHY
//
export const updateGeography =
  async ({
    id,
    body,
  }) => {

    const existing =
      await repository.findGeographyById(
        id
      );

    if (!existing) {
      throw NotFound(
        "Geography not found"
      );
    }

    const updated =
      await prisma.geography.update({
        where: {
          id,
        },

        data: {

          name:
            body.name,

          updatedAt:
            new Date(),
        },
      });

    return updated;
  };

//
// DELETE GEOGRAPHY
//
export const deleteGeography =
  async (id) => {

    const existing =
      await repository.findGeographyById(
        id
      );

    if (!existing) {
      throw NotFound(
        "Geography not found"
      );
    }

    //
    // CHECK CHILDREN
    //
    const children =
      await repository.findChildGeographies(
        id
      );

    if (
      children.length > 0
    ) {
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

    return null;
  };
  //
// GET ACCESSIBLE GEOGRAPHIES
//
export const getAccessibleGeographies =
  async (admin) => {

    return repository.findAccessibleGeographies({
      geographyId:
        admin.geographyId,

      role:
        admin.role,
    });
  };