import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Play,
  Shield,
  Star,
  Swords,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { BadgeQueue } from "../components/BadgePopup";
import { LevelCard } from "../components/LevelCard";
import { PageLoader, SkeletonCard } from "../components/LoadingSpinner";
import { ProgressBar } from "../components/ProgressBar";
import { useAuth } from "../hooks/useAuth";
import { generateStaticLevels, useAllLevels } from "../hooks/useBackend";
import { useLocalProgress } from "../hooks/useLocalProgress";
import type { BadgeData, LevelInfo } from "../types/game";

// ─── Constants ─────────────────────────────────────────────────────────────────
const LEVELS_PER_PAGE = 20;

// ─── Badge definitions ────────────────────────────────────────────────────────

const ALL_BADGES: BadgeData[] = [
  {
    id: "level3_explorer",
    title: "Level 3 Explorer",
    description: "Completed Level 3 and explored the algorithms arena.",
    icon: "shield",
  },
  {
    id: "level5_champion",
    title: "Level 5 Champion",
    description: "Blazed through 5 full levels — a true champion!",
    icon: "trophy",
  },
  {
    id: "500pts_sharp_mind",
    title: "Sharp Mind",
    description: "Accumulated 500 total points through your answers.",
    icon: "zap",
  },
  {
    id: "1000pts_interview_master",
    title: "Interview Master",
    description: "Reached 1,000 points — interview anxiety? What anxiety?",
    icon: "star",
  },
];

function computeEarnedBadges(
  completedCount: number,
  totalScore: number,
): BadgeData[] {
  const earned: BadgeData[] = [];
  if (completedCount >= 3) earned.push(ALL_BADGES[0]);
  if (completedCount >= 5) earned.push(ALL_BADGES[1]);
  if (totalScore >= 500) earned.push(ALL_BADGES[2]);
  if (totalScore >= 1000) earned.push(ALL_BADGES[3]);
  return earned;
}

function getLevelState(
  levelId: bigint,
  highestUnlocked: number,
  completedLevels: Record<
    number,
    { passed: boolean; score: number; timeTaken: number }
  >,
): "locked" | "unlocked" | "completed" | "in_progress" {
  const n = Number(levelId);
  const completed = completedLevels[n];
  if (completed?.passed) return "completed";
  if (n === 1 || n <= highestUnlocked)
    return n === highestUnlocked ? "unlocked" : "in_progress";
  return "locked";
}

// ─── Main page ─────────────────────────────────────────────────────────────────

