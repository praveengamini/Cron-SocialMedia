import fs from "fs";
import axios from "axios";
import { linkedinAxios } from "../utils/axiosClient.js";
import { linkedinConfig } from "../config/linkedin.config.js";
import qs from "qs";
import path from "path";
import os from "os";

export const getAccessToken = async (code) => {
  const body = qs.stringify({
    grant_type: "authorization_code",
    code,
    redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
    client_id: process.env.LINKEDIN_CLIENT_ID,
    client_secret: process.env.LINKEDIN_CLIENT_SECRET
  });

  const res = await axios.post(
    "https://www.linkedin.com/oauth/v2/accessToken",
    body,
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );

  return {
    accessToken: res.data.access_token,
    refreshToken: res.data.refresh_token,
    expiresIn: res.data.expires_in // seconds
  };
};


export const getUserURN = async (accessToken) => {
  const res = await axios.get(
    "https://api.linkedin.com/v2/userinfo",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    }
  );

  return `urn:li:person:${res.data.sub}`;
};


export const registerVideoUpload = async (accessToken, userUrn) => {
  const api = linkedinAxios(accessToken);

  const res = await api.post("/assets?action=registerUpload", {
    registerUploadRequest: {
      owner: userUrn,
      recipes: ["urn:li:digitalmediaRecipe:feedshare-video"],
      serviceRelationships: [
        {
          relationshipType: "OWNER",
          identifier: "urn:li:userGeneratedContent"
        }
      ]
    }
  });

  const uploadUrl =
    res.data.value.uploadMechanism[
      "com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"
    ].uploadUrl;

  const asset = res.data.value.asset;

  return { uploadUrl, asset };
};

export const uploadVideo = async (uploadUrl, filePath) => {
  await axios.put(uploadUrl, fs.createReadStream(filePath), {
    headers: { "Content-Type": "video/mp4" },
    maxBodyLength: Infinity
  });
};

export const createVideoPost = async (
  accessToken,
  userUrn,
  asset,
  caption
) => {
  const api = linkedinAxios(accessToken);

  await api.post("/ugcPosts", {
    author: userUrn,
    lifecycleState: "PUBLISHED",
    specificContent: {
      "com.linkedin.ugc.ShareContent": {
        shareCommentary: { text: caption },
        shareMediaCategory: "VIDEO",
        media: [{ status: "READY", media: asset }]
      }
    },
    visibility: {
      "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
    }
  });
};

export const createLinkPost = async (token, userUrn, text, link) => {
  await axios.post(
    "https://api.linkedin.com/v2/ugcPosts",
    {
      author: userUrn,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: {
            text
          },
          shareMediaCategory: "ARTICLE",
          media: [
            {
              status: "READY",
              originalUrl: link
            }
          ]
        }
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
      }
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  );
};
export const postToLinkedIn = async ({
  accessToken,
  caption,
  videoUrl
}) => {
  try {
    console.log("Starting LinkedIn post for video:", videoUrl);
    // 1. Get user URN
    const userUrn = await getUserURN(accessToken);
    console.log("Got user URN:", userUrn);

    // 2. Create post with Cloudinary URL
    await createLinkPost(accessToken, userUrn, caption, videoUrl);
    console.log("Created LinkedIn post");
  } catch (err) {
    console.error("LinkedIn post failed:", err.response?.data || err.message);
    throw err;
  }
};


export const refreshLinkedInAccessToken = async (refreshToken) => {
  const body = qs.stringify({
    grant_type: "refresh_token",
    refresh_token: refreshToken,
    client_id: process.env.LINKEDIN_CLIENT_ID,
    client_secret: process.env.LINKEDIN_CLIENT_SECRET
  });

  const res = await axios.post(
    "https://www.linkedin.com/oauth/v2/accessToken",
    body,
    { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
  );

  return {
    accessToken: res.data.access_token,
    expiresIn: res.data.expires_in
  };
};
