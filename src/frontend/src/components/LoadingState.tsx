import { cn } from "@/lib/utils";

interface LoadingStateProps {
  message?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "spinner" | "radar" | "pulse";
}

function RadarPulse({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <span className="absolute h-12 w-12 rounded-full bg-primary/10 animate-ping" />
      <span className="absolute h-8 w-8 rounded-full bg-primary/20 animate-ping [animation-delay:0.3s]" />
      <span className="relative h-4 w-4 rounded-full bg-primary" />
    </div>
  );
}

function Spinner({ size }: { size: "sm" | "md" | "lg" }) {
  const sizeClasses = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-10 w-10" };
  return (
    <div
      className={cn(
        "rounded-full border-2 border-muted border-t-primary animate-spin",
        sizeClasses[size],
      )}
    />
  );
}

export function LoadingState({
  message = "Loading…",
  className,
  size = "md",
  variant = "spinner",
}: LoadingStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 text-muted-foreground",
        className,
      )}
      data-ocid="loading-state"
      aria-label={message}
    >
      {variant === "radar" ? (
        <RadarPulse className="mb-1" />
      ) : (
        <Spinner size={size} />
      )}
      <p className="font-mono text-xs tracking-widest uppercase opacity-70">
        {message}
      </p>
    </div>
  );
}

// ─── Inline loader for within data panels ────────────────────────────────────

interface InlineLoaderProps {
  className?: string;
}

export function InlineLoader({ className }: InlineLoaderProps) {
  return (
    <div
      className={cn("flex items-center gap-2 text-muted-foreground", className)}
    >
      <div className="h-3 w-3 rounded-full border border-muted border-t-primary animate-spin" />
      <span className="font-mono text-xs uppercase tracking-widest">
        Updating…
      </span>
    </div>
  );
}

// ─── Skeleton block ────────────────────────────────────────────────────────────

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn("rounded bg-muted/50 animate-pulse", className)}
      aria-hidden="true"
    />
  );
}
