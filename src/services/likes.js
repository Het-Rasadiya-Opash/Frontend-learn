import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.VITE_USER_API_BASE_URL;

export const toggleVideoLike = async (videoId) => {
  try {
    const response = await axios.post(`${BASE_URL}/likes/toggle/v/${videoId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to toggle video like");
  }
};

export const toggleCommentLike = async (commentId) => {
  try {
    const response = await axios.post(`${BASE_URL}/likes/toggle/c/${commentId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to toggle comment like");
  }
};

export const toggleTweetLike = async (tweetId) => {
  try {
    const response = await axios.post(`${BASE_URL}/likes/toggle/t/${tweetId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to toggle tweet like");
  }
};

export const getLikedVideos = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/likes/videos`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch liked videos");
  }
};
