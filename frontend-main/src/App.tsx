import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RoleBasedLoginForm } from "./app/components/RoleBasedLoginForm";
import AdminDashboard from "./pages/AdminDashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import OfficeDashboard from "./pages/OfficeDashboard";
import React from "react";

function ProtectedRole({
  children,
  allow,
}: {
  children: React.ReactNode;
  allow: string[];
}) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" replace />;
  if (!role || !allow.includes(role)) return <Navigate to="/login" replace />;

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<RoleBasedLoginForm />} />

        <Route
  path="/admin/*"
  element={
    <ProtectedRole allow={["admin"]}>
      <AdminDashboard />
    </ProtectedRole>
  }
/>

<Route
  path="/faculty/*"
  element={
    <ProtectedRole allow={["faculty"]}>
      <FacultyDashboard />
    </ProtectedRole>
  }
/>

<Route
  path="/student/*"
  element={
    <ProtectedRole allow={["student"]}>
      <StudentDashboard />
    </ProtectedRole>
  }
/>

<Route
  path="/office/*"
  element={
    <ProtectedRole allow={["office"]}>
      <OfficeDashboard />
    </ProtectedRole>
  }
/>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}