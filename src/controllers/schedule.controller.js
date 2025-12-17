import ScheduledPost from "../models/ScheduledPost.js";
import { uploadVideoToCloudinary } from "../services/cloudinary.service.js";
import fs from "fs";

export const schedulePost = async (req, res) => {
  try {
    const {
      caption,
      scheduledAt,
      linkedinAccessToken
    } = req.body;

    if (!linkedinAccessToken) {
      return res.status(400).json({
        message: "LinkedIn access token is required"
      });
    }

    const { url } = await uploadVideoToCloudinary(req.file.path);

    const post = await ScheduledPost.create({
      caption,
      videoUrl: url,
      linkedinAccessToken,
      scheduledAt: new Date(scheduledAt)
    });

    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      scheduledPostId: post._id
    });

  } catch (err) {
    res.status(500).json(err.message);
  }
};
