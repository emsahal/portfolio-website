import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="Sahal Sajeed — home"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-foreground font-heading text-[13px] font-bold tracking-tight text-background transition-colors duration-200 group-hover:bg-accent">
        S
      </span>
      <span className="font-heading text-[15px] font-bold tracking-tight text-foreground">
        Sahal Sajeed
      </span>
    </Link>
  );
}