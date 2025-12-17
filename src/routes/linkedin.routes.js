import express from "express";
import {
  linkedinLogin,
  linkedinCallback,
  postVideoViaCloudinary
} from "../controllers/linkedin.controller.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/linkedin", linkedinLogin);
router.get("/linkedin/callback", linkedinCallback);

router.post(
  "/cloudinary-video",
  upload.single("video"),
  postVideoViaCloudinary
);

export default router;
