import express from "express";
import { postVideoOnX } from "../controllers/x.controller.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.post(
  "/video",
  upload.single("video"),
  postVideoOnX
);

export default router;
