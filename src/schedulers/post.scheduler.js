import cron from "node-cron";
import ScheduledPost from "../models/ScheduledPost.js";
import { postToLinkedIn } from "../services/linkedin.service.js";
import { postVideoToXFromUrl } from "../services/x.service.js";

cron.schedule("* * * * *", async () => {
  const now = new Date();

  const posts = await ScheduledPost.find({
    scheduledAt: { $lte: now },
    status: "PENDING"
  });

  for (const post of posts) {
    try {
      await postToLinkedIn({
        accessToken: post.linkedinAccessToken,
        caption: post.caption,
        videoUrl: post.videoUrl
      });

      await postVideoToXFromUrl(post.caption, post.videoUrl);

      post.status = "POSTED";
      await post.save();

      console.log("Posted:", post._id);

    } catch (err) {
      console.error("Posting failed:", err.message);

      post.status = "FAILED";
      await post.save();
    }
  }
});
