import type { Blog } from "@/lib/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

async function fetchPublishedBlogs(): Promise<Blog[]> {
  const res = await fetch(`${API_URL}/public/blogs`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Blog API error ${res.status}`);
  const data = (await res.json()) as { blogs?: Blog[] };
  return data.blogs ?? [];
}

async function fetchBlog(slug: string): Promise<Blog | undefined> {
  const res = await fetch(`${API_URL}/public/blogs/${encodeURIComponent(slug)}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Blog API error ${res.status}`);
  const data = (await res.json()) as { blog?: Blog };
  return data.blog;
}

export const blogs: Blog[] = [
  {
    slug: "redis-caching-nodejs",
    title: "A practical playbook for Redis caching in Node.js",
    description:
      "Cache invalidation is the hard part. Here's the cache-aside and stampede patterns that survived production in an API I run daily.",
    category: "Backend",
    readingMinutes: 7,
    publishedAt: "2025-03-14",
    content: [
      {
        type: "paragraph",
        text: "Caching is easy until it isn't. The first Redis cache I shipped was a simple key lookup with a TTL, and it worked — until a traffic spike ran straight into a cache stampede and my API came back with a 5-second tail latency. This is the playbook I now use instead.",
      },
      { type: "heading", text: "Cache-aside with a single source of truth", level: 2 },
      {
        type: "paragraph",
        text: "Cache-aside is the right default: read from cache, miss then read from the database, and write the result back with a TTL. The critical part is deciding what the key describes. Keying by URL query string leaks cache-unfriendly data into Redis. Key by the resource identifier plus a canonical version.",
      },
      {
        type: "code",
        language: "ts",
        code: `async function getFeed(userId: string) {
  const key = \`feed:\${userId}:v2\`;

  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const feed = await db.feed.find({ userId });

  await redis.set(key, JSON.stringify(feed), "PX", 30_000);
  return feed;
}`,
      },
      { type: "heading", text: "Fix the stampede before it happens", level: 2 },
      {
        type: "paragraph",
        text: "When a hot key expires, every request hits the database at the same moment. The cheap fix is early expiry: rebuild the cache before the TTL actually lapses, so a single worker refreshes it.",
      },
      {
        type: "code",
        language: "ts",
        code: `// Rebuild at 80% of the TTL, not at 100%
const ttl = 30_000;
const rebuiltAt = Date.now() + ttl * 0.8;

if (Date.now() >= rebuiltAt) {
  await rebuildInWorker(key);
}`,
      },
      { type: "heading", text: "Invalidation beats eviction", level: 2 },
      {
        type: "paragraph",
        text: "TTLs keep things eventually consistent, but explicit invalidation on writes makes it correct. When the feed changes, delete the key instead of waiting for expiry. For multi-key dependencies, a versioned key is simpler than trying to track every dependent cache key.",
      },
      {
        type: "list",
        items: [
          "Cache reads with cache-aside and fixed TTLs.",
          "Use early expiry (80%) for hot keys to prevent stampedes.",
          "Invalidate explicitly on writes; rely on TTL only as a backstop.",
          "Never cache per-user keys without a version suffix.",
          "Measure hit rate and p95 before tuning TTLs.",
        ],
      },
      {
        type: "paragraph",
        text: "This is the exact pattern powering the feed caches in my API Monitor project, where computed match scores were cached to keep response times under 150ms.",
      },
    ],
    takeaways: [
      "Cache-aside is the right default with versioned keys.",
      "Early expiry prevents cache stampedes on hot keys.",
      "Explicit invalidation on writes keeps caches correct.",
    ],
    related: ["building-api-monitor"],
    seo: {
      title: "A practical playbook for Redis caching in Node.js",
      description:
        "Cache-aside, versioned keys, early expiry and explicit invalidation — the Redis caching patterns that survived production in a Node.js API.",
    },
  },
  {
    slug: "building-api-monitor",
    title: "Building API Monitor: a self-hosted uptime service",
    description:
      "Scheduling, alerting and durable state — the decisions behind a monitoring service that watches my own APIs.",
    category: "Development",
    readingMinutes: 8,
    publishedAt: "2025-02-02",
    content: [
      {
        type: "paragraph",
        text: "I built API Monitor because I wanted to know an endpoint was down before a customer did, without paying per-monitor prices for a SaaS black box. This post covers the three decisions that defined the architecture.",
      },
      { type: "heading", text: "Scheduling as a queue, not a cron table", level: 2 },
      {
        type: "paragraph",
        text: "Cron jobs are fine until one run overlaps the next or a crash skips a check. I route every check through a BullMQ queue with retries and backoff. The scheduler just enqueues work; workers execute probes. This gives duplicate-execution protection almost for free: completed jobs are idempotent.",
      },
      {
        type: "code",
        language: "ts",
        code: `// enqueue a check with explicit idempotency
await checksQueue.add(
  { checkId, target },
  {
    jobId: \`\${checkId}:\${scheduledSlot}\`,
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 },
    removeOnComplete: 1000,
  }
);`,
      },
      { type: "heading", text: "Assertions make a probe meaningful", level: 2 },
      {
        type: "paragraph",
        text: "A 200 isn't success — it can hide a stale response or an error page. Each check defines assertions: status code ranges, response-time thresholds and body patterns. Only a probe satisfying all assertions counts as healthy.",
      },
      { type: "heading", text: "Alerting without the storm", level: 2 },
      {
        type: "paragraph",
        text: "An incident across five regions can generate hundreds of events. I group events into incident windows and deduplicate per window. A single incident produces one alert, resolved when a probe passes again. This cut alert noise dramatically while keeping the first signal fast.",
      },
      {
        type: "list",
        items: [
          "Route checks through a queue for retry and idempotency.",
          "Assertions over status codes — a 200 can still be a failure.",
          "Group alerts into incident windows to remove storms.",
          "Persist time-bucketed history for honest uptime numbers.",
          "Self-host it so availability data never leaves your control.",
        ],
      },
      {
        type: "paragraph",
        text: "API Monitor now watches several live services around the clock, and the incident-window pattern has shaped everything since — including the match-scoring feed in Azad.",
      },
    ],
    takeaways: [
      "Queue-based scheduling beats cron for reliability.",
      "Assertions make probes meaningful.",
      "Incident windows prevent alert storms.",
    ],
    related: ["redis-caching-nodejs"],
    seo: {
      title: "Building API Monitor: a self-hosted uptime service",
      description:
        "Scheduling with queues, meaningful assertions and storm-proof alerting — the decisions behind my self-hosted API uptime monitor.",
    },
  },
];

export async function getBlog(slug: string): Promise<Blog | undefined> {
  try {
    const found = await fetchBlog(slug);
    if (found) return found;
  } catch {
    // fall through to static content
  }
  return blogs.find((b) => b.slug === slug);
}

export async function getPublishedBlogs(): Promise<Blog[]> {
  try {
    const live = await fetchPublishedBlogs();
    if (live.length > 0) return live;
  } catch {
    // fall through to static content
  }
  return blogs.filter((blog) => blog.publishedAt.length > 0);
}