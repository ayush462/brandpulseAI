import {
  Building2,
  ChevronsUpDown,
} from "lucide-react";

import { useNavigate } from "react-router";

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";

export default function BrandSwitcher() {
  const navigate = useNavigate();

  const { isMobile, setOpenMobile } = useSidebar();

  const handleClick = () => {
    navigate("/dashboard/brands");

    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <SidebarMenu>

      <SidebarMenuItem>

        <SidebarMenuButton
          size="lg"
          tooltip="Manage brands"
          onClick={handleClick}
          className="border"
        >

          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

            <Building2 className="size-4" />

          </div>

          <div className="grid flex-1 text-left text-sm leading-tight">

            <span className="truncate font-medium">
              Select a brand
            </span>

            <span className="truncate text-xs text-muted-foreground">
              Your workspace
            </span>

          </div>

          <ChevronsUpDown className="ml-auto size-4" />

        </SidebarMenuButton>

      </SidebarMenuItem>

    </SidebarMenu>
  );
}