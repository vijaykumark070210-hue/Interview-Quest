import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowUpDown, Crown, Flame, Medal, Trophy, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { memo, useMemo, useState } from "react";
import { useWeeklyLeaderboard } from "../hooks/useAccounts";
import { type LeaderboardEntry, getWeekKey } from "../lib/accountStore";

type SortKey = "score" | "level";

const INITIAL_SHOW = 20;
const SHOW_MORE_STEP = 20;

// ---------- Medal / rank badge ----------

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1)
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-yellow-500/20 border border-yellow-400/40">
        <Crown className="w-4 h-4 text-yellow-400" />
      </span>
    );
  if (rank === 2)
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-muted/60 border border-border/60">
        <Medal className="w-4 h-4 text-muted-foreground" />
      </span>
    );
  if (rank === 3)
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-700/20 border border-amber-600/40">
        <Medal className="w-4 h-4 text-amber-500" />
      </span>
    );
  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-muted/50">
      <span className="text-sm font-bold text-muted-foreground font-display">
        {rank}
      </span>
    </span>
  );
}

// ---------- Row skeleton ----------

const SKELETON_KEYS = [
  "sk-a",
  "sk-b",
  "sk-c",
  "sk-d",
  "sk-e",
  "sk-f",
  "sk-g",
  "sk-h",
];

function SkeletonList() {
  return (
    <>
      {SKELETON_KEYS.map((k) => (
        <div
          key={k}
          className="flex items-center gap-4 px-4 py-3 rounded-xl border border-border/50 bg-card/40"
        >
          <Skeleton className="w-8 h-8 rounded-full shrink-0" />
          <div className="flex-1 min-w-0 space-y-1.5">
            <Skeleton className="h-4 w-32 rounded" />
            <Skeleton className="h-3 w-20 rounded" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full shrink-0" />
          <Skeleton className="h-6 w-12 rounded-full shrink-0" />
        </div>
      ))}
    </>
  );
}

// ---------- Individual row (memoized) ----------

interface RowProps {
  entry: LeaderboardEntry;
  rank: number;
  index: number;
}

const LeaderboardRow = memo(function LeaderboardRow({
  entry,
  rank,
  index,
}: RowProps) {
  const isTop3 = rank <= 3;

  const rowBg = isTop3
    ? rank === 1
      ? "bg-yellow-500/5 border-yellow-400/25"
      : rank === 2
        ? "bg-muted/20 border-border/40"
        : "bg-amber-700/5 border-amber-600/25"
    : "bg-card/40 border-border/50 hover:bg-card/70 hover:border-border";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.045, 0.6),
        ease: "easeOut",
      }}
      className={[
        "flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-3 rounded-xl border transition-smooth",
        rowBg,
      ].join(" ")}
      data-ocid={`leaderboard-row-${rank}`}
    >
      <div className="shrink-0">
        <RankBadge rank={rank} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-display font-bold truncate text-sm sm:text-base text-foreground">
            {entry.characterName || "Anonymous"}
          </span>
          {rank === 1 && (
            <Badge className="text-xs bg-yellow-500/20 text-yellow-300 border-yellow-400/30 px-1.5 py-0 h-4 shrink-0">
              Champion
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-muted-foreground">
            Lvl{" "}
            <span className="font-semibold text-secondary">
              {entry.highestLevel}
            </span>
          </span>
          <span className="text-muted-foreground/40 text-xs">·</span>
          <span className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground/70">
              {entry.weeklyCompletedLevels}
            </span>{" "}
            this week
          </span>
          <span className="text-muted-foreground/40 text-xs">·</span>
          <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
            <Flame className="w-3 h-3 text-secondary" /> {entry.streak}d
          </span>
        </div>
      </div>

      <div className="shrink-0 text-right">
        <div className="flex items-center gap-1 justify-end">
          <Zap className="w-3.5 h-3.5 text-primary" />
          <span
            className={[
              "font-display font-bold text-sm sm:text-base",
              isTop3 ? "text-primary" : "text-foreground/80",
            ].join(" ")}
          >
            {entry.weeklyScore.toLocaleString()}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">pts</span>
      </div>
    </motion.div>
  );
});

// ---------- Podium ----------

