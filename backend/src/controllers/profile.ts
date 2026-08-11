import type { Request, Response } from "express";
import { z } from "zod";
import { profiles, newId } from "../db/repos.js";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";

const updateSchema = z.object({
  body: z.record(z.string(), z.unknown()),
});

const resolveSchema = z.object({
  body: z.object({ decision: z.enum(["ACCEPTED", "REJECTED"]) }).strict(),
});

const ALLOWED = [
  "name", "headline", "intro", "about", "focus", "interests",
  "location", "email", "availability", "links",
];

type ProposedChange = {
  _id: string;
  field: string;
  current: string;
  proposed: string;
  source: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  resolvedAt?: string | null;
};

function changesOf(profile: Record<string, unknown> | null): ProposedChange[] {
  return Array.isArray(profile?.proposedChanges)
    ? (profile.proposedChanges as ProposedChange[])
    : [];
}

export const getProfile = asyncHandler(async (_req: Request, res: Response) => {
  let profile = await profiles.get();
  if (!profile) {
    profile = await profiles.create({ name: "Sahal Sajeed", headline: "Full-Stack Developer" });
  }
  return res.json({ profile });
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const { body } = updateSchema.parse(req);
  const profile = await profiles.get();
  if (!profile) throw ApiError.notFound("Profile not found");

  const patch: Record<string, unknown> = {};
  for (const key of ALLOWED) {
    if (key in body) patch[key] = body[key];
  }
  const updated = await profiles.update(String(profile._id), patch);
  return res.json({ profile: updated ?? profile });
});

export const listProposedChanges = asyncHandler(async (_req: Request, res: Response) => {
  const profile = await profiles.get();
  if (!profile) return res.json({ changes: [] });

  const changes = changesOf(profile).slice().reverse();
  return res.json({ changes });
});

export const resolveProposedChange = asyncHandler(async (req: Request, res: Response) => {
  const { decision } = resolveSchema.parse(req).body;
  const profile = await profiles.get();
  if (!profile) throw ApiError.notFound("Profile not found");

  const changes = changesOf(profile);
  const index = changes.findIndex((c) => c._id === String(req.params._id ?? ""));
  if (index === -1) throw ApiError.notFound("Proposed change not found");

  const change = changes[index]!;
  change.status = decision;
  change.resolvedAt = new Date().toISOString();

  if (decision === "ACCEPTED" && change.proposed) {
    const field = change.field;
    if (ALLOWED.includes(field)) {
      const patch: Record<string, unknown> = { [field]: change.proposed };
      await profiles.update(String(profile._id), patch);
    }
  }

  await profiles.setProposedChanges(String(profile._id), changes);
  return res.json({ profile: await profiles.get() });
});