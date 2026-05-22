import { Unauthorized } from "../utils/errors.js";

export const requireAdmin = (req, res, next) => {
  try {
    if (!req.admin || !req.admin.id) {
      throw Unauthorized("Admin access required");
    }

    next();
  } catch (err) {
    next(err);
  }
};