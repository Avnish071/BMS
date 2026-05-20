import prisma from "../../config/prisma.js";

export const createUser = async (data) => {
  return prisma.user.create({
    data,

    include: {
      geography: true,
      address: true,
    },
  });
};

export const findUserByMobile = async (mobile) => {
  return prisma.user.findUnique({
    where: { mobile },
  });
};

export const findGeographyById = async (id) => {
  return prisma.geography.findUnique({
    where: { id },
  });
};

export const getAllUsers = async ({ skip, limit }) => {
  return prisma.user.findMany({
    skip,
    take: limit,

    orderBy: {
      createdAt: "desc",
    },

    include: {
      geography: true,
      address: true,
    },
  });
};

export const countUsers = async () => {
  return prisma.user.count();
};