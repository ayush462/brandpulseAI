import {
  UserRound,
  Mail,
  Palette,
  Check,
} from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import PageHeader from "@/components/common/PageHeader";

import { useAuthStore } from "@/store/auth.store.js";
import { useThemeStore } from "@/store/theme.store.js";

const themes = [
  { name: "Emerald", value: "emerald", color: "#34d399" },
  { name: "Blue", value: "blue", color: "#60a5fa" },
  { name: "Violet", value: "violet", color: "#a78bfa" },
  { name: "Neutral", value: "neutral", color: "#a1a1aa" },
  { name: "Amber", value: "amber", color: "#fbbf24" },
  { name: "Rose", value: "rose", color: "#fb7185" },
];

export default function SettingsPage() {
  const user = useAuthStore((state) => state.user);

  const {
    mode,
    theme,
    setMode,
    setTheme,
  } = useThemeStore();

  return (
    <div className="max-w-4xl space-y-6">

      <PageHeader
        title="Settings"
        description="Manage your account and workspace preferences."
      />

      {/* Account information */}

      <Card>

        <CardHeader>

          <CardTitle>
            Account information
          </CardTitle>

          <CardDescription>
            Your registered account details.
          </CardDescription>

        </CardHeader>

        <CardContent className="space-y-5">

          <div className="flex items-center gap-3">

            <UserRound className="size-5 text-muted-foreground" />

            <div>

              <p className="text-xs text-muted-foreground">
                Full name
              </p>

              <p className="mt-1 text-sm font-medium">
                {user?.name}
              </p>

            </div>

          </div>

          <div className="flex items-center gap-3">

            <Mail className="size-5 text-muted-foreground" />

            <div>

              <p className="text-xs text-muted-foreground">
                Email address
              </p>

              <p className="mt-1 text-sm font-medium">
                {user?.email}
              </p>

            </div>

          </div>

        </CardContent>

      </Card>

      {/* Appearance */}

      <Card>

        <CardHeader>

          <CardTitle className="flex items-center gap-2">

            <Palette className="size-5" />

            Appearance

          </CardTitle>

          <CardDescription>

            Customize your workspace appearance.

          </CardDescription>

        </CardHeader>

        <CardContent className="space-y-6">

          <div>

            <p className="mb-3 text-sm font-medium">
              Colour mode
            </p>

            <div className="flex gap-3">

              {["light", "dark"].map((item) => (
                <Button
                  key={item}
                  variant={
                    mode === item
                      ? "default"
                      : "outline"
                  }
                  onClick={() => setMode(item)}
                  aria-pressed={mode === item}
                  className="capitalize"
                >

                  {item}

                </Button>
              ))}

            </div>

          </div>

          <div>

            <p className="mb-3 text-sm font-medium">
              Accent colour
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

              {themes.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setTheme(item.value)}
                  aria-pressed={theme === item.value}
                  className={`flex items-center gap-3 rounded-lg border p-3 text-sm transition-colors ${
                    theme === item.value
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted"
                  }`}
                >

                  <span
                    className="size-5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />

                  {item.name}

                  {theme === item.value && (
                    <Check className="ml-auto size-4 text-primary" />
                  )}

                </button>
              ))}

            </div>

          </div>

        </CardContent>

      </Card>

    </div>
  );
}