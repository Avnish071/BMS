import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";
import { Unauthorized } from "../utils/errors.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw Unauthorized("Unauthorized");
    }

 const token = authHeader.split(" ")[1];

if (!token) {
  throw Unauthorized("Token missing");
}

const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);

    // ADMIN LOGIN
    if (decoded.type === "ADMIN") {
      const admin = await prisma.admin.findUnique({
        where: { id: decoded.id },
      });

      if (!admin || !admin.isActive) {
        throw Unauthorized("Admin not found or disabled");
      }

      req.user = {
        id: admin.id,
        name: admin.name,
        mobile: admin.mobile,
        role: admin.role,
        type: "ADMIN",
      };

      return next();
    }

    // USER LOGIN
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!user || !user.isActive) {
      throw Unauthorized("User not found or disabled");
    }

    req.user = {
      id: user.id,
      name: user.name,
      mobile: user.mobile,
      role: user.role,
      geographyId: user.geographyId,
      type: "USER",
    };

    next();
  } catch (err) {
    next(err);
  }
};

export default authMiddleware;