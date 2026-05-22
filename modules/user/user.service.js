import prisma from "../../config/prisma.js";

import * as repo from "./user.repository.js";

import {
  BadRequest,
  NotFound,
} from "../../utils/errors.js";

//
// CREATE USER
//
export const createUser =
  async ({
    body,
    creator,
  }) => {

    //
    // MOBILE EXISTS
    //
    const existingMobile =
      await repo.findUserByMobile(
        body.mobile
      );

    if (existingMobile) {
      throw BadRequest(
        "Mobile already exists"
      );
    }

    //
    // GEOGRAPHY EXISTS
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
    // CREATE USER
    //
    const user =
      await repo.createUser({

        data: {

          //
          // BASIC
          //
          name:
            body.name,

          age:
            body.age,

          gender:
            body.gender,

          dob:
            body.dob
              ? new Date(body.dob)
              : null,

          mobile:
            body.mobile,

          alternateMobile:
            body.alternateMobile,

          whatsappPrimary:
            body.whatsappPrimary || false,

          whatsappAlternate:
            body.whatsappAlternate || false,

          //
          // DOCUMENTS
          //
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

          //
          // EDUCATION
          //
          educationLevel:
            body.educationLevel,

          //
          // ROLE
          //
          role:
            body.role,

          //
          // GEOGRAPHY
          //
          geographyId:
            body.geographyId,

          //
          // HIERARCHY
          //
         createdById:
  creator.type === "ADMIN"
    ? null
    : creator.id,

          //
          // ADDRESS
          //
          address:
            body.address
              ? {
                  create: {

                    addressLine1:
                      body.address.addressLine1,

                    addressLine2:
                      body.address.addressLine2,

                    wardNumber:
                      body.address.wardNumber,

                    pincode:
                      body.address.pincode,

                    state:
                      body.address.state,

                    district:
                      body.address.district,

                    postOffice:
                      body.address.postOffice,

                    policeStation:
                      body.address.policeStation,

                    subDistrict:
                      body.address.subDistrict,

                    villageTown:
                      body.address.villageTown,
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


  export const getAllUsers =
  async () => {

    return repo.getAllUsers();
  };