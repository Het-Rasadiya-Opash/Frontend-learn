import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserPlaylists } from "../services/playlists";
import { Link } from "react-router-dom";

const MyPlaylist = () => {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchPlaylists();
    }
  }, [user]);

  const fetchPlaylists = async () => {
    try {
      const data = await getUserPlaylists(user._id);
      console.log("Fetched playlists:", data);
      setPlaylists(data);
    } catch (error) {
      console.error("Failed to fetch playlists:", error);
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

export default MyPlaylist;
