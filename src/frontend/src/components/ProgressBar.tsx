import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercent?: boolean;
  variant?: "default" | "xp" | "danger" | "success";
  size?: "sm" | "md" | "lg";
  className?: string;
  animated?: boolean;
}

const variantStyles = {
  default: "from-primary to-accent",
  xp: "from-primary via-accent to-secondary",
  danger: "from-destructive to-chart-4",
  success: "from-accent to-secondary",
};

const sizeStyles = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

export function ProgressBar({
  value,
  max = 100,
  label,
  showPercent = false,
  variant = "default",
  size = "md",
  className,
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min(
    100,
    Math.max(0, Math.round((value / max) * 100)),
  );

  return (
    <div className={cn("w-full", className)}>
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-1">
          {label && (
            <span className="text-xs text-muted-foreground">{label}</span>
          )}
          {showPercent && (
            <span className="text-xs font-mono text-foreground font-semibold">
              {percentage}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "relative w-full rounded-full bg-muted overflow-hidden",
          sizeStyles[size],
        )}
      >
        <span className="sr-only">{Math.round((value / max) * 100)}%</span>
        <div
          className={cn(
            "h-full rounded-full bg-gradient-to-r",
            variantStyles[variant],
            animated && "animate-progress-fill transition-all duration-700",
          )}
          style={
            {
              width: `${percentage}%`,
              "--progress-width": `${percentage}%`,
            } as React.CSSProperties
          }
        />
        {size === "lg" && (
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-full pointer-events-none" />
        )}
      </div>
    </div>
  );
}
