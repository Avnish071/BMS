import prisma from "../../config/prisma.js";

// FIND USER BY MOBILE
export const findUserByMobile = (mobile) => {
  return prisma.user.findUnique({
    where: {
      mobile,
    },
  });
};
// CREATE USER
export const createUser = (data) => {
  return prisma.user.create(data);
};
// FIND USER BY ID
export const findUserById = (id) => {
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
// GET ALL USERS
export const getAllUsers = () => {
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
// GET USERS BY CREATOR
export const getUsersByCreator = (creatorId) => {
  return prisma.user.findMany({
    where: {
      createdById: creatorId,
    },

    include: {
      geography: true,
      address: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
};
// FIND USER BY MOBILE WITH DETAILS
export const findUserByMobileWithDetails = (mobile) => {
  return prisma.user.findUnique({
    where: {
      mobile,
    },

    include: {
      geography: true,
      address: true,
    },
  });
};
export const findUsersByMobile = (mobile) => {
  return prisma.user.findMany({
    where: {
      mobile: {
        startsWith: mobile,
      },
    },
    include: {
      geography: true,
      address: true,
    },
    take: 10,
    orderBy: {
      createdAt: "desc",
    },
  });
};


export const findUsersByGeographyIds =
  async (geographyIds) => {

    return prisma.user.findMany({

      where: {

        geographyId: {
          in: geographyIds,
        },
      },

      include: {

        geography: true,

        address: true,
      },

      orderBy: {

        createdAt: "desc",
      },
    });
  };

//
// GET ALL GEOGRAPHIES
//
export const findAllGeographies =
  async () => {

    return prisma.geography.findMany({

      select: {

        id: true,

        parentId: true,
      },
    });
  };