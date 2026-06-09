import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/user/user.routes.js";
import geographyRoutes from "./modules/geography/geography.routes.js";
import excelRoutes from "./modules/excelUpload/excel.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import activityRoutes from "./modules/activityLogs/activity.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));
app.get("/", (req, res) => {
  res.json({ message: "API running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/auth/user", userRoutes);
app.use("/api/auth/geography", geographyRoutes);
app.use("/api/auth/excel", excelRoutes);
app.use("/api/auth/activity", activityRoutes);

app.use(errorMiddleware);

export default app;
