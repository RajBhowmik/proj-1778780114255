import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import prisma from "./config/db.js";
import authRoutes from "./routes/auth.js";
import threatRoutes from "./routes/threats.js";
import vaultRoutes from "./routes/vault.js";
import breachRoutes from "./routes/breaches.js";
import accessPolicyRoutes from "./routes/accessPolicies.js";
import complianceRoutes from "./routes/compliance.js";
import aiRoutes from "./routes/ai.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000", credentials: true }));
app.use(express.json({ limit: "10mb" }));

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 60_000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 60_000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter);

// Health endpoint
app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", db: "ok" });
  } catch {
    res.status(503).json({ status: "down", db: "fail" });
  }
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/threats", threatRoutes);
app.use("/api/vault", vaultRoutes);
app.use("/api/breaches", breachRoutes);
app.use("/api/access-policies", accessPolicyRoutes);
app.use("/api/compliance", complianceRoutes);
app.use("/api/ai", aiRoutes);

// SPA static serving
app.use(express.static(path.join(__dirname, "../frontend/dist")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
});

// Error sanitization
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

// Start server
const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`ShieldBox API running on port ${PORT}`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  server.close(() => prisma.$disconnect());
});
process.on("SIGINT", () => {
  server.close(() => prisma.$disconnect());
});