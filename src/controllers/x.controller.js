import fs from "fs";
import { uploadVideoToX, postVideoToX } from "../services/x.service.js";

export const postVideoOnX = async (req, res) => {
  try {
    const { caption } = req.body;
    const videoPath = req.file.path;

    const mediaId = await uploadVideoToX(videoPath);
    const tweet = await postVideoToX(caption, mediaId);

    fs.unlinkSync(videoPath);

    res.json({
      success: true,
      tweetId: tweet.data.id
    });

  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
};
