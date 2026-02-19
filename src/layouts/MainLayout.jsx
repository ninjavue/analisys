import React from "react";
import { Outlet } from "react-router-dom";
import Aside from "./Aside";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-white dark:bg-gray-900">
      <Aside />
      <div className="flex-1 flex flex-col min-w-0" style={{overflowY: "scroll", minHeight: '100vh', maxHeight: "100vh"}}>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
