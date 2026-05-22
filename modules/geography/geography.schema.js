import { z } from "zod";

import {
  GeographyType,
} from "@prisma/client";

export const createGeographySchema =
  z
    .object({

      //
      // BASIC
      //
      name: z
        .string()
        .min(2, "Name is required"),

      type: z.nativeEnum(
        GeographyType
      ),


      //
      // HIERARCHY
      //
      parentId: z
        .string()
        .uuid("Invalid parentId")
        .optional(),

      //
      // LOCATION
      //
      state: z
        .string()
        .min(2, "State is required")
        .optional(),

      district: z
        .string()
        .min(2, "District is required")
        .optional(),

      pincode: z
        .string()
        .regex(
          /^[1-9][0-9]{5}$/,
          "Invalid pincode"
        )
        .optional(),

      //
      // OPTIONAL
      //
      subDistrict: z
        .string()
        .optional(),

      villageTown: z
        .string()
        .optional(),

      latitude: z
        .number()
        .optional(),

      longitude: z
        .number()
        .optional(),
    })

    //
    // CONDITIONAL VALIDATION
    //
    .superRefine(
      (data, ctx) => {

        //
        // ROOT
        //
        if (
          data.type ===
          "LOK_SABHA"
        ) {

          //
          // NO PARENT
          //
          if (
            data.parentId
          ) {

            ctx.addIssue({
              code:
                z.ZodIssueCode.custom,

              message:
                "LOK_SABHA cannot have parentId",

              path: [
                "parentId",
              ],
            });
          }

          //
          // REQUIRED ROOT LOCATION
          //
          if (!data.state) {

            ctx.addIssue({
              code:
                z.ZodIssueCode.custom,

              message:
                "State is required",

              path: [
                "state",
              ],
            });
          }

          if (
            !data.district
          ) {

            ctx.addIssue({
              code:
                z.ZodIssueCode.custom,

              message:
                "District is required",

              path: [
                "district",
              ],
            });
          }

          if (
            !data.pincode
          ) {

            ctx.addIssue({
              code:
                z.ZodIssueCode.custom,

              message:
                "Pincode is required",

              path: [
                "pincode",
              ],
            });
          }
        }

        //
        // CHILD TYPES
        //
        else {

          //
          // PARENT REQUIRED
          //
          if (
            !data.parentId
          ) {

            ctx.addIssue({
              code:
                z.ZodIssueCode.custom,

              message:
                `${data.type} requires parentId`,

              path: [
                "parentId",
              ],
            });
          }
        }
      }
    );