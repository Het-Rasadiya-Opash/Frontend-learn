import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.VITE_USER_API_BASE_URL;

export const getVideoComments = async (videoId, params = {}) => {
  try {
    const response = await axios.get(`${BASE_URL}/comments/${videoId}`, { params });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch comments");
  }
};

export const addComment = async (videoId, content) => {
  try {
    const response = await axios.post(`${BASE_URL}/comments/${videoId}`, { content });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to add comment");
  }
};

export const updateComment = async (commentId, content) => {
  try {
    const response = await axios.patch(`${BASE_URL}/comments/c/${commentId}`, { content });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update comment");
  }
};

export const deleteComment = async (commentId) => {
  try {
    const response = await axios.delete(`${BASE_URL}/comments/c/${commentId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete comment");
  }
};
