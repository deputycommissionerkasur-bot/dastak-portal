import { Routes, Route } from "react-router-dom";

import App from "../App";

// Authentication
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

// Protected Route
import ProtectedRoute from "../components/Auth/ProtectedRoute";

// Public Pages
import SubmitComplaint from "../pages/SubmitComplaint/SubmitComplaint";
import TrackComplaint from "../pages/TrackComplaint/TrackComplaint";
import Departments from "../pages/Departments/Departments";
import AboutKasur from "../pages/AboutKasur/AboutKasur";

// Citizen
import CitizenDashboard from "../pages/Dashboard/CitizenDashboard";

// Admin Layout
import AdminLayout from "../components/Admin/AdminLayout";

// Admin Pages
import Dashboard from "../pages/Admin/Dashboard";
import Complaints from "../pages/Admin/Complaints";
import UserManagement from "../pages/Admin/UserManagement";
import Reports from "../pages/Admin/Reports";
import Settings from "../pages/Admin/Settings";

export default function AppRouter() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Protected Routes */}

      <Route element={<ProtectedRoute />}>

        <Route
          path="/"
          element={<App />}
        />

        <Route
          path="/submit"
          element={<SubmitComplaint />}
        />

        <Route
          path="/track"
          element={<TrackComplaint />}
        />

        <Route
          path="/departments"
          element={<Departments />}
        />

        <Route
          path="/about"
          element={<AboutKasur />}
        />

        <Route
          path="/dashboard"
          element={<CitizenDashboard />}
        />

        {/* Admin Console */}

        <Route
          path="/admin"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<Dashboard />}
          />

          <Route
            path="complaints"
            element={<Complaints />}
          />

<Route
  path="users"
  element={<UserManagement />}
/>

          <Route
            path="departments"
            element={<Departments />}
          />

          <Route
            path="reports"
            element={<Reports />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />
        </Route>

      </Route>

    </Routes>
  );
}