import { Outlet } from "react-router";
import ErrorBoundary from "@/components/common/ErrorBoundary";

import {
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar";

import AppSidebar from "@/components/layout/AppSidebar";

import DashboardHeader from "@/components/layout/DashboardHeader";

export default function DashboardLayout() {
  return (
    <SidebarProvider>

      <AppSidebar />

      <SidebarInset className="min-w-0 bg-background">

        <DashboardHeader />

        <main className="flex min-w-0 flex-1 flex-col p-4 sm:p-6 lg:p-8">

         <ErrorBoundary key={location.pathname}>

  <Outlet />

</ErrorBoundary>

        </main>

      </SidebarInset>

    </SidebarProvider>
  );
}