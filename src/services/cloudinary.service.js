import cloudinary from "../config/cloudinary.js";

export const uploadVideoToCloudinary = async (filePath) => {
  const result = await cloudinary.uploader.upload(filePath, {
    resource_type: "video"
  });

  return {
    url: result.secure_url,
    thumbnail: result.secure_url.replace(".mp4", ".jpg")
  };
};
