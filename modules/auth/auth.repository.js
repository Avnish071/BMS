import prisma from "../../config/prisma.js";

//
// FIND ADMIN
//
export const findAdminByMobile =
  async (mobile) => {

    return prisma.admin.findUnique({
      where: {
        mobile,
      },
    });
  };

//
// FIND USER
//
export const findUserByMobile =
  async (mobile) => {

    return prisma.user.findUnique({
      where: {
        mobile,
      },

      include: {
        geography: true,
      },
    });
  };