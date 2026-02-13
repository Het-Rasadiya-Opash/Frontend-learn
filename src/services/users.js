import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const loginUser = async (credentials) => {
  try {
    const response = await axios.post(`${BASE_URL}/users/login`, credentials);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Login failed");
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${BASE_URL}/users/register`, userData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Registration failed");
  }
};

export const logoutUser = async () => {
  try {
    const response = await axios.post(`${BASE_URL}/users/logout`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Logout failed");
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/users/current-user`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to get user");
  }
};

export const changePassword = async (oldPassword, newPassword) => {
  try {
    const response = await axios.post(`${BASE_URL}/users/change-password`, {
      oldPassword,
      newPassword,
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to change password",
    );
  }
};

export const updateAccountDetails = async (fullName, email) => {
  try {
    const response = await axios.patch(`${BASE_URL}/users/update-account`, {
      fullName,
      email,
    });
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to update account",
    );
  }
};

export const updateAvatar = async (avatarFile) => {
  try {
    const formData = new FormData();
    formData.append("avatar", avatarFile);
    const response = await axios.patch(`${BASE_URL}/users/avatar`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to update avatar");
  }
};

export const updateCoverImage = async (coverImageFile) => {
  try {
    const formData = new FormData();
    formData.append("coverImage", coverImageFile);
    const response = await axios.patch(
      `${BASE_URL}/users/cover-image`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to update cover image",
    );
  }
};

export const getUserChannelProfile = async (username) => {
  try {
    const response = await axios.get(`${BASE_URL}/users/c/${username}`);
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch channel profile",
    );
  }
};

export const getWatchHistory = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/users/history`);
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch watch history",
    );
  }
};

export const getChannelStats = async (channelId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/dashboard/stats/${channelId}`,
    );
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch stats");
  }
};

export const getChannelVideos = async (channelId, params = {}) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/dashboard/videos/${channelId}`,
      { params },
    );
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch channel videos",
    );
  }
};
