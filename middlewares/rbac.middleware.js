import { Forbidden } from "../utils/errors.js";

const allowRoles =
  (...roles) =>
  (req, res, next) => {

    if (!req.user) {
      throw Forbidden("Unauthorized");
    }

    if (!roles.includes(req.user.role)) {
      throw Forbidden("Access denied");
    }

    next();
  };

export default allowRoles;