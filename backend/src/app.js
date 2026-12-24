import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import brandRoutes from "./routes/brand.routes.js";
import competitorRoutes from "./routes/competitor.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import reportRoutes from "./routes/report.routes.js";
import chatRoutes from "./routes/chat.routes.js";

import {
  notFound,
  errorHandler,
} from "./middlewares/error.middleware.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
    ],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "BrandPulse API is running",
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/brands", brandRoutes);
app.use(
    "/api/brands/:brandId/competitors",
    competitorRoutes
);
app.use("/api/ai", aiRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/chat", chatRoutes);
// Handle unknown routes
app.use(notFound);

// Centralized error handler
app.use(errorHandler);

export default app;