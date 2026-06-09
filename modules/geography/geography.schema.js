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
      // OPTIONAL UNIQUE CODE
      //
      code: z
        .string()
        .optional(),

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
        // ROOT => STATE
        //
        if (
          data.type === "STATE"
        ) {

          //
          // STATE cannot have parent
          //
          if (
            data.parentId
          ) {

            ctx.addIssue({

              code:
                z.ZodIssueCode.custom,

              message:
                "STATE cannot have parentId",

              path: [
                "parentId",
              ],
            });
          }

          //
          // REQUIRED FIELDS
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
        // DISTRICT VALIDATION
        //
        if (
          data.type === "DISTRICT"
        ) {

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
        }

        //
        // ALL CHILD TYPES
        //
        if (
          data.type !== "STATE"
        ) {

          //
          // parentId required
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

