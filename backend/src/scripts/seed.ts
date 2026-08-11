import "dotenv/config";
import { connectDb, disconnectDb } from "../config/db.js";
import { ensureAdminUser } from "../controllers/auth.js";
import { profiles, users, projects, blogs } from "../db/repos.js";

async function main(): Promise<void> {
  await connectDb();

  await ensureAdminUser();

  const profile = await profiles.get();
  if (!profile) {
    await profiles.create({ name: "Sahal Sajeed", headline: "Full-Stack Developer" });
    console.log("[seed] created default profile");
  }

  const counts = {
    admin: await users.count(),
    projects: await projects.count(),
    blogs: await blogs.count(),
    profile: profile ? 1 : 0,
  };

  console.log("[seed] done", counts);
}

main()
  .then(() => disconnectDb())
  .catch((error) => {
    console.error("[seed] failed", error);
    process.exit(1);
  });