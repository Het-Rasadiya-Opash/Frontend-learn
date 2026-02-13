import React, { useEffect, useState } from "react";
import { getChannelStats } from "../services/users";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const { error, setError, loading, setLoading, logout } = useAuth();
  const [dashboardState, setDashboardState] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?._id) return;

    const fetchStats = async () => {
      try {
        setLoading(true);
        setError("");
        const stats = await getChannelStats(user._id);
        console.log("Fetched dashboard stats:", stats);
        setDashboardState(stats);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user._id]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <>
      <Sidebar />
      <div className="ml-64 p-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        <div>
          {dashboardState && (
            <div className="mt-4">
              <p>totalLikes: {dashboardState.totalLikes}</p>
              <p>totalSubscribers: {dashboardState.totalSubscribers}</p>
              <p>totalVideos: {dashboardState.totalVideos}</p>
              <p>totalViews: {dashboardState.totalViews}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
