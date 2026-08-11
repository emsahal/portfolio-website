"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const IMAGE_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, "") ?? "http://localhost:4000";

function resolveImageUrl(value: string): string {
  if (/^https?:\/\//.test(value)) return value;
  return `${IMAGE_BASE}${value}`;
}

export function ImageCarousel({
  images,
  alt,
  aspect = "aspect-video",
  sizes = "(max-width: 768px) 100vw, 1200px",
  className,
  onSwiped,
}: {
  images: string[];
  alt: string;
  aspect?: string;
  sizes?: string;
  className?: string;
  onSwiped?: () => void;
}) {
  const list = images.filter(Boolean);
  const count = list.length;
  const [index, setIndex] = React.useState(0);
  const touchStartX = React.useRef<number | null>(null);

  const current = count ? ((index % count) + count) % count : 0;

  const go = React.useCallback(
    (delta: number) => {
      if (count === 0) return;
      setIndex((i) => current + delta);
    },
    [count, current]
  );

  if (count === 0) return null;

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      onSwiped?.();
      go(dx < 0 ? 1 : -1);
    }
  };

  const activelyNavigate = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      className={cn("group relative overflow-hidden", className)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div className={cn("relative w-full", aspect)}>
        <Image
          src={resolveImageUrl(list[current])}
          alt={`${alt} ${current + 1}/${count}`}
          fill
          sizes={sizes}
          className="object-cover"
          unoptimized
        />
      </div>

      {count > 1 ? (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              activelyNavigate(e);
              go(-1);
            }}
            className="absolute left-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-background/80 text-foreground shadow-sm backdrop-blur transition-opacity duration-200 hover:bg-background lg:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 sm:size-10"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              activelyNavigate(e);
              go(1);
            }}
            className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-background/80 text-foreground shadow-sm backdrop-blur transition-opacity duration-200 hover:bg-background lg:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 sm:size-10"
          >
            <ChevronRight className="size-5" />
          </button>

          <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-1.5">
            {list.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                onClick={(e) => {
                  activelyNavigate(e);
                  setIndex(i);
                }}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-200",
                  i === current ? "w-5 bg-foreground opacity-90" : "w-1.5 bg-foreground/40 hover:bg-foreground/60"
                )}
              />
            ))}
          </div>

          <div className="absolute right-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[11px] font-semibold text-foreground backdrop-blur">
            {current + 1}/{count}
          </div>
        </>
      ) : null}
    </div>
  );
}