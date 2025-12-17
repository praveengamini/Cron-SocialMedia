import mongoose from "mongoose";

const scheduledPostSchema = new mongoose.Schema({
  caption: String,
  videoUrl: String,

  // ✅ JUST STORE THE TOKEN
  linkedinAccessToken: String,

  platforms: {
    linkedin: Boolean,
    x: Boolean
  },

  scheduledAt: Date,

  status: {
    type: String,
    enum: ["PENDING", "POSTED", "FAILED"],
    default: "PENDING"
  }
});

export default mongoose.model("ScheduledPost", scheduledPostSchema);
