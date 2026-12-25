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

export default function RegisterPage() {
  const navigate = useNavigate();

  const { register, isLoading } = useAuthStore();

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (form.name.trim().length < 2) {
      return setError(
        "Name must contain at least 2 characters."
      );
    }

    if (form.password.length < 8) {
      return setError(
        "Password must contain at least 8 characters."
      );
    }

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Account created successfully!");

      navigate("/dashboard", {
        replace: true,
      });

    } catch (error) {
      setError(
        error.response?.data?.message ||
        error.message ||
        "Unable to create account."
      );
    }
  };

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-3xl font-semibold tracking-tight">
          Create your account
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">

          Start building your intelligent marketing workspace.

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

          <Label htmlFor="name">
            Full name
          </Label>

          <Input
            id="name"
            name="name"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            disabled={isLoading}
            required
            className="h-11"
          />

        </div>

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
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            disabled={isLoading}
            required
            minLength={8}
          />

          <p className="text-xs text-muted-foreground">

            Must contain at least 8 characters.

          </p>

        </div>

        <div className="space-y-2">

          <Label htmlFor="confirmPassword">
            Confirm password
          </Label>

          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={form.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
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
              Creating account...
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="size-4" />
            </>
          )}

        </Button>

      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">

        Already have an account?{" "}

        <Link
          to="/login"
          className="font-medium text-primary hover:underline"
        >
          Sign in
        </Link>

      </p>

    </div>
  );
}