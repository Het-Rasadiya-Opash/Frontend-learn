import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getAllVideos = async (params = {}) => {
  try {
    const response = await axios.get(`${BASE_URL}/videos`, { params });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch videos");
  }
};

export const getVideoById = async (videoId) => {
  try {
    const response = await axios.get(`${BASE_URL}/videos/${videoId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch video");
  }
};

export const uploadVideo = async (videoData) => {
  try {
    const response = await axios.post(`${BASE_URL}/videos`, videoData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to upload video");
  }
};

export const updateVideo = async (videoId, videoData) => {
  try {
    const response = await axios.patch(`${BASE_URL}/videos/${videoId}`, videoData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update video");
  }
};

export const deleteVideo = async (videoId) => {
  try {
    const response = await axios.delete(`${BASE_URL}/videos/${videoId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete video");
  }
};

export const togglePublishStatus = async (videoId) => {
  try {
    const response = await axios.patch(`${BASE_URL}/videos/toggle/publish/${videoId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to toggle publish status");
  }
};
