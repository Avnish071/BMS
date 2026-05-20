import prisma from "../../config/prisma.js";

export const findByMobile = (
  mobile
) => {
  return prisma.admin.findUnique({
    where: {
      mobile,
    },
  });
};

export const create = (data) => {
  return prisma.admin.create({
    data,
  });
};