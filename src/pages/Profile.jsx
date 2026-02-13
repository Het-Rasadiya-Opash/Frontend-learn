import React, { useState, useEffect } from "react";
import { getUserChannelProfile } from "../services/users";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");

  const fetchProfile = async (usernameToFetch) => {
    if (!usernameToFetch.trim()) return;

    setLoading(true);
    setError("");
    try {
      const data = await getUserChannelProfile(usernameToFetch);
      setProfile(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchProfile(username);
  };

  return <></>;
};

export default Profile;
