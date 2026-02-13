import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.VITE_USER_API_BASE_URL;

export const createTweet = async (content) => {
  try {
    const response = await axios.post(`${BASE_URL}/tweets`, { content });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create tweet");
  }
};

export const getUserTweets = async (userId, params = {}) => {
  try {
    const response = await axios.get(`${BASE_URL}/tweets/user/${userId}`, { params });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch tweets");
  }
};

export const updateTweet = async (tweetId, content) => {
  try {
    const response = await axios.patch(`${BASE_URL}/tweets/${tweetId}`, { content });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update tweet");
  }
};

export const deleteTweet = async (tweetId) => {
  try {
    const response = await axios.delete(`${BASE_URL}/tweets/${tweetId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete tweet");
  }
};
