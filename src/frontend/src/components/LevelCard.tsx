import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
  Play,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { memo } from "react";
import type { LevelInfo } from "../types/game";

export type LevelState = "locked" | "unlocked" | "completed" | "in_progress";

interface LevelCardProps {
  level: LevelInfo;
  state: LevelState;
  bestScore?: number;
  index: number;
}

const stateConfig = {
  locked: {
    border: "border-border",
    bg: "bg-card",
    icon: <Lock size={18} className="text-muted-foreground" />,
    label: "Locked",
    labelColor: "text-muted-foreground",
    badgeBg: "bg-muted",
    badgeText: "text-muted-foreground",
    interactive: false,
  },
  unlocked: {
    border: "border-primary/40 hover:border-primary",
    bg: "bg-card hover:bg-primary/5",
    icon: <Play size={18} className="text-primary" />,
    label: "Start",
    labelColor: "text-primary",
    badgeBg: "bg-primary/15",
    badgeText: "text-primary",
    interactive: true,
  },
  in_progress: {
    border: "border-accent/50 hover:border-accent",
    bg: "bg-card hover:bg-accent/5",
    icon: <Zap size={18} className="text-accent" />,
    label: "In Progress",
    labelColor: "text-accent",
    badgeBg: "bg-accent/15",
    badgeText: "text-accent",
    interactive: true,
  },
  completed: {
    border: "border-secondary/40",
    bg: "bg-card",
    icon: <CheckCircle2 size={18} className="text-secondary" />,
    label: "Completed",
    labelColor: "text-secondary",
    badgeBg: "bg-secondary/15",
    badgeText: "text-secondary",
    interactive: true,
  },
};

export const LevelCard = memo(function LevelCard({
  level,
  state,
  bestScore,
  index,
}: LevelCardProps) {
  const cfg = stateConfig[state];
  const levelNum = Number(level.levelId);
  const timeLimitMin = Math.round(Number(level.timeLimitSeconds) / 60);

  const cardContent = (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.04, 0.4), duration: 0.3 }}
      className={cn(
        "relative rounded-xl border p-4 transition-smooth shadow-game",
        cfg.border,
        cfg.bg,
        cfg.interactive && "cursor-pointer active:scale-[0.98]",
      )}
      data-ocid={`level-card-${levelNum}`}
    >
      {/* Level number badge */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm",
              cfg.badgeBg,
              cfg.badgeText,
            )}
          >
            {levelNum}
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-foreground text-sm leading-tight truncate max-w-[140px]">
              {level.title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {cfg.icon}
          {cfg.interactive && (
            <ChevronRight size={14} className={cfg.labelColor} />
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock size={12} />
          {timeLimitMin}m
        </span>
        <span>{Number(level.mcqCount)} MCQs</span>
        <span>{Number(level.codingCount)} Coding</span>
      </div>

      {/* Best score for completed */}
      {state === "completed" && bestScore !== undefined && (
        <div className="mt-2 pt-2 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Best Score</span>
          <span className="text-xs font-mono font-bold text-secondary">
            {bestScore.toLocaleString()} pts
          </span>
        </div>
      )}

      {/* Status label */}
      <div className="mt-2">
        <span className={cn("text-xs font-semibold", cfg.labelColor)}>
          {state === "locked" ? (
            <span className="flex items-center gap-1">
              <Lock size={10} /> Locked — complete previous level
            </span>
          ) : (
            cfg.label
          )}
        </span>
      </div>

      {/* Unlock animation overlay */}
      {state === "unlocked" && (
        <div className="absolute top-2 right-10">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
        </div>
      )}
    </motion.div>
  );

  if (!cfg.interactive) return cardContent;

  return (
    <Link to="/level/$id" params={{ id: levelNum.toString() }}>
      {cardContent}
    </Link>
  );
});
