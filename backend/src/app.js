import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use((err, req, res, next) => {
  console.error(err);

  const status = err.code === "23505"
    ? 409
    : err.statusCode || 500;

  res.status(status).json({
    success: false,
    message: status === 409
      ? "Email already registered"
      : status === 500
        ? "Internal server error"
        : err.message,
  });
});

// Health check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "BrandPulse AI API is running"
    });
});

export default app;