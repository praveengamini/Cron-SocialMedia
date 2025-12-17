import {
  createLinkPost
} from "../services/linkedin.service.js";
import { uploadVideoToCloudinary } from "../services/cloudinary.service.js";
import axios from "axios";
import {
  getAccessToken,
  getUserURN,
  registerVideoUpload,
  uploadVideo,
  createVideoPost
} from "../services/linkedin.service.js";
import fs from "fs"
export const linkedinLogin = (req, res) => {
  const params = new URLSearchParams({
    response_type: "code",
    client_id: process.env.LINKEDIN_CLIENT_ID,
    redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
    scope: "openid profile w_member_social"
  });

  const url = `https://www.linkedin.com/oauth/v2/authorization?${params.toString()}`;
  console.log("OAuth URL:", url);

  res.redirect(url);
};


export const linkedinCallback = async (req, res, next) => {
  try {
    const { code } = req.query;

    console.log("AUTH CODE:", code);
    console.log("CLIENT ID:", process.env.LINKEDIN_CLIENT_ID);

    const token = await getAccessToken(code);
    res.json({ token });
  } catch (err) {
    console.error("TOKEN ERROR:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || err.message);
  }
};





export const postVideoViaCloudinary = async (req, res) => {
  try {
    const { token, caption } = req.body;
    const videoPath = req.file.path;

    // 1. Upload to Cloudinary
    const { url } = await uploadVideoToCloudinary(videoPath);

    // 2. Get LinkedIn user URN
    const userUrn = await getUserURN(token);

    // 3. Create LinkedIn link post
    await createLinkPost(token, userUrn, caption, url);

    // Cleanup local file
    fs.unlinkSync(videoPath);

    res.json({
      success: true,
      videoUrl: url
    });

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json(err.response?.data || err.message);
  }
};

