import { useEffect, useState } from "react";

import {
  Navigate,
  Outlet,
} from "react-router";

import { Loader2 } from "lucide-react";

import { useAuthStore } from "@/store/auth.store.js";

import { getMe } from "@/services/auth.service.js";

export default function ProtectedRoute() {
  const { token, isAuthenticated } = useAuthStore();

  const [verifiedToken, setVerifiedToken] = useState(null);

  const [error, setError] = useState("");

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!token || !isAuthenticated) return;

    let active = true;

    setError("");

    getMe()
      .then(() => {
        if (active) {
          setVerifiedToken(token);
        }
      })
      .catch((error) => {
        if (!active) return;

        if (error.response?.status !== 401) {
          setError("Unable to verify your session.");
        }
      });

    return () => {
      active = false;
    };

  }, [token, isAuthenticated, attempt]);

  if (!token || !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">

        <p className="text-sm text-muted-foreground">
          {error}
        </p>

        <button
          className="text-sm text-primary underline"
          onClick={() => setAttempt((prev) => prev + 1)}
        >
          Try again
        </button>

      </div>
    );
  }

  if (verifiedToken !== token) {
    return (
      <div className="flex min-h-screen items-center justify-center">

        <Loader2 className="size-7 animate-spin text-primary" />

      </div>
    );
  }

  return <Outlet />;
}