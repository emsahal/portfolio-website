"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ImageCarousel } from "@/components/image-carousel";

const imagesBaseUrl = (url: string): string => {
  if (/^https?:\/\//.test(url)) return url;
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, "") ?? "http://localhost:4000";
  return `${base}${url}`;
};

const tones = [
  "bg-accent-soft",
  "bg-surface-subtle",
  "bg-card",
];

export function ProjectVisual({
  title,
  index = "01",
  image,
  images,
  className,
  onSwiped,
}: {
  title: string;
  index?: string;
  image?: string;
  images?: string[];
  className?: string;
  onSwiped?: () => void;
}) {
  const list = (images ?? []).filter(Boolean);
  const all = list.length > 0 ? list : image ? [image] : [];

  if (all.length > 1) {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden rounded-t-xl border-b border-border bg-surface-subtle",
          className
        )}
      >
        <ImageCarousel
          images={all}
          alt={title}
          aspect="aspect-[16/10]"
          sizes="(max-width: 768px) 100vw, 640px"
          onSwiped={onSwiped}
        />
      </div>
    );
  }

  if (all.length === 1) {
    return (
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden rounded-t-xl border-b border-border bg-surface-subtle",
          className
        )}
      >
        <Image
          src={imagesBaseUrl(all[0])}
          alt={`${title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 640px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          unoptimized
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative aspect-[16/10] overflow-hidden rounded-t-xl border-b border-border",
        tones[index.length % tones.length],
        className
      )}
    >
      <div className="flex h-10 items-center gap-1.5 border-b border-border/70 px-4">
        <span className="size-2 rounded-full bg-border-strong" />
        <span className="size-2 rounded-full bg-border-strong" />
        <span className="size-2 rounded-full bg-accent/50" />
        <span className="ml-2 truncate text-[11px] font-medium text-muted">
          {title.toLowerCase()}
        </span>
      </div>

      <div className="absolute right-4 top-1/2 -translate-y-1/2 font-heading text-[7rem] font-bold leading-none tracking-tighter text-foreground/[0.06] select-none sm:text-[9rem]">
        {title.charAt(0)}
      </div>

      <div className="absolute bottom-4 left-4 flex items-center gap-3">
        <span className="grid size-8 place-items-center rounded-md bg-accent-soft font-heading text-xs font-bold text-accent">
          {index}
        </span>
        <div className="space-y-1.5">
          <div className="h-2 w-24 rounded-full bg-foreground/10" />
          <div className="h-1.5 w-16 rounded-full bg-foreground/10" />
        </div>
      </div>
    </div>
  );
}