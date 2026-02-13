import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getWatchHistory } from "../services/users";
import { Link } from "react-router-dom";

const WatchHistory = () => {
  const [watchHistory, setWatchHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchWatchHistory();
    }
  }, [user]);

  const fetchWatchHistory = async () => {
    setLoading(true);
    try {
      const data = await getWatchHistory();
      setWatchHistory(data.slice(0, 10));
    } catch (error) {
      console.error("Failed to fetch watch history:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return <></>;
};

export default WatchHistory;
