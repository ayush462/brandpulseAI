import {
  Activity,
  LayoutDashboard,
  Building2,
  Users,
  Search,
  ChartNoAxesCombined,
  Target,
  MessageSquare,
  Settings,
} from "lucide-react";

import {
  NavLink,
  useLocation,
} from "react-router";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";

import BrandSwitcher from "./BrandSwitcher";
import UserMenu from "./Usermenu";

const navigation = [
  {
    label: "Workspace",

    items: [
      {
        title: "Overview",
        url: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "My Brands",
        url: "/dashboard/brands",
        icon: Building2,
      },
      {
        title: "Competitors",
        url: "/dashboard/competitors",
        icon: Users,
      },
    ],
  },

  {
    label: "AI Intelligence",

    items: [
      {
        title: "AI Research",
        url: "/dashboard/research",
        icon: Search,
      },
      {
        title: "Market Analysis",
        url: "/dashboard/analysis",
        icon: ChartNoAxesCombined,
      },
      {
        title: "AI Strategy",
        url: "/dashboard/strategy",
        icon: Target,
      },
      {
        title: "AI Assistant",
        url: "/dashboard/chat",
        icon: MessageSquare,
      },
    ],
  },

  {
    label: "Preferences",

    items: [
      {
        title: "Settings",
        url: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
];

export default function AppSidebar() {
  const { pathname } = useLocation();

  const { isMobile, setOpenMobile } = useSidebar();

  const closeMobile = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const checkActive = (url) => {
    if (url === "/dashboard") {
      return pathname === url;
    }

    return (
      pathname === url ||
      pathname.startsWith(`${url}/`)
    );
  };

  return (
    <Sidebar collapsible="icon">

      <SidebarHeader className="gap-4">

        {/* Application logo */}

        <SidebarMenu>

          <SidebarMenuItem>

            <SidebarMenuButton
              size="lg"
              tooltip="BrandPulse AI"
              render={
                <NavLink
                  to="/dashboard"
                  onClick={closeMobile}
                />
              }
              nativeButton={false}
            >

              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">

                <Activity className="size-5" />

              </div>

              <div className="grid flex-1 text-left text-sm leading-tight">

                <span className="truncate font-semibold">
                  BrandPulse AI
                </span>

                <span className="truncate text-xs text-muted-foreground">
                  Marketing workspace
                </span>

              </div>

            </SidebarMenuButton>

          </SidebarMenuItem>

        </SidebarMenu>

        <BrandSwitcher />

      </SidebarHeader>

      <SidebarContent>

        {navigation.map((group) => (
          <SidebarGroup key={group.label}>

            <SidebarGroupLabel>
              {group.label}
            </SidebarGroupLabel>

            <SidebarGroupContent>

              <SidebarMenu>

                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>

                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={checkActive(item.url)}
                      render={
                        <NavLink
                          to={item.url}
                          end={item.url === "/dashboard"}
                          onClick={closeMobile}
                        />
                      }
                      nativeButton={false}
                      className="data-[active=true]:bg-primary/10 data-[active=true]:text-primary"
                    >

                      <item.icon />

                      <span>
                        {item.title}
                      </span>

                    </SidebarMenuButton>

                  </SidebarMenuItem>
                ))}

              </SidebarMenu>

            </SidebarGroupContent>

          </SidebarGroup>
        ))}

      </SidebarContent>

      <SidebarFooter>

        <UserMenu />

      </SidebarFooter>

      <SidebarRail />

    </Sidebar>
  );
}
