import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import { Dashboard, Adware, Ai, Analiysis, Dynamic, Log, Prevention, Ransomware, Report, Threat } from "../pages";
import Login, { getAuthToken } from "../pages/login";

const ProtectedRoute = () => {
  if (!getAuthToken()) return <Navigate to="/login" replace />;
  return <Outlet />;
};

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/adware" element={<Adware />} />
            <Route path="/ai" element={<Ai />} />
            <Route path="/analiysis" element={<Analiysis />} />
            <Route path="/dynamic" element={<Dynamic />} />
            <Route path="/log" element={<Log />} />
            <Route path="/prevention" element={<Prevention />} />
            <Route path="/ransomware" element={<Ransomware />} />
            <Route path="/report" element={<Report />} />
            <Route path="/threat" element={<Threat />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRouter;
