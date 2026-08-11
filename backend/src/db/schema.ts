export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  "id" TEXT PRIMARY KEY,
  "email" TEXT NOT NULL UNIQUE,
  "passwordHash" TEXT NOT NULL,
  "role" TEXT NOT NULL DEFAULT 'admin',
  "name" TEXT NOT NULL DEFAULT 'Admin',
  "lastLoginAt" TIMESTAMPTZ,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS profiles (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "headline" TEXT NOT NULL DEFAULT '',
  "intro" TEXT NOT NULL DEFAULT '',
  "about" JSONB NOT NULL DEFAULT '[]',
  "focus" JSONB NOT NULL DEFAULT '[]',
  "interests" JSONB NOT NULL DEFAULT '[]',
  "location" TEXT NOT NULL DEFAULT '',
  "email" TEXT NOT NULL DEFAULT '',
  "availability" TEXT NOT NULL DEFAULT '',
  "links" JSONB NOT NULL DEFAULT '{}',
  "syncVersion" TEXT NOT NULL DEFAULT '',
  "proposedChanges" JSONB NOT NULL DEFAULT '[]',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  "id" TEXT PRIMARY KEY,
  "slug" TEXT NOT NULL UNIQUE,
  "title" TEXT NOT NULL,
  "tagline" TEXT NOT NULL DEFAULT '',
  "summary" TEXT NOT NULL DEFAULT '',
  "category" TEXT NOT NULL DEFAULT 'Web',
  "status" TEXT NOT NULL DEFAULT 'DRAFT',
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "role" TEXT NOT NULL DEFAULT '',
  "year" TEXT NOT NULL DEFAULT '',
  "links" JSONB NOT NULL DEFAULT '{}',
  "images" JSONB NOT NULL DEFAULT '[]',
  "description" TEXT NOT NULL DEFAULT '',
  "problem" TEXT NOT NULL DEFAULT '',
  "solution" TEXT NOT NULL DEFAULT '',
  "features" JSONB NOT NULL DEFAULT '[]',
  "technologies" JSONB NOT NULL DEFAULT '[]',
  "architecture" JSONB NOT NULL DEFAULT '[]',
  "challenges" JSONB NOT NULL DEFAULT '[]',
  "outcome" TEXT NOT NULL DEFAULT '',
  "metrics" JSONB NOT NULL DEFAULT '[]',
  "source" TEXT NOT NULL DEFAULT 'manual',
  "sourceRepo" TEXT NOT NULL DEFAULT '',
  "sourceVersion" TEXT NOT NULL DEFAULT '',
  "related" JSONB NOT NULL DEFAULT '[]',
  "seoTitle" TEXT NOT NULL DEFAULT '',
  "seoDescription" TEXT NOT NULL DEFAULT '',
  "draftNotes" TEXT NOT NULL DEFAULT '',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects ("status");
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects ("featured");

CREATE TABLE IF NOT EXISTS blogs (
  "id" TEXT PRIMARY KEY,
  "slug" TEXT NOT NULL UNIQUE,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL DEFAULT '',
  "category" TEXT NOT NULL DEFAULT 'Development',
  "readingMinutes" INTEGER NOT NULL DEFAULT 5,
  "publishedAt" TIMESTAMPTZ,
  "coverImage" TEXT NOT NULL DEFAULT '',
  "content" JSONB NOT NULL DEFAULT '[]',
  "takeaways" JSONB NOT NULL DEFAULT '[]',
  "status" TEXT NOT NULL DEFAULT 'DRAFT',
  "source" TEXT NOT NULL DEFAULT 'manual',
  "sourceUrl" TEXT NOT NULL DEFAULT '',
  "sourcePostId" TEXT NOT NULL DEFAULT '',
  "draftNotes" TEXT NOT NULL DEFAULT '',
  "seoTitle" TEXT NOT NULL DEFAULT '',
  "seoDescription" TEXT NOT NULL DEFAULT '',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_blogs_status_published ON blogs ("status", "publishedAt" DESC);

CREATE TABLE IF NOT EXISTS github_repositories (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "fullName" TEXT NOT NULL UNIQUE,
  "description" TEXT NOT NULL DEFAULT '',
  "homepage" TEXT NOT NULL DEFAULT '',
  "htmlUrl" TEXT NOT NULL DEFAULT '',
  "defaultBranch" TEXT NOT NULL DEFAULT 'main',
  "language" TEXT NOT NULL DEFAULT '',
  "topics" JSONB NOT NULL DEFAULT '[]',
  "languages" JSONB NOT NULL DEFAULT '{}',
  "readme" TEXT NOT NULL DEFAULT '',
  "screenshotUrls" JSONB NOT NULL DEFAULT '[]',
  "stars" INTEGER NOT NULL DEFAULT 0,
  "forks" INTEGER NOT NULL DEFAULT 0,
  "isFork" BOOLEAN NOT NULL DEFAULT false,
  "archived" BOOLEAN NOT NULL DEFAULT false,
  "rawHash" TEXT NOT NULL DEFAULT '',
  "lastSyncedAt" TIMESTAMPTZ,
  "projectId" TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS linkedin_posts (
  "id" TEXT PRIMARY KEY,
  "postId" TEXT NOT NULL UNIQUE,
  "url" TEXT NOT NULL DEFAULT '',
  "author" TEXT NOT NULL DEFAULT '',
  "content" TEXT NOT NULL DEFAULT '',
  "postedAt" TIMESTAMPTZ,
  "imageUrls" JSONB NOT NULL DEFAULT '[]',
  "classification" JSONB NOT NULL DEFAULT '{}',
  "blogId" TEXT,
  "processedAt" TIMESTAMPTZ,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sync_history (
  "id" TEXT PRIMARY KEY,
  "source" TEXT NOT NULL,
  "trigger" TEXT NOT NULL DEFAULT 'manual',
  "status" TEXT NOT NULL DEFAULT 'success',
  "startedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "finishedAt" TIMESTAMPTZ,
  "items" JSONB NOT NULL DEFAULT '[]',
  "note" TEXT NOT NULL DEFAULT '',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ai_drafts (
  "id" TEXT PRIMARY KEY,
  "kind" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'PROCESSING',
  "title" TEXT NOT NULL DEFAULT '',
  "inputSummary" TEXT NOT NULL DEFAULT '',
  "content" JSONB NOT NULL DEFAULT '{}',
  "targetId" TEXT,
  "sourceRef" TEXT NOT NULL DEFAULT '',
  "model" TEXT NOT NULL DEFAULT '',
  "error" TEXT NOT NULL DEFAULT '',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS notifications (
  "id" TEXT PRIMARY KEY,
  "kind" TEXT NOT NULL DEFAULT 'system',
  "title" TEXT NOT NULL,
  "message" TEXT NOT NULL DEFAULT '',
  "link" TEXT NOT NULL DEFAULT '',
  "read" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "message" TEXT NOT NULL,
  "source" TEXT NOT NULL DEFAULT 'form',
  "status" TEXT NOT NULL DEFAULT 'NEW',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
  "id" TEXT PRIMARY KEY,
  "group" TEXT NOT NULL,
  "skills" JSONB NOT NULL DEFAULT '[]',
  "order" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS education (
  "id" TEXT PRIMARY KEY,
  "institution" TEXT NOT NULL,
  "degree" TEXT NOT NULL,
  "field" TEXT NOT NULL DEFAULT '',
  "period" TEXT NOT NULL DEFAULT '',
  "detail" TEXT NOT NULL DEFAULT '',
  "source" TEXT NOT NULL DEFAULT 'manual',
  "status" TEXT NOT NULL DEFAULT 'APPROVED',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experience (
  "id" TEXT PRIMARY KEY,
  "title" TEXT NOT NULL,
  "company" TEXT NOT NULL,
  "employmentType" TEXT NOT NULL DEFAULT '',
  "start" TEXT NOT NULL DEFAULT '',
  "end" TEXT NOT NULL DEFAULT 'Present',
  "description" TEXT NOT NULL DEFAULT '',
  "technologies" JSONB NOT NULL DEFAULT '[]',
  "achievements" JSONB NOT NULL DEFAULT '[]',
  "source" TEXT NOT NULL DEFAULT 'manual',
  "status" TEXT NOT NULL DEFAULT 'APPROVED',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS achievements (
  "id" TEXT PRIMARY KEY,
  "title" TEXT NOT NULL,
  "detail" TEXT NOT NULL DEFAULT '',
  "year" TEXT NOT NULL DEFAULT '',
  "source" TEXT NOT NULL DEFAULT 'Milestone',
  "status" TEXT NOT NULL DEFAULT 'APPROVED',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS certifications (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "issuer" TEXT NOT NULL DEFAULT '',
  "year" TEXT NOT NULL DEFAULT '',
  "url" TEXT NOT NULL DEFAULT '',
  "status" TEXT NOT NULL DEFAULT 'APPROVED',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "role" TEXT NOT NULL DEFAULT '',
  "quote" TEXT NOT NULL,
  "source" TEXT NOT NULL DEFAULT '',
  "verified" BOOLEAN NOT NULL DEFAULT false,
  "status" TEXT NOT NULL DEFAULT 'DRAFT',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS project_versions (
  "id" TEXT PRIMARY KEY,
  "projectId" TEXT NOT NULL,
  "version" INTEGER NOT NULL,
  "changeSummary" TEXT NOT NULL DEFAULT '',
  "snapshot" JSONB NOT NULL DEFAULT '{}',
  "sourceRepo" TEXT NOT NULL DEFAULT '',
  "sourceVersion" TEXT NOT NULL DEFAULT '',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now()
);
`;