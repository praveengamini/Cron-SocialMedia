import fs from "fs";
import { twitterClient } from "../config/x.config.js";
import axios from "axios";
import path from "path";
import os from "os";

export const uploadVideoToX = async (videoPath) => {
  const mediaId = await twitterClient.v1.uploadMedia(videoPath, {
    mimeType: "video/mp4",
    longVideo: true // IMPORTANT
  });

  return mediaId;
};

export const postVideoToX = async (caption, mediaId) => {
  const tweet = await twitterClient.v2.tweet({
    text: caption,
    media: {
      media_ids: [mediaId]
    }
  });

  return tweet;
};

export const postVideoToXFromUrl = async (caption, videoUrl) => {
  const tempDir = os.tmpdir();
  const tempFile = path.join(tempDir, `x_video_${Date.now()}.mp4`);
  const response = await axios.get(videoUrl, { responseType: 'stream' });
  const writer = fs.createWriteStream(tempFile);
  response.data.pipe(writer);
  await new Promise((resolve, reject) => {
    writer.on('finish', resolve);
    writer.on('error', reject);
  });

  const mediaId = await uploadVideoToX(tempFile);
  await postVideoToX(caption, mediaId);

  fs.unlinkSync(tempFile);
};
