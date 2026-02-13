import React, { useEffect, useState } from "react";
import { getChannelVideos } from "../services/users";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const MyChannel = () => {
  const [channelData, setChannelData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchChannelData();
    }
  }, [user]);

  const fetchChannelData = async () => {
    try {
      const data = await getChannelVideos(user._id);
      setChannelData(data);
    } catch (error) {
      console.error("Failed to fetch channel data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Please login to view your channel</div>;

  return (
    <>
    </>
  );
};

export default MyChannel;
