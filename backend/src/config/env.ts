import "dotenv/config";

function read(key: string, fallback?: string): string {
  return process.env[key] ?? fallback ?? "";
}

export const env = {
  port: Number(read("PORT", "4000")),
  nodeEnv: read("NODE_ENV", "development"),
  databaseUrl: read(
    "DATABASE_URL",
    "postgres://postgres:postgres@localhost:5432/portfolio"
  ),
  databaseHost: read("DATABASE_HOST", "local postgres"),

  adminEmail: read("ADMIN_EMAIL", "admin@portfolio.local"),
  adminPassword: read("ADMIN_PASSWORD", "change-this-password"),

  jwtSecret: read("JWT_SECRET", "insecure-dev-secret-change-me"),
  jwtExpiresIn: read("JWT_EXPIRES_IN", "7d"),

  s3Endpoint: read("S3_ENDPOINT", read("AWS_ENDPOINT_URL_S3", "")),
  s3Region: read("S3_REGION", read("AWS_REGION", "")),
  s3AccessKeyId: read("S3_ACCESS_KEY_ID", read("AWS_ACCESS_KEY_ID", "")),
  s3SecretAccessKey: read("S3_SECRET_ACCESS_KEY", read("AWS_SECRET_ACCESS_KEY", "")),
  s3Bucket: read("S3_BUCKET", "assets"),

  corsOrigins: read("CORS_ORIGIN", "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
} as const;

export const isProduction = env.nodeEnv === "production";