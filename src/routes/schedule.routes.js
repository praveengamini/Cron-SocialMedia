import express from "express";
import { upload } from "../middlewares/upload.middleware.js";
import { schedulePost } from "../controllers/schedule.controller.js";

const router = express.Router();

router.post("/schedule-post", upload.single("video"), schedulePost);

export default router;
