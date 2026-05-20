import * as repo from "./admins.repository.js";

import {
  Conflict,
} from "../../utils/errors.js";

export const createAdmin =
  async ({
    body,
    loggedInAdmin,
  }) => {

    const existingAdmin =
      await repo.findByMobile(
        body.mobile
      );

    if (existingAdmin) {
      throw Conflict(
        "Mobile already exists"
      );
    }

    const admin =
      await repo.create({
        ...body,

        createdById:
          loggedInAdmin.id,
      });

    return admin;
  };