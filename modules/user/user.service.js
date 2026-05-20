import prisma from "../../config/prisma.js";

import * as repository from "./user.repository.js";

import { BadRequest, NotFound } from "../../utils/errors.js";

export const createUser = async ({ body, currentUser }) => {
  // MOBILE EXISTS
  const existingUser = await repository.findUserByMobile(body.mobile);

  if (existingUser) {
    throw BadRequest("Mobile already registered");
  }

  // GEOGRAPHY EXISTS
  const geography = await repository.findGeographyById(body.geographyId);

  if (!geography) {
    throw NotFound("Geography not found");
  }

  // CREATE USER
  const user = await prisma.user.create({
    data: {
      // BASIC
      name: body.name,

      age: body.age,

      gender: body.gender,

      dob: body.dob ? new Date(body.dob) : null,

      mobile: body.mobile,

      alternateMobile: body.alternateMobile,

      whatsappPrimary: body.whatsappPrimary || false,

      whatsappAlternate: body.whatsappAlternate || false,

      aadhaarNumber: body.aadhaarNumber,

      photo: body.photo,

      aadhaarDocument: body.aadhaarDocument,

      // EDUCATION
      educationLevel: body.educationLevel,

      role: body.role,

      // GEOGRAPHY
      geographyId: body.geographyId,

      // HIERARCHY
      createdById: currentUser?.id || null,

      // ADDRESS
      address: body.address
        ? {
            create: {
              addressLine1: body.address.addressLine1,

              addressLine2: body.address.addressLine2,

              wardNumber: body.address.wardNumber,

              pincode: body.address.pincode,

              state: body.address.state,

              district: body.address.district,

              postOffice: body.address.postOffice,

              policeStation: body.address.policeStation,

              subDistrict: body.address.subDistrict,

              villageTown: body.address.villageTown,
            },
          }
        : undefined,
    },

    include: {
      geography: true,
      address: true,
    },
  });

  return user;
};

export const getAllUsers = async ({ page, limit }) => {
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    repository.getAllUsers({
      skip,
      limit,
    }),

    repository.countUsers(),
  ]);

  return {
    users,

    pagination: {
      total,

      page,

      limit,

      totalPages: Math.ceil(total / limit),
    },
  };
};