export function HomePage() {
  const { data: levelsData, isLoading: levelsLoading } = useAllLevels();
  const localProgress = useLocalProgress();
  const { account } = useAuth();

  const [badgeQueue, setBadgeQueue] = useState<BadgeData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [selectedResetLevel, setSelectedResetLevel] = useState<number | null>(
    null,
  );

  // Always show 100 levels — use static fallback if backend data is empty/unavailable
  const levels = levelsData && levelsData.length > 0 ? levelsData : undefined;

  const sortedLevels = useMemo(() => {
    const source = levels ?? generateStaticLevels();
    return [...source].sort((a, b) => Number(a.levelId) - Number(b.levelId));
  }, [levels]);

  const highestUnlocked = localProgress.highestUnlockedLevel;
  const completedCount = localProgress.completedCount;
  const totalScore = localProgress.totalScore;
  const totalLevels = sortedLevels.length;
  const progressPercent =
    totalLevels > 0 ? Math.round((completedCount / totalLevels) * 100) : 0;
  const currentLevel = highestUnlocked;
  const earnedBadges = useMemo(
    () => computeEarnedBadges(completedCount, totalScore),
    [completedCount, totalScore],
  );

  const handleDemoBadge = useCallback(() => {
    if (earnedBadges.length > 0) {
      setBadgeQueue((q) => [...q, earnedBadges[0]]);
    }
  }, [earnedBadges]);

  const handleDismissBadge = useCallback((id: string) => {
    setBadgeQueue((q) => q.filter((b) => b.id !== id));
  }, []);

  const completedLevelIds = useMemo(
    () =>
      Object.entries(localProgress.completedLevels)
        .filter(([, completion]) => completion.passed)
        .map(([levelId]) => Number(levelId))
        .sort((a, b) => a - b),
    [localProgress.completedLevels],
  );

  const handleResetProgress = useCallback(() => {
    setSelectedResetLevel(completedLevelIds[0] ?? null);
    setResetDialogOpen(true);
  }, [completedLevelIds]);

  const confirmResetProgress = useCallback(() => {
    if (selectedResetLevel !== null) {
      localProgress.resetLevel(selectedResetLevel);
    }
    setBadgeQueue([]);
    setResetDialogOpen(false);
  }, [localProgress, selectedResetLevel]);

  if (levelsLoading) return <PageLoader label="Loading your adventure..." />;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        {/* ── Hero Banner ─────────────────────────────────────────────────── */}
        <HeroBanner
          currentLevel={currentLevel}
          totalScore={totalScore}
          completedCount={completedCount}
          progressPercent={progressPercent}
          totalLevels={totalLevels}
          onDemoBadge={handleDemoBadge}
          onResetProgress={handleResetProgress}
          hasBadges={earnedBadges.length > 0}
          canResetLevel={completedLevelIds.length > 0}
          playerName={account?.name ?? "Player"}
        />

        {/* ── Stats Bar ───────────────────────────────────────────────────── */}
        <StatsBar
          totalScore={totalScore}
          completedCount={completedCount}
          currentLevel={currentLevel}
          progressPercent={progressPercent}
          streak={account?.currentStreak ?? 0}
        />

        {/* ── Badge Showcase ──────────────────────────────────────────────── */}
        <BadgeShowcase earned={earnedBadges} all={ALL_BADGES} />

        {/* ── Levels Section ──────────────────────────────────────────────── */}
        <LevelsSection
          levels={sortedLevels}
          highestUnlocked={highestUnlocked}
          completedLevels={localProgress.completedLevels}
          isLoading={levelsLoading}
          totalLevels={totalLevels}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>

      <BadgeQueue badges={badgeQueue} onDismiss={handleDismissBadge} />

      <AlertDialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset one completed level</AlertDialogTitle>
            <AlertDialogDescription>
              Select the particular level you want to clear. Your other
              completed levels and account progress will remain unchanged.
            </AlertDialogDescription>
            {completedLevelIds.length > 0 ? (
              <select
                value={selectedResetLevel ?? ""}
                onChange={(event) =>
                  setSelectedResetLevel(Number(event.target.value))
                }
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              >
                {completedLevelIds.map((levelId) => (
                  <option key={levelId} value={levelId}>
                    Level {levelId}
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-sm text-muted-foreground">
                Complete a level before using level reset.
              </p>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmResetProgress}
              disabled={selectedResetLevel === null}
            >
              Reset selected level
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// ─── Hero Banner ───────────────────────────────────────────────────────────────

interface HeroBannerProps {
  currentLevel: number;
  totalScore: number;
  completedCount: number;
  progressPercent: number;
  totalLevels: number;
  onDemoBadge: () => void;
  onResetProgress: () => void;
  hasBadges: boolean;
  canResetLevel: boolean;
  playerName: string;
}

function HeroBanner({
  currentLevel,
  totalScore,
  completedCount,
  progressPercent,
  totalLevels,
  onDemoBadge,
  onResetProgress,
  hasBadges,
  canResetLevel,
  playerName,
}: HeroBannerProps) {
  const headline =
    completedCount === 0
      ? "Ready to conquer your first interview challenge?"
      : completedCount === 1
        ? "Great start! Keep the momentum going."
        : `${completedCount} levels down — you're on fire!`;

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative rounded-2xl overflow-hidden border border-border shadow-game-lg"
      data-ocid="hero-banner"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-card via-card to-muted pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/8 via-transparent to-accent/8 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-secondary" />

      <div className="relative p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <motion.div
              whileHover={{ scale: 1.06 }}
              className="relative flex-shrink-0"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-game glow-primary">
                <div className="w-16 h-16 rounded-full bg-card flex flex-col items-center justify-center">
                  <span className="font-mono text-xs text-muted-foreground leading-none">
                    LVL
                  </span>
                  <span className="font-display font-black text-2xl text-foreground leading-none">
                    {currentLevel}
                  </span>
                </div>
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-accent flex items-center justify-center">
                <span className="absolute w-3.5 h-3.5 rounded-full bg-accent animate-ping opacity-60" />
              </span>
            </motion.div>

            <div className="min-w-0 flex-1">
              <h1 className="font-display font-bold text-xl sm:text-2xl text-foreground leading-tight mb-0.5">
                {playerName}’s Journey
              </h1>
              <p className="text-sm text-muted-foreground mb-3">{headline}</p>
              <ProgressBar
                value={completedCount}
                max={totalLevels || 1}
                label={`${completedCount} / ${totalLevels} levels`}
                showPercent
                variant="xp"
                size="lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 items-start sm:items-end shrink-0">
            <Link to="/level/$id" params={{ id: String(currentLevel) }}>
              <Button
                className="gap-2 font-display font-semibold shadow-game"
                data-ocid="hero-play-cta"
              >
                <Play size={16} />
                {completedCount === 0
                  ? "Start Level 1"
                  : `Play Level ${currentLevel}`}
              </Button>
            </Link>
            <Button
              type="button"
              variant="outline"
              onClick={onResetProgress}
              className="gap-2 font-display font-semibold"
              data-ocid="hero-reset-progress"
              disabled={!canResetLevel}
            >
              Reset Level
            </Button>
            {hasBadges && (
              <button
                type="button"
                onClick={onDemoBadge}
                className="text-xs text-accent hover:text-accent/80 transition-smooth underline underline-offset-2"
                data-ocid="demo-badge-btn"
              >
                Preview badge popup ✨
              </button>
            )}
            <span className="text-xs text-muted-foreground font-mono">
              {totalScore.toLocaleString()} total pts · {progressPercent}% done
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Stats Bar ─────────────────────────────────────────────────────────────────

interface StatsBarProps {
  totalScore: number;
  completedCount: number;
  currentLevel: number;
  progressPercent: number;
  streak: number;
}

const STAT_ITEMS = (p: StatsBarProps) => [
  {
    icon: <Trophy size={20} className="text-primary" />,
    label: "Total Score",
    value: p.totalScore.toLocaleString(),
    unit: "pts",
    color: "text-primary",
    ocid: "stat-score",
  },
  {
    icon: <CheckCircle2 size={20} className="text-accent" />,
    label: "Levels Cleared",
    value: String(p.completedCount),
    unit: "done",
    color: "text-accent",
    ocid: "stat-completed",
  },
  {
    icon: <Flame size={20} className="text-secondary" />,
    label: "Current Level",
    value: String(p.currentLevel),
    unit: "active",
    color: "text-secondary",
    ocid: "stat-level",
  },
  {
    icon: <Flame size={20} className="text-orange-400" />,
    label: "Daily Streak",
    value: String(p.streak),
    unit: "days",
    color: "text-orange-400",
    ocid: "stat-streak",
  },
  {
    icon: <Target size={20} className="text-chart-1" />,
    label: "Overall Progress",
    value: `${p.progressPercent}`,
    unit: "%",
    color: "text-chart-1",
    ocid: "stat-progress",
  },
];

function StatsBar(props: StatsBarProps) {
  const items = STAT_ITEMS(props);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.35 }}
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
      data-ocid="stats-bar"
    >
      {items.map((item, i) => (
        <motion.div
          key={item.ocid}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 + i * 0.06, duration: 0.3 }}
          className="rounded-xl border border-border bg-card p-4 flex flex-col items-center text-center shadow-game hover:shadow-game-lg transition-smooth"
          data-ocid={item.ocid}
        >
          <div className="mb-1.5">{item.icon}</div>
          <div className="flex items-baseline gap-0.5">
            <span
              className={cn("font-display font-black text-2xl", item.color)}
            >
              {item.value}
            </span>
            <span className="text-xs text-muted-foreground">{item.unit}</span>
          </div>
          <span className="text-xs text-muted-foreground mt-0.5">
            {item.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  );
}

// ─── Badge Showcase ─────────────────────────────────────────────────────────────

const BADGE_ICON_MAP: Record<string, React.ReactNode> = {
  trophy: <Trophy size={24} />,
  star: <Star size={24} />,
  zap: <Zap size={24} />,
  shield: <Shield size={24} />,
  target: <Target size={24} />,
};

interface BadgeShowcaseProps {
  earned: BadgeData[];
  all: BadgeData[];
}

function BadgeShowcase({ earned, all }: BadgeShowcaseProps) {
  const earnedIds = new Set(earned.map((b) => b.id));

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-border bg-muted/30 p-5 sm:p-6"
      data-ocid="badge-showcase"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-bold text-lg text-foreground flex items-center gap-2">
            <Star size={18} className="text-primary" />
            Achievements
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {earned.length} / {all.length} badges earned
          </p>
        </div>
        <Badge
          variant="secondary"
          className="font-mono text-xs"
          data-ocid="badge-count"
        >
          {earned.length}/{all.length}
        </Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {all.map((badge, i) => {
          const isEarned = earnedIds.has(badge.id);
          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.3 }}
              className={cn(
                "relative rounded-xl border p-3 flex flex-col items-center text-center gap-2 transition-smooth",
                isEarned
                  ? "border-accent/40 bg-card shadow-game glow-accent hover:shadow-game-lg"
                  : "border-border bg-card/50 opacity-50 grayscale",
              )}
              data-ocid={`badge-${badge.id}`}
            >
              <div
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  isEarned
                    ? "bg-gradient-to-br from-accent to-primary text-accent-foreground shadow-game"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {BADGE_ICON_MAP[badge.icon] ?? <Trophy size={24} />}
              </div>
              <div className="min-w-0 w-full">
                <p className="font-display font-semibold text-xs text-foreground leading-tight line-clamp-2">
                  {badge.title}
                </p>
                {isEarned && (
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2 hidden sm:block">
                    {badge.description}
                  </p>
                )}
              </div>
              {isEarned && (
                <span className="absolute top-2 right-2">
                  <CheckCircle2 size={12} className="text-accent" />
                </span>
              )}
              {!isEarned && (
                <span className="text-xs text-muted-foreground">Locked</span>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}

// ─── Levels Section with pagination ──────────────────────────────────────────

interface LevelsSectionProps {
  levels: LevelInfo[];
  highestUnlocked: number;
  completedLevels: Record<
    number,
    { passed: boolean; score: number; timeTaken: number }
  >;
  isLoading: boolean;
  totalLevels: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

function LevelsSection({
  levels,
  highestUnlocked,
  completedLevels,
  isLoading,
  totalLevels,
  currentPage,
  onPageChange,
}: LevelsSectionProps) {
  const totalPages = Math.max(1, Math.ceil(levels.length / LEVELS_PER_PAGE));

  const pageLevels = useMemo(() => {
    const start = (currentPage - 1) * LEVELS_PER_PAGE;
    return levels.slice(start, start + LEVELS_PER_PAGE);
  }, [levels, currentPage]);

  const startNum = (currentPage - 1) * LEVELS_PER_PAGE + 1;
  const endNum = Math.min(currentPage * LEVELS_PER_PAGE, levels.length);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      data-ocid="levels-section"
    >
      {/* Section header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h2 className="font-display font-bold text-lg text-foreground flex items-center gap-2">
          <Swords size={18} className="text-accent" />
          Game Levels
        </h2>
        <div className="flex items-center gap-3">
          {!isLoading && totalLevels > 0 && (
            <span className="text-xs text-muted-foreground font-mono">
              {startNum}–{endNum} of {totalLevels}
            </span>
          )}
          {!isLoading && totalLevels > 0 && (
            <span className="text-xs text-muted-foreground font-mono">
              Page {currentPage}/{totalPages}
            </span>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((id) => (
            <SkeletonCard key={id} />
          ))}
        </div>
      ) : (
        <>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
            data-ocid="levels-grid"
          >
            {pageLevels.map((level, i) => {
              const levelNum = Number(level.levelId);
              const state = getLevelState(
                level.levelId,
                highestUnlocked,
                completedLevels,
              );
              const completedData = completedLevels[levelNum];
              return (
                <LevelCard
                  key={level.levelId.toString()}
                  level={level}
                  state={state}
                  bestScore={
                    completedData?.passed ? completedData.score : undefined
                  }
                  index={i}
                />
              );
            })}
          </div>

          {/* Pagination controls */}
          {totalPages > 1 && (
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange}
            />
          )}
        </>
      )}
    </motion.section>
  );
}

// ─── Pagination Controls ───────────────────────────────────────────────────────

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  // Build page number range (show up to 5 pages around current)
  const pages = useMemo(() => {
    const delta = 2;
    const left = Math.max(1, currentPage - delta);
    const right = Math.min(totalPages, currentPage + delta);
    const result: number[] = [];
    for (let i = left; i <= right; i++) result.push(i);
    return result;
  }, [currentPage, totalPages]);

  const handlePageChange = useCallback(
    (page: number) => {
      onPageChange(page);
      // Scroll levels section into view smoothly
      document
        .querySelector("[data-ocid='levels-section']")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [onPageChange],
  );

  return (
    <div
      className="flex items-center justify-center gap-2 mt-6 flex-wrap"
      data-ocid="levels-pagination"
    >
      <Button
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="gap-1 font-mono"
        data-ocid="pagination-prev"
        aria-label="Previous page"
      >
        <ChevronLeft size={14} /> Prev
      </Button>

      {pages[0] > 1 && (
        <>
          <PageButton
            page={1}
            active={currentPage === 1}
            onClick={handlePageChange}
          />
          {pages[0] > 2 && (
            <span className="text-muted-foreground text-xs px-1">…</span>
          )}
        </>
      )}

      {pages.map((p) => (
        <PageButton
          key={p}
          page={p}
          active={currentPage === p}
          onClick={handlePageChange}
        />
      ))}

      {pages[pages.length - 1] < totalPages && (
        <>
          {pages[pages.length - 1] < totalPages - 1 && (
            <span className="text-muted-foreground text-xs px-1">…</span>
          )}
          <PageButton
            page={totalPages}
            active={currentPage === totalPages}
            onClick={handlePageChange}
          />
        </>
      )}

      <Button
        variant="outline"
        size="sm"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="gap-1 font-mono"
        data-ocid="pagination-next"
        aria-label="Next page"
      >
        Next <ChevronRight size={14} />
      </Button>
    </div>
  );
}

function PageButton({
  page,
  active,
  onClick,
}: {
  page: number;
  active: boolean;
  onClick: (p: number) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onClick(page)}
      className={cn(
        "w-8 h-8 rounded-lg text-xs font-mono font-bold transition-smooth",
        active
          ? "bg-primary text-primary-foreground shadow-game"
          : "bg-card border border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
      )}
      aria-current={active ? "page" : undefined}
      data-ocid={`pagination-page-${page}`}
    >
      {page}
    </button>
  );
}
