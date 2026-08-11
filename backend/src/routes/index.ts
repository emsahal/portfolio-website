import { Router } from "express";
import { requireAdmin, requireAuth } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { z } from "zod";
import * as auth from "../controllers/auth.js";
import * as overview from "../controllers/overview.js";
import * as projects from "../controllers/projects.js";
import * as blogs from "../controllers/blogs.js";
import * as profile from "../controllers/profile.js";
import * as contact from "../controllers/contact.js";
import * as publicApi from "../controllers/public.js";
import { uploadImage } from "../controllers/upload.js";

const loginSchema = z.object({
  body: z.object({ email: z.string().email(), password: z.string().min(1) }).strict(),
});

const router = Router();

// Public
router.get("/health", (_req, res) => res.json({ ok: true, name: "portfolio-backend", time: new Date().toISOString() }));
router.post("/auth/login", validate(loginSchema), auth.login);
router.post("/contact", contact.submitContact);
router.get("/public/projects", publicApi.listPublishedProjects);
router.get("/public/projects/:slug", publicApi.getPublishedProject);
router.get("/public/blogs", publicApi.listPublishedBlogs);
router.get("/public/blogs/:slug", publicApi.getPublishedBlog);

// Authenticated admin area
const admin = Router();
admin.use(requireAuth, requireAdmin);

admin.get("/auth/me", auth.me);
admin.get("/overview", overview.overview);
admin.post("/upload", uploadImage);

admin.get("/projects", projects.listProjects);
admin.post("/projects", projects.createProject);
admin.get("/projects/:_id", projects.getProject);
admin.put("/projects/:_id", projects.updateProject);
admin.delete("/projects/:_id", projects.deleteProject);
admin.patch("/projects/:_id/status", projects.setStatus);
admin.patch("/projects/:_id/feature", projects.setFeatured);

admin.get("/blogs", blogs.listBlogs);
admin.post("/blogs", blogs.createBlog);
admin.get("/blogs/:_id", blogs.getBlog);
admin.put("/blogs/:_id", blogs.updateBlog);
admin.delete("/blogs/:_id", blogs.deleteBlog);
admin.patch("/blogs/:_id/status", blogs.setStatus);

admin.get("/profile", profile.getProfile);
admin.put("/profile", profile.updateProfile);

router.use("/", admin);

export default router;