import prisma from "../config/prisma.js";

export const logActivity = async ({
  performedById,
  action,
  entity,
  entityId = null,
  description = "",
  metadata = null,
  ipAddress = null,
}) => {
  try {
    await prisma.activityLog.create({
      data: {
        performedById,
        action,
        entity,
        entityId,
        description,
        metadata,
        ipAddress,
      },
    });
  } catch (error) {
    console.log("Activity log failed:", error.message);
  }
};