import "dotenv/config";
import express, { type Express } from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import { connectDb, disconnectDb } from "./config/db.js";
import routes from "./routes/index.js";
import { notFoundHandler, errorHandler } from "./middleware/error.js";
import { ensureAdminUser } from "./controllers/auth.js";
import { getUpload } from "./controllers/upload.js";
import { migrateLocalUploadsToS3 } from "./utils/s3.js";

const app: Express = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(
  cors({
    origin: env.corsOrigins.length ? env.corsOrigins : true,
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  })
);

app.use("/uploads/:file", getUpload);
app.use("/api", routes);

app.use(notFoundHandler);
app.use(errorHandler);

async function start(): Promise<void> {
  await connectDb();
  await ensureAdminUser();

  try {
    const { uploaded, skipped } = await migrateLocalUploadsToS3(
      "uploads"
    );
    if (uploaded > 0) console.log(`[s3:migrate] uploaded ${uploaded} local files${skipped ? ` (${skipped} already present)` : ""}`);
  } catch (err) {
    console.warn("[s3:migrate] failed", err);
  }

  app.listen(env.port, () => {
    console.log(`[server] listening on http://localhost:${env.port}`);
  });
}

const shutdown = async (signal: string): Promise<void> => {
  console.log(`[server] ${signal} received, shutting down`);
  await disconnectDb();
  process.exit(0);
};

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

start().catch((error) => {
  console.error("[server] failed to start", error);
  process.exit(1);
});

export default app;