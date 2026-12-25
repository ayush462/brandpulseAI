import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { BrowserRouter } from "react-router";

import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "@/lib/queryClient";

import ThemeProvider from "@/providers/ThemeProvider";

import { Toaster } from "@/components/ui/sonner";
import ErrorBoundary from "@/components/common/ErrorBoundary";

import App from "./App.jsx";

import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
     <ErrorBoundary>
    <QueryClientProvider client={queryClient}>

      <BrowserRouter>

        <ThemeProvider defaultTheme="dark">

          <App />

          <Toaster
            position="top-right"
            richColors
          />

        </ThemeProvider>

      </BrowserRouter>

    </QueryClientProvider>
</ErrorBoundary>

  </StrictMode>
);