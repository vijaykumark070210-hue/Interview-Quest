import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface CountdownTimerProps {
  seconds: number;
  totalSeconds: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  onWarning?: () => void;
  /** Seconds remaining at which to turn orange (default: 120) */
  warningThreshold?: number;
  /** Seconds remaining at which to turn red/pulse (default: 30) */
  dangerThreshold?: number;
}

const sizeConfig = {
  sm: { outer: 64, stroke: 4, r: 26, fontSize: "text-sm" },
  md: { outer: 96, stroke: 6, r: 38, fontSize: "text-xl" },
  lg: { outer: 128, stroke: 8, r: 52, fontSize: "text-3xl" },
};

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function CountdownTimer({
  seconds,
  totalSeconds,
  size = "md",
  className,
  onWarning,
  warningThreshold = 120,
  dangerThreshold = 30,
}: CountdownTimerProps) {
  const warningFiredRef = useRef(false);
  const rafRef = useRef<number>(0);
  // Smoothly interpolated progress for arc rendering (rAF driven)
  const [displayProgress, setDisplayProgress] = useState(() =>
    Math.max(0, Math.min(1, seconds / totalSeconds)),
  );
  // Keep a stable ref so rAF can read without stale closure
  const displayProgressRef = useRef(displayProgress);
  displayProgressRef.current = displayProgress;

  const cfg = sizeConfig[size];
  const center = cfg.outer / 2;
  const circumference = 2 * Math.PI * cfg.r;

  // Drive arc interpolation via requestAnimationFrame each time `seconds` changes
  useEffect(() => {
    const targetProgress = Math.max(0, Math.min(1, seconds / totalSeconds));
    const startProgress = displayProgressRef.current;
    let startTs: number | null = null;

    function tick(ts: number) {
      if (startTs === null) startTs = ts;
      const elapsed = ts - startTs;
      // Ease over 200ms towards target
      const t = Math.min(1, elapsed / 200);
      const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      const current = startProgress + (targetProgress - startProgress) * eased;
      setDisplayProgress(current);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [seconds, totalSeconds]);

  const dashOffset = circumference * (1 - displayProgress);

  const isWarning = seconds <= warningThreshold && seconds > dangerThreshold;
  const isDanger = seconds <= dangerThreshold && seconds > 0;

  useEffect(() => {
    if (isWarning && !warningFiredRef.current) {
      warningFiredRef.current = true;
      onWarning?.();
    }
  }, [isWarning, onWarning]);

  const trackColor = "oklch(var(--muted))";
  const fillColor = isDanger
    ? "oklch(var(--destructive))"
    : isWarning
      ? "oklch(var(--primary))"
      : "oklch(var(--accent))";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        isDanger && "animate-timer-pulse",
        className,
      )}
      data-ocid="countdown-timer"
      style={{ width: cfg.outer, height: cfg.outer }}
    >
      <svg
        width={cfg.outer}
        height={cfg.outer}
        viewBox={`0 0 ${cfg.outer} ${cfg.outer}`}
        className="-rotate-90"
        aria-label={`Timer: ${formatTime(seconds)} remaining`}
        role="img"
      >
        {/* Track */}
        <circle
          cx={center}
          cy={center}
          r={cfg.r}
          fill="none"
          stroke={trackColor}
          strokeWidth={cfg.stroke}
        />
        {/* Progress arc — driven by rAF-interpolated dashOffset */}
        <circle
          cx={center}
          cy={center}
          r={cfg.r}
          fill="none"
          stroke={fillColor}
          strokeWidth={cfg.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: "stroke 0.3s ease" }}
        />
        {/* Glow ring when danger */}
        {isDanger && (
          <circle
            cx={center}
            cy={center}
            r={cfg.r}
            fill="none"
            stroke={fillColor}
            strokeWidth={cfg.stroke / 2}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            opacity={0.3}
            style={{ filter: "blur(3px)" }}
          />
        )}
      </svg>
      <span
        className={cn(
          "absolute font-mono font-bold tabular-nums",
          cfg.fontSize,
          isDanger
            ? "text-destructive"
            : isWarning
              ? "text-primary"
              : "text-foreground",
        )}
      >
        {formatTime(seconds)}
      </span>
    </div>
  );
}
