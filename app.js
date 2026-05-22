import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes.js"
import userRoutes from "./modules/user/user.routes.js"
import geographyRoutes from "./modules/geography/geography.routes.js"
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
  res.json({ message: "API running" });
});


app.use('/auth',authRoutes)
app.use('/api/auth/user',userRoutes)
app.use(
  "/api/auth/geography",
  geographyRoutes
);


app.use(errorMiddleware);

export default app;