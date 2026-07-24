import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizeMap = {
  sm: "w-4 h-4 border-2",
  md: "w-8 h-8 border-2",
  lg: "w-12 h-12 border-3",
};

export function LoadingSpinner({
  size = "md",
  className,
  label,
}: LoadingSpinnerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className,
      )}
      aria-label={label ?? "Loading"}
    >
      <div
        className={cn(
          "rounded-full border-border border-t-accent animate-spin",
          sizeMap[size],
        )}
      />
      {label && (
        <p className="text-sm text-muted-foreground animate-pulse">{label}</p>
      )}
    </div>
  );
}

export function PageLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div
      className="flex-1 flex items-center justify-center min-h-[60vh]"
      data-ocid="page-loader"
    >
      <LoadingSpinner size="lg" label={label} />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-3 animate-pulse">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-muted" />
        <div className="flex-1 space-y-1.5">
          <div className="h-3 bg-muted rounded w-3/4" />
          <div className="h-2.5 bg-muted rounded w-1/2" />
        </div>
      </div>
      <div className="h-2 bg-muted rounded w-full" />
      <div className="h-2 bg-muted rounded w-2/3" />
    </div>
  );
}

/** Skeleton for the LevelPage while data loads */
export function LevelPageSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-4 animate-pulse">
      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <div className="h-5 bg-muted rounded w-24" />
        <div className="h-5 bg-muted rounded w-40" />
        <div className="w-16 h-16 rounded-full bg-muted" />
      </div>
      {/* Progress bar */}
      <div className="h-2 bg-muted rounded-full w-full" />
      {/* Tabs */}
      <div className="flex gap-2">
        <div className="h-6 bg-muted rounded-full w-24" />
        <div className="h-6 bg-muted rounded-full w-24" />
      </div>
      {/* Question card */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4">
        <div className="h-4 bg-muted rounded w-1/4" />
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-4/5" />
        </div>
        <div className="space-y-2">
          {["a", "b", "c", "d"].map((k) => (
            <div key={k} className="h-11 bg-muted rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
