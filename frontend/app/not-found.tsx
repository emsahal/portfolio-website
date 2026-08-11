import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70svh] flex-col items-start justify-center pt-16 pb-24 sm:pt-24">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 max-w-xl font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-foreground">
        This page wandered off.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Button asChild size="lg" className="mt-9">
        <Link href="/">
          <ArrowLeft className="size-4" />
          Back home
        </Link>
      </Button>
    </div>
  );
}