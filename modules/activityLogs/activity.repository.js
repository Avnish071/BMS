import prisma from "../../config/prisma.js";

export const createActivityLog =
  async (data) => {

    return prisma.activityLog.create({
      data,
    });
  };

export const getAllLogs =
  async () => {

    return prisma.activityLog.findMany({

      include: {
        performedBy: {
          select: {
            id: true,
            name: true,
            role: true,
          },
        },
      },

      orderBy: {
        createdAt: "desc",
      },
    });
  };

export const getLogsByUser =
  async (userId) => {

    return prisma.activityLog.findMany({

      where: {
        performedById: userId,
      },

      include: {
        performedBy: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });
  };