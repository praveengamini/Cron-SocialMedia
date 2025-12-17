import axios from "axios";

export const linkedinAxios = (accessToken) =>
  axios.create({
    baseURL: "https://api.linkedin.com/v2",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    }
  });
