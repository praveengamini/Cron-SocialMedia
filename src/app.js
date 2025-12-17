import xRoutes from "./routes/x.routes.js";
import express from "express";
import dotenv from "dotenv";
import linkedinRoutes from "./routes/linkedin.routes.js";
import scheduleRoutes from "./routes/schedule.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/auth", linkedinRoutes);
app.use("/linkedin", linkedinRoutes);
app.use("/x", xRoutes);

// ✅ THIS WAS MISSING
app.use("/schedule", scheduleRoutes);

app.use(errorMiddleware);

export default app;
