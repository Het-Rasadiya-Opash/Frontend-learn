import axios from "axios";

axios.defaults.withCredentials = true;

const BASE_URL = import.meta.env.VITE_USER_API_BASE_URL;

export const toggleSubscription = async (channelId) => {
  try {
    const response = await axios.post(`${BASE_URL}/subscriptions/c/${channelId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to toggle subscription");
  }
};

export const getChannelSubscribers = async (channelId) => {
  try {
    const response = await axios.get(`${BASE_URL}/subscriptions/c/${channelId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch subscribers");
  }
};

export const getSubscribedChannels = async (subscriberId) => {
  try {
    const response = await axios.get(`${BASE_URL}/subscriptions/u/${subscriberId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch subscribed channels");
  }
};
