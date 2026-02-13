import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const createPlaylist = async (name, description) => {
  try {
    const response = await axios.post(`${BASE_URL}/playlist`, { name, description });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to create playlist");
  }
};

export const getPlaylistById = async (playlistId) => {
  try {
    const response = await axios.get(`${BASE_URL}/playlist/${playlistId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch playlist");
  }
};

export const updatePlaylist = async (playlistId, name, description) => {
  try {
    const response = await axios.patch(`${BASE_URL}/playlist/${playlistId}`, { name, description });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update playlist");
  }
};

export const deletePlaylist = async (playlistId) => {
  try {
    const response = await axios.delete(`${BASE_URL}/playlist/${playlistId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to delete playlist");
  }
};

export const addVideoToPlaylist = async (videoId, playlistId) => {
  try {
    const response = await axios.patch(`${BASE_URL}/playlist/add/${videoId}/${playlistId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to add video to playlist");
  }
};

export const removeVideoFromPlaylist = async (videoId, playlistId) => {
  try {
    const response = await axios.patch(`${BASE_URL}/playlist/remove/${videoId}/${playlistId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to remove video from playlist");
  }
};

export const getUserPlaylists = async (userId) => {
  try {
    const response = await axios.get(`${BASE_URL}/playlist/user/${userId}`);
    console.log("User playlists response:",   response.data.data);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch user playlists");
  }
};
