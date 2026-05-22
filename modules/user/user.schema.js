import { z } from "zod";

export const createUserSchema =
  z.object({

    //
    // REQUIRED
    //
    name:
      z.string().min(2),

    age:
      z.number(),

    gender:
      z.enum([
        "MALE",
        "FEMALE",
        "OTHER",
      ]),

    mobile:
      z.string().length(10),

    role:
      z.enum([
        "LOK_SABHA_USER",
        "VIDHAN_SABHA_USER",
        "BLOCK_USER",
        "PANCHAYAT_USER",
        "BOOTH_USER",
      ]),

    geographyId:
      z.string(),

    //
    // OPTIONAL
    //
    dob:
      z.string().optional(),

    alternateMobile:
      z.string().optional(),

    whatsappPrimary:
      z.boolean().optional(),

    whatsappAlternate:
      z.boolean().optional(),

    aadhaarNumber:
      z.string().optional(),

    voterIdNumber:
      z.string().optional(),

    photo:
      z.string().optional(),

    aadhaarDocument:
      z.string().optional(),

    voterIdDocument:
      z.string().optional(),

    educationLevel:
      z.enum([
        "NO_PRIOR_EDUCATION",
        "PRIMARY",
        "MIDDLE",
        "HIGH_SCHOOL",
        "INTERMEDIATE",
        "GRADUATE",
        "POST_GRADUATE",
        "OTHER",
      ]).optional(),

    address:
      z.object({

        addressLine1:
          z.string().optional(),

        addressLine2:
          z.string().optional(),

        wardNumber:
          z.string().optional(),

        pincode:
          z.string().optional(),

        state:
          z.string().optional(),

        district:
          z.string().optional(),

        postOffice:
          z.string().optional(),

        policeStation:
          z.string().optional(),

        subDistrict:
          z.string().optional(),

        villageTown:
          z.string().optional(),

      }).optional(),
  });