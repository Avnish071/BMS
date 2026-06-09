import * as repository
  from "./activity.repository.js";

export const logActivity =
  async ({
    performedById,
    action,
    entity,
    entityId,
    description,
    metadata,
    ipAddress,
  }) => {

    return repository.createActivityLog({

      performedById,
      action,
      entity,
      entityId,
      description,
      metadata,
      ipAddress,
    });
  };

export const getAllLogs =
  async () => {

    return repository.getAllLogs();
  };

export const getLogsByUser =
  async (userId) => {

    return repository.getLogsByUser(userId);
  };