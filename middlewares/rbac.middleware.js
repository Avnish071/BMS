import { Forbidden } from "../utils/errors.js";

const allowRoles =
  (...roles) => {

    return (
      req,
      res,
      next
    ) => {

      try {

        //
        // ROLE CHECK
        //
        if (
          !roles.includes(
            req.admin.role
          )
        ) {
          return next(
            Forbidden(
              "You do not have permission"
            )
          );
        }

        next();

      } catch (err) {
        next(err);
      }
    };
  };

export default allowRoles;