export const linkedinConfig = {
  CLIENT_ID: process.env.LINKEDIN_CLIENT_ID,
  CLIENT_SECRET: process.env.LINKEDIN_CLIENT_SECRET,
  REDIRECT_URI: process.env.LINKEDIN_REDIRECT_URI,
  AUTH_URL: "https://www.linkedin.com/oauth/v2/authorization",
  TOKEN_URL: "https://www.linkedin.com/oauth/v2/accessToken",
  API_BASE: "https://api.linkedin.com/v2"
};