function Podium({ top3 }: { top3: LeaderboardEntry[] }) {
  if (top3.length < 3) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="grid grid-cols-3 gap-2 mb-5 p-4 rounded-2xl bg-card/50 border border-border/50"
      data-ocid="leaderboard-podium"
    >
      {/* 2nd */}
      <div className="flex flex-col items-center gap-1 pt-4">
        <div className="w-10 h-10 rounded-full bg-muted/30 border-2 border-border/60 flex items-center justify-center">
          <span className="text-lg font-display font-black text-muted-foreground">
            2
          </span>
        </div>
        <span className="text-xs font-display font-bold text-foreground/80 truncate max-w-full px-1 text-center">
          {top3[1].characterName || "—"}
        </span>
        <span className="text-xs text-muted-foreground">
          {top3[1].weeklyScore.toLocaleString()} pts
        </span>
      </div>
      {/* 1st */}
      <div className="flex flex-col items-center gap-1 -mt-3">
        <div className="w-12 h-12 rounded-full bg-yellow-500/15 border-2 border-yellow-400/60 flex items-center justify-center glow-primary mb-0.5">
          <Crown className="w-6 h-6 text-yellow-400" />
        </div>
        <span className="text-xs font-display font-black text-foreground truncate max-w-full px-1 text-center">
          {top3[0].characterName || "—"}
        </span>
        <span className="text-xs text-primary font-semibold">
          {top3[0].weeklyScore.toLocaleString()} pts
        </span>
      </div>
      {/* 3rd */}
      <div className="flex flex-col items-center gap-1 pt-4">
        <div className="w-10 h-10 rounded-full bg-amber-700/10 border-2 border-amber-600/50 flex items-center justify-center">
          <span className="text-lg font-display font-black text-amber-500">
            3
          </span>
        </div>
        <span className="text-xs font-display font-bold text-foreground/80 truncate max-w-full px-1 text-center">
          {top3[2].characterName || "—"}
        </span>
        <span className="text-xs text-muted-foreground">
          {top3[2].weeklyScore.toLocaleString()} pts
        </span>
      </div>
    </motion.div>
  );
}

// ---------- Empty state ----------

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-20 px-4 text-center"
      data-ocid="leaderboard-empty-state"
    >
      <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-6 glow-primary">
        <Trophy className="w-10 h-10 text-primary" />
      </div>
      <h3 className="font-display font-bold text-xl text-foreground mb-2">
        No Champions Yet
      </h3>
      <p className="text-muted-foreground text-sm max-w-xs mb-6">
        Be the first to complete a level and claim the top spot on the
        leaderboard!
      </p>
      <Button
        className="font-display font-semibold"
        data-ocid="leaderboard-empty-cta"
        onClick={() => {
          window.location.href = "/";
        }}
      >
        Start Playing
      </Button>
    </motion.div>
  );
}

// ---------- Main page ----------

export function LeaderboardPage() {
  const [sortBy, setSortBy] = useState<SortKey>("score");
  const [showCount, setShowCount] = useState(INITIAL_SHOW);
  const { data: leaderboard, isLoading } = useWeeklyLeaderboard();

  const sorted = useMemo<LeaderboardEntry[]>(() => {
    if (!leaderboard) return [];
    return [...leaderboard].sort((a, b) =>
      sortBy === "score"
        ? b.weeklyScore - a.weeklyScore
        : b.highestLevel - a.highestLevel,
    );
  }, [leaderboard, sortBy]);

  const visible = sorted.slice(0, showCount);
  const hasMore = showCount < sorted.length;

  const handleSortChange = (key: SortKey) => {
    setSortBy(key);
    setShowCount(INITIAL_SHOW); // reset pagination on sort change
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header zone */}
      <div className="bg-card border-b border-border/50 shadow-subtle">
        <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center glow-primary">
              <Trophy className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-foreground leading-tight">
                Weekly Leaderboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Week of {getWeekKey()} · resets every Monday
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Sort + count row */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-muted-foreground">
            {isLoading ? (
              <Skeleton className="h-4 w-28 inline-block" />
            ) : (
              <>
                <span className="font-semibold text-foreground">
                  {sorted.length}
                </span>{" "}
                players ranked
              </>
            )}
          </p>
          <div
            className="flex items-center gap-1 bg-muted/60 rounded-lg p-1 border border-border/50"
            data-ocid="leaderboard-sort-toggle"
          >
            <button
              type="button"
              onClick={() => handleSortChange("score")}
              className={[
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display font-semibold transition-smooth",
                sortBy === "score"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
              data-ocid="leaderboard-sort-score"
            >
              <Zap className="w-3 h-3" />
              Weekly Score
            </button>
            <button
              type="button"
              onClick={() => handleSortChange("level")}
              className={[
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-display font-semibold transition-smooth",
                sortBy === "level"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
              data-ocid="leaderboard-sort-level"
            >
              <ArrowUpDown className="w-3 h-3" />
              Level
            </button>
          </div>
        </div>

        {/* Podium */}
        {!isLoading && visible.length >= 3 && (
          <Podium top3={visible.slice(0, 3)} />
        )}

        {/* Rows */}
        <div className="space-y-2" data-ocid="leaderboard-list">
          {isLoading ? (
            <SkeletonList />
          ) : visible.length === 0 ? (
            <EmptyState />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div key={sortBy} className="space-y-2">
                {visible.map((entry, index) => (
                  <LeaderboardRow
                    key={entry.id}
                    entry={entry}
                    rank={index + 1}
                    index={index}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Show more button */}
        {!isLoading && hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-5 flex flex-col items-center gap-2"
            data-ocid="leaderboard-show-more"
          >
            <Button
              variant="outline"
              onClick={() => setShowCount((c) => c + SHOW_MORE_STEP)}
              className="font-display font-semibold gap-2"
            >
              Show more players
              <span className="text-xs text-muted-foreground font-mono">
                ({sorted.length - showCount} remaining)
              </span>
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
