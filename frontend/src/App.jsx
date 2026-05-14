import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import ThreatsPage from "./pages/ThreatsPage";
import VaultPage from "./pages/VaultPage";
import BreachesPage from "./pages/BreachesPage";
import AccessPage from "./pages/AccessPage";
import CompliancePage from "./pages/CompliancePage";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("shieldbox_token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <>
      <div className="fixed inset-x-0 top-0 h-0.5 z-50 bg-[var(--brand)] scroll-progress-bar" />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/dashboard/threats" element={<ProtectedRoute><ThreatsPage /></ProtectedRoute>} />
        <Route path="/dashboard/vault" element={<ProtectedRoute><VaultPage /></ProtectedRoute>} />
        <Route path="/dashboard/breaches" element={<ProtectedRoute><BreachesPage /></ProtectedRoute>} />
        <Route path="/dashboard/access" element={<ProtectedRoute><AccessPage /></ProtectedRoute>} />
        <Route path="/dashboard/compliance" element={<ProtectedRoute><CompliancePage /></ProtectedRoute>} />
      </Routes>
    </>
  );
}