import {
  ChevronsUpDown,
  Settings,
  LogOut,
  House,
} from "lucide-react";

import { useNavigate } from "react-router";
import { toast } from "sonner";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";

import { useAuthStore } from "@/store/auth.store.js";

export default function UserMenu() {
  const navigate = useNavigate();

  const { isMobile } = useSidebar();

  const { user, logout } = useAuthStore();

  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "U";

  const handleLogout = () => {
    logout();

    toast.success("Logged out successfully");

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <SidebarMenu>

      <SidebarMenuItem>

        <DropdownMenu>

          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                tooltip="My account"
              />
            }
          >

            <Avatar className="size-8 rounded-lg">

              <AvatarFallback className="rounded-lg bg-primary/10 text-primary">

                {initials}

              </AvatarFallback>

            </Avatar>

            <div className="grid flex-1 text-left text-sm leading-tight">

              <span className="truncate font-medium">
                {user?.name || "User"}
              </span>

              <span className="truncate text-xs text-muted-foreground">
                {user?.email}
              </span>

            </div>

            <ChevronsUpDown className="ml-auto size-4" />

          </DropdownMenuTrigger>

          <DropdownMenuContent
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
            className="w-56"
          >

            <DropdownMenuGroup>

              <DropdownMenuLabel>

                <div className="space-y-1">

                  <p className="font-medium">
                    {user?.name}
                  </p>

                  <p className="truncate text-xs font-normal text-muted-foreground">
                    {user?.email}
                  </p>

                </div>

              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={() => navigate("/dashboard/settings")}
                className="cursor-pointer"
              >

                <Settings className="size-4" />

                Settings

              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={() => navigate("/")}
                className="cursor-pointer"
              >

                <House className="size-4" />

                Back to home

              </DropdownMenuItem>

            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={handleLogout}
              className="cursor-pointer text-destructive"
            >

              <LogOut className="size-4" />

              Log out

            </DropdownMenuItem>

          </DropdownMenuContent>

        </DropdownMenu>

      </SidebarMenuItem>

    </SidebarMenu>
  );
}