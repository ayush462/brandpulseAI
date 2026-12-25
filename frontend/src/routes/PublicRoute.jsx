import {
  Navigate,
  Outlet,
} from "react-router";

import { useAuthStore } from "@/store/auth.store.js";

export default function PublicRoute() {
  const { isAuthenticated, token } = useAuthStore();

  if (isAuthenticated && token) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}