import { Moon, Sun, Palette, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";

import { useThemeStore } from "@/store/theme.store.js";

const themes = [
  { name: "Emerald", value: "emerald", color: "#34d399" },
  { name: "Blue", value: "blue", color: "#60a5fa" },
  { name: "Violet", value: "violet", color: "#a78bfa" },
  { name: "Neutral", value: "neutral", color: "#a1a1aa" },
  { name: "Amber", value: "amber", color: "#fbbf24" },
  { name: "Rose", value: "rose", color: "#fb7185" },
];

export default function ThemeSelector() {
  const { mode, theme, setTheme, toggleMode } =
    useThemeStore();

  return (
    <div className="flex items-center gap-2">

      <Button
        variant="outline"
        size="icon"
        onClick={toggleMode}
        aria-label="Toggle colour mode"
      >
        {mode === "dark" ? (
          <Sun className="size-4" />
        ) : (
          <Moon className="size-4" />
        )}
      </Button>

      <DropdownMenu>

        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              aria-label="Select accent colour"
            />
          }
        >
          <Palette className="size-4" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-44"
        >

          <DropdownMenuGroup>

            <DropdownMenuLabel>
              Accent colour
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            {themes.map((item) => (
              <DropdownMenuItem
                key={item.value}
                onClick={() => setTheme(item.value)}
                className="cursor-pointer gap-2"
              >
                <span
                  className="size-4 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />

                <span>{item.name}</span>

                {theme === item.value && (
                  <Check className="ml-auto size-4" />
                )}
              </DropdownMenuItem>
            ))}

          </DropdownMenuGroup>

        </DropdownMenuContent>

      </DropdownMenu>

    </div>
  );
}