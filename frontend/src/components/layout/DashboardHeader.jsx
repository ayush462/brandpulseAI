import {
  Link,
  useLocation,
} from "react-router";

import {
  SidebarTrigger,
} from "@/components/ui/sidebar";

import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";

import { Separator } from "@/components/ui/separator";

import ThemeSelector from "@/components/common/ThemeSelector";
import BrandSwitcher from "@/components/layout/BrandSwitcher";

const pageNames = {
  "/dashboard": "Overview",
  "/dashboard/brands": "My Brands",
  "/dashboard/competitors": "Competitors",
  "/dashboard/research": "AI Research",
  "/dashboard/analysis": "Market Analysis",
  "/dashboard/strategy": "AI Strategy",
  "/dashboard/chat": "AI Assistant",
  "/dashboard/settings": "Settings",
};

export default function DashboardHeader() {
  const { pathname } = useLocation();

  const currentPage =
    pageNames[pathname] || "Workspace";

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b bg-background/90 px-4 backdrop-blur-lg">

      <div className="flex min-w-0 items-center gap-3">

        <SidebarTrigger />

        <Separator
          orientation="vertical"
          className="h-5"
        />

        <Breadcrumb>

          <BreadcrumbList>

            <BreadcrumbItem className="hidden sm:block">

              <Link
                to="/dashboard"
                className="transition-colors hover:text-foreground"
              >

                Workspace

              </Link>

            </BreadcrumbItem>

            <BreadcrumbSeparator className="hidden sm:block" />

            <BreadcrumbItem>

              <BreadcrumbPage>
                {currentPage}
              </BreadcrumbPage>

            </BreadcrumbItem>

          </BreadcrumbList>

        </Breadcrumb>

      </div>
<div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">

  <BrandSwitcher />

  <Separator
    orientation="vertical"
    className="h-10"
  />

  <ThemeSelector />

</div>

    </header>
  );
}