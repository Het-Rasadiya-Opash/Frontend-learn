import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div>{user ? <div>{children}</div> : <div>{navigate("/login")}</div>}</div>
  );
};

export default ProtectedRoute;
