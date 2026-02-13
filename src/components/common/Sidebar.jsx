import React from "react";

const Sidebar = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <div>
        <h2 className="text-xl font-bold mb-4">Welcome, {user?.username}!</h2>
      </div>
    </>
  );
};

export default Sidebar;
