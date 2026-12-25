import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router";

import {
  ArrowRight,
  Loader2,
  CircleAlert,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import PasswordInput from "@/components/auth/PasswordInput";

import { useAuthStore } from "@/store/auth.store.js";

export default function LoginPage() {
  const navigate = useNavigate();

  const { login, isLoading } = useAuthStore();

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setError("");

    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Welcome back!");

      navigate("/dashboard", {
        replace: true,
      });

    } catch (error) {
      setError(
        error.response?.data?.message ||
        error.message ||
        "Unable to login. Please try again."
      );
    }
  };

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-3xl font-semibold tracking-tight">
          Welcome back
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">

          Enter your credentials to access your workspace.

        </p>

      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive"
        >

          <CircleAlert className="mt-0.5 size-4 shrink-0" />

          {error}

        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div className="space-y-2">

          <Label htmlFor="email">
            Email address
          </Label>

          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            disabled={isLoading}
            required
            className="h-11"
          />

        </div>

        <div className="space-y-2">

          <Label htmlFor="password">
            Password
          </Label>

          <PasswordInput
            id="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            disabled={isLoading}
            required
          />

        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="h-11 w-full"
        >

          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign in
              <ArrowRight className="size-4" />
            </>
          )}

        </Button>

      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">

        Don't have an account?{" "}

        <Link
          to="/register"
          className="font-medium text-primary hover:underline"
        >
          Create account
        </Link>

      </p>

    </div>
  );
}