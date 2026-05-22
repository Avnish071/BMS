import prisma from "../../config/prisma.js";

//
// FIND USER BY MOBILE
//
export const findUserByMobile =
  (mobile) => {

    return prisma.user.findUnique({
      where: {
        mobile,
      },
    });
  };

//
// CREATE USER
//
export const createUser =
  (data) => {

    return prisma.user.create(data);
  };

//
// FIND USER BY ID
//
export const findUserById =
  (id) => {

    return prisma.user.findUnique({

      where: {
        id,
      },

      include: {
        geography: true,
        address: true,
      },
    });
  };

//
// GET ALL USERS
//
export const getAllUsers =
  () => {

    return prisma.user.findMany({

      include: {
        geography: true,
        address: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });
  };