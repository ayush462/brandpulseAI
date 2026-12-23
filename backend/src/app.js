import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";

import {
  notFound,
  errorHandler,
} from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "BrandPulse API is running",
  });
});

// API routes
app.use("/api/auth", authRoutes);

// Handle unknown routes
app.use(notFound);

// Centralized error handler
app.use(errorHandler);

export default app;