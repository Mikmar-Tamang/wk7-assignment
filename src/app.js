import express from "express";
import cors from "cors";

import taskRoutes from "./route.js";
import { errorHandler } from "./middleware.js";

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/tasks", taskRoutes);

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Todo API is running",
  });
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler
app.use(errorHandler);

export default app;