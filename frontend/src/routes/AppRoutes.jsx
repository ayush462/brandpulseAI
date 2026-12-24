import {
  Routes,
  Route,
  Navigate,
} from "react-router";

import {
  Building2,
  Users,
  Search,
  ChartNoAxesCombined,
  Target,
  MessageSquare,
} from "lucide-react";

import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import DashboardPage from "@/pages/DashboardPage";
import SettingsPage from "@/pages/SettingsPage";

import AuthLayout from "@/layouts/AuthLayout";
import DashboardLayout from "@/layouts/DashboardLayout";

import PlaceholderPage from "@/components/common/PlaceholderPage";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Landing page */}

      <Route
        path="/"
        element={<LandingPage />}
      />

      {/* Authentication */}

      <Route element={<PublicRoute />}>

        <Route element={<AuthLayout />}>

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/register"
            element={<RegisterPage />}
          />

        </Route>

      </Route>

      {/* Protected dashboard */}

      <Route element={<ProtectedRoute />}>

        <Route
          path="/dashboard"
          element={<DashboardLayout />}
        >

          <Route
            index
            element={<DashboardPage />}
          />

          <Route
            path="brands"
            element={
              <PlaceholderPage
                title="My Brands"
                description="Manage your registered brands."
                icon={Building2}
              />
            }
          />

          <Route
            path="competitors"
            element={
              <PlaceholderPage
                title="Competitors"
                description="Discover and manage your competitors."
                icon={Users}
              />
            }
          />

          <Route
            path="research"
            element={
              <PlaceholderPage
                title="AI Research"
                description="Launch intelligent brand research."
                icon={Search}
              />
            }
          />

          <Route
            path="analysis"
            element={
              <PlaceholderPage
                title="Market Analysis"
                description="Explore structured market insights."
                icon={ChartNoAxesCombined}
              />
            }
          />

          <Route
            path="strategy"
            element={
              <PlaceholderPage
                title="AI Strategy"
                description="Generate actionable marketing strategies."
                icon={Target}
              />
            }
          />

          <Route
            path="chat"
            element={
              <PlaceholderPage
                title="AI Assistant"
                description="Interact with your brand knowledge."
                icon={MessageSquare}
              />
            }
          />

          <Route
            path="settings"
            element={<SettingsPage />}
          />

          <Route
            path="*"
            element={
              <Navigate to="/dashboard" replace />
            }
          />

        </Route>

      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}