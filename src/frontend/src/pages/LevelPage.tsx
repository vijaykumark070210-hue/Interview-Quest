import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  ChevronRight,
  Clock,
  Code,
  HelpCircle,
  Play,
  RefreshCw,
  Send,
  Trophy,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { BadgePopup } from "../components/BadgePopup";
import { CountdownTimer } from "../components/CountdownTimer";
import { LevelPageSkeleton } from "../components/LoadingSpinner";
import { ProgressBar } from "../components/ProgressBar";
import {
  useLevelCodingChallenges,
  useLevelInfo,
  useLevelMcqs,
  useSubmitLevelAnswers,
} from "../hooks/useBackend";
import { useLocalProgress } from "../hooks/useLocalProgress";
import { CodingChallengeType } from "../types/game";
import type {
  BadgeData,
  CodingChallenge,
  LevelAttempt,
  McqQuestion,
} from "../types/game";

// ─── Types ────────────────────────────────────────────────────────────────────
type PagePhase = "instructions" | "playing" | "results";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export function LevelPage() {
  const { id } = useParams({ from: "/level/$id" });
  const levelId = BigInt(id);
  const navigate = useNavigate();

  const { data: levelInfo, isLoading: infoLoading } = useLevelInfo(levelId);
  const { data: mcqs = [], isLoading: mcqsLoading } = useLevelMcqs(levelId);
  const { data: coding = [], isLoading: codingLoading } =
    useLevelCodingChallenges(levelId);
  const { mutateAsync: submitAnswers, isPending: isSubmitting } =
    useSubmitLevelAnswers();
  const localProgress = useLocalProgress();

  const [pagePhase, setPagePhase] = useState<PagePhase>("instructions");
  const [result, setResult] = useState<LevelAttempt | null>(null);
  const [badges, setBadges] = useState<BadgeData[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Game state (timer only runs during "playing" phase)
  const [timeRemaining, setTimeRemaining] = useState(300);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [mcqAnswers, setMcqAnswers] = useState<Map<string, string>>(new Map());
  const [codingAnswers, setCodingAnswers] = useState<Map<string, string>>(
    new Map(),
  );
  const [questionPhase, setQuestionPhase] = useState<
    "mcq" | "coding" | "review"
  >("mcq");
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  // Sync time limit when levelInfo loads
  useEffect(() => {
    if (levelInfo) {
      setTimeRemaining(Number(levelInfo.timeLimitSeconds));
    }
  }, [levelInfo]);

  // Timer countdown
  useEffect(() => {
    if (!isTimerActive) return;
    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setIsTimerActive(false);
          // Auto-submit
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current!);
  }, [isTimerActive]); // eslint-disable-line

  // Redirect if locked using localStorage progress (not backend)
  useEffect(() => {
    if (!infoLoading && !localProgress.isLevelUnlocked(Number(levelId))) {
      void navigate({ to: "/" });
    }
  }, [infoLoading, levelId, localProgress, navigate]);

  const handleStart = useCallback(() => {
    startTimeRef.current = Date.now();
    setIsTimerActive(true);
    setPagePhase("playing");
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsTimerActive(false);
  }, []);

  const buildSubmitPayload = useCallback(() => {
    const mcqArr = Array.from(mcqAnswers.entries()).map(
      ([questionId, selectedOptionId]) => ({
        questionId: BigInt(questionId),
        selectedOptionId,
      }),
    );
    const codingArr = Array.from(codingAnswers.entries()).map(
      ([challengeId, answer]) => ({
        challengeId: BigInt(challengeId),
        answer,
      }),
    );
    return { mcqArr, codingArr };
  }, [mcqAnswers, codingAnswers]);

  const handleSubmit = useCallback(async () => {
    stopTimer();
    setSubmitError(null);
    const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000);
    const { mcqArr, codingArr } = buildSubmitPayload();
    try {
      const attempt = await submitAnswers({
        levelId,
        mcqAnswers: mcqArr,
        codingAnswers: codingArr,
        timeTakenSeconds: BigInt(timeTaken),
      });
      // Update localStorage progress — this is the source of truth for unlock state
      localProgress.markLevelCompleted(
        Number(levelId),
        Number(attempt.totalScore),
        timeTaken,
      );
      setResult(attempt);
      setPagePhase("results");
      if (attempt.passed) {
        setBadges([
          {
            id: `level-${id}-complete`,
            title: `Level ${id} Master!`,
            description: "Achievement Unlocked",
            icon: "trophy",
          },
        ]);
      }
    } catch {
      setSubmitError("Failed to submit. Please try again.");
    }
  }, [
    stopTimer,
    buildSubmitPayload,
    submitAnswers,
    levelId,
    id,
    localProgress,
  ]);

  // Separate ref-based handler for auto-submit (avoids stale closure in timer)
  const handleSubmitRef = useRef(handleSubmit);
  handleSubmitRef.current = handleSubmit;
  function handleAutoSubmit() {
    void handleSubmitRef.current();
  }

  const answerMcq = useCallback((questionId: string, optionId: string) => {
    setMcqAnswers((prev) => {
      const next = new Map(prev);
      next.set(questionId, optionId);
      return next;
    });
  }, []);

  const answerCoding = useCallback((challengeId: string, answer: string) => {
    setCodingAnswers((prev) => {
      const next = new Map(prev);
      next.set(challengeId, answer);
      return next;
    });
  }, []);

  const nextQuestion = useCallback(() => {
    if (questionPhase === "mcq") {
      const nextIdx = currentIndex + 1;
      if (nextIdx >= mcqs.length) {
        setQuestionPhase("coding");
        setCurrentIndex(0);
      } else {
        setCurrentIndex(nextIdx);
      }
    } else if (questionPhase === "coding") {
      const nextIdx = currentIndex + 1;
      if (nextIdx >= coding.length) {
        setQuestionPhase("review");
        setCurrentIndex(0);
      } else {
        setCurrentIndex(nextIdx);
      }
    }
  }, [questionPhase, currentIndex, mcqs.length, coding.length]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    } else if (questionPhase === "coding") {
      setQuestionPhase("mcq");
      setCurrentIndex(mcqs.length - 1);
    }
  }, [currentIndex, questionPhase, mcqs.length]);

  const totalQuestions = mcqs.length + coding.length;
  const answeredCount = mcqAnswers.size + codingAnswers.size;
  const timeLimitSeconds = Number(levelInfo?.timeLimitSeconds ?? 300);

  if (infoLoading || mcqsLoading || codingLoading) return <LevelPageSkeleton />;
  if (!levelInfo)
    return (
      <div className="p-8 text-center text-muted-foreground">
        Level not found.
      </div>
    );

  return (
    <div className="min-h-screen bg-background">
      <BadgePopup
        badge={badges[0] ?? null}
        onClose={() => setBadges((b) => b.slice(1))}
      />

      <AnimatePresence mode="wait">
        {pagePhase === "instructions" && (
          <motion.div
            key="instructions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <InstructionsPhase
              levelId={id}
              levelInfo={levelInfo}
              mcqCount={mcqs.length}
              codingCount={coding.length}
              onBack={() => navigate({ to: "/" })}
              onStart={handleStart}
            />
          </motion.div>
        )}

        {pagePhase === "playing" && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <PlayingPhase
              levelId={id}
              levelTitle={levelInfo.title}
              mcqs={mcqs}
              coding={coding}
              totalQuestions={totalQuestions}
              answeredCount={answeredCount}
              timeRemaining={timeRemaining}
              timeLimitSeconds={timeLimitSeconds}
              mcqAnswers={mcqAnswers}
              codingAnswers={codingAnswers}
              questionPhase={questionPhase}
              currentIndex={currentIndex}
              isSubmitting={isSubmitting}
              submitError={submitError}
              onAnswerMcq={answerMcq}
              onAnswerCoding={answerCoding}
              onNext={nextQuestion}
              onPrev={prevQuestion}
              onSubmit={handleSubmit}
              onBack={() => navigate({ to: "/" })}
            />
          </motion.div>
        )}

        {pagePhase === "results" && result && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <ResultsPhase
              attempt={result}
              levelId={id}
              levelTitle={levelInfo.title}
              mcqs={mcqs}
              onHome={() => navigate({ to: "/" })}
              onRetry={() => {
                setPagePhase("instructions");
                setResult(null);
                setMcqAnswers(new Map());
                setCodingAnswers(new Map());
                setQuestionPhase("mcq");
                setCurrentIndex(0);
                setTimeRemaining(timeLimitSeconds);
                setSubmitError(null);
              }}
              onNextLevel={() =>
                navigate({
                  to: "/level/$id",
                  params: { id: String(Number(id) + 1) },
                })
              }
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Instructions Phase ───────────────────────────────────────────────────────
function InstructionsPhase({
  levelId,
  levelInfo,
  mcqCount,
  codingCount,
  onBack,
  onStart,
}: {
  levelId: string;
  levelInfo: { title: string; timeLimitSeconds: bigint };
  mcqCount: number;
  codingCount: number;
  onBack: () => void;
  onStart: () => void;
}) {
  const timeLimit = Number(levelInfo.timeLimitSeconds);
  const rules = [
    {
      icon: <Clock size={16} />,
      text: `${formatTime(timeLimit)} total time limit — timer starts when you click Start`,
    },
    {
      icon: <HelpCircle size={16} />,
      text: `${mcqCount} multiple-choice questions (aptitude, HR, technical)`,
    },
    {
      icon: <Code size={16} />,
      text: `${codingCount} coding challenges (I/O, output prediction, error finding)`,
    },
    {
      icon: <AlertCircle size={16} />,
      text: "You may navigate between questions freely before submitting",
    },
    {
      icon: <Trophy size={16} />,
      text: "Earn bonus points for faster completion — aim for the top score!",
    },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
        data-ocid="instructions-back"
      >
        <ArrowLeft size={16} /> Back to Levels
      </button>

      {/* Level header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="text-center space-y-2"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider">
          <BookOpen size={12} /> Level {levelId}
        </div>
        <h1 className="font-display font-bold text-3xl text-foreground">
          {levelInfo.title}
        </h1>
        <p className="text-muted-foreground text-sm">
          Complete all questions within the time limit to advance
        </p>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-3"
      >
        {[
          { label: "MCQs", value: mcqCount, color: "text-primary" },
          { label: "Coding", value: codingCount, color: "text-accent" },
          {
            label: "Minutes",
            value: Math.round(timeLimit / 60),
            color: "text-secondary",
          },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-border bg-card p-4 text-center shadow-game"
          >
            <p className={cn("font-display font-bold text-2xl", color)}>
              {value}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
          </div>
        ))}
      </motion.div>

      {/* Rules */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl border border-border bg-card p-5 shadow-game space-y-3"
      >
        <h2 className="font-display font-semibold text-base text-foreground">
          How it works
        </h2>
        <ul className="space-y-2.5">
          {rules.map((rule) => (
            <li
              key={rule.text}
              className="flex items-start gap-3 text-sm text-foreground"
            >
              <span className="mt-0.5 text-accent shrink-0">{rule.icon}</span>
              <span className="text-muted-foreground">{rule.text}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Start button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Button
          onClick={onStart}
          className="w-full h-14 font-display font-bold text-lg gap-3 shadow-game glow-primary"
          data-ocid="level-start"
        >
          <Play size={20} className="fill-current" />
          Start Level {levelId}
        </Button>
        <p className="text-center text-xs text-muted-foreground mt-3">
          Timer starts immediately when you click Start
        </p>
      </motion.div>
    </div>
  );
}

// ─── Playing Phase ────────────────────────────────────────────────────────────
function PlayingPhase({
  levelId,
  levelTitle,
  mcqs,
  coding,
  totalQuestions,
  answeredCount,
  timeRemaining,
  timeLimitSeconds,
  mcqAnswers,
  codingAnswers,
  questionPhase,
  currentIndex,
  isSubmitting,
  submitError,
  onAnswerMcq,
  onAnswerCoding,
  onNext,
  onPrev,
  onSubmit,
  onBack,
}: {
  levelId: string;
  levelTitle: string;
  mcqs: McqQuestion[];
  coding: CodingChallenge[];
  totalQuestions: number;
  answeredCount: number;
  timeRemaining: number;
  timeLimitSeconds: number;
  mcqAnswers: Map<string, string>;
  codingAnswers: Map<string, string>;
  questionPhase: "mcq" | "coding" | "review";
  currentIndex: number;
  isSubmitting: boolean;
  submitError: string | null;
  onAnswerMcq: (id: string, opt: string) => void;
  onAnswerCoding: (id: string, answer: string) => void;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: () => void;
  onBack: () => void;
}) {
  const currentQ =
    questionPhase === "mcq" ? mcqs[currentIndex] : coding[currentIndex];

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-smooth min-w-0"
          data-ocid="level-back"
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline truncate max-w-[120px]">
            {levelTitle}
          </span>
        </button>

        <div className="flex-1 text-center min-w-0">
          <p className="font-display font-bold text-sm text-foreground truncate">
            Level {levelId} — {levelTitle}
          </p>
        </div>

        <CountdownTimer
          seconds={timeRemaining}
          totalSeconds={timeLimitSeconds}
          warningThreshold={120}
          dangerThreshold={30}
          size="sm"
        />
      </div>

      {/* Progress */}
      <ProgressBar
        value={answeredCount}
        max={totalQuestions}
        label={`Progress: ${answeredCount}/${totalQuestions}`}
        variant="xp"
        size="sm"
        animated={false}
      />

      {/* Section tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: "mcq", label: `MCQ (${mcqs.length})` },
          { key: "coding", label: `Coding (${coding.length})` },
        ].map((tab) => (
          <span
            key={tab.key}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium transition-smooth",
              questionPhase === tab.key
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground",
            )}
          >
            {tab.label}
          </span>
        ))}
        {questionPhase === "review" && (
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground">
            Review
          </span>
        )}
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${questionPhase}-${currentIndex}`}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.2 }}
        >
          {questionPhase === "review" ? (
            <ReviewPanel
              mcqs={mcqs}
              coding={coding}
              mcqAnswers={mcqAnswers}
              codingAnswers={codingAnswers}
              onSubmit={onSubmit}
              isSubmitting={isSubmitting}
              error={submitError}
            />
          ) : questionPhase === "mcq" && currentQ ? (
            <McqPanel
              question={currentQ as McqQuestion}
              selectedOption={mcqAnswers.get(currentQ.id.toString())}
              onSelect={(optId) => onAnswerMcq(currentQ.id.toString(), optId)}
              index={currentIndex}
              total={mcqs.length}
              onNext={onNext}
              onPrev={onPrev}
              canPrev={currentIndex > 0}
              isLast={currentIndex === mcqs.length - 1}
            />
          ) : questionPhase === "coding" && currentQ ? (
            <CodingPanel
              challenge={currentQ as CodingChallenge}
              answer={codingAnswers.get(currentQ.id.toString()) ?? ""}
              onAnswer={(a) => onAnswerCoding(currentQ.id.toString(), a)}
              index={currentIndex}
              total={coding.length}
              onNext={onNext}
              onPrev={onPrev}
              canPrev={currentIndex > 0 || questionPhase === "coding"}
              isLast={currentIndex === coding.length - 1}
            />
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── MCQ Panel ────────────────────────────────────────────────────────────────
const McqPanel = memo(function McqPanel({
  question,
  selectedOption,
  onSelect,
  index,
  total,
  onNext,
  onPrev,
  canPrev,
  isLast,
}: {
  question: McqQuestion;
  selectedOption: string | undefined;
  onSelect: (id: string) => void;
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  canPrev: boolean;
  isLast: boolean;
}) {
  // Once an option is selected, the question is locked — no re-selection allowed
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === question.correctOptionId;

  // Build explanation text: use question.explanation if present, else generate fallback
  const correctOptText =
    question.options.find((o) => o.id === question.correctOptionId)?.text ??
    question.correctOptionId;
  const explanationText =
    question.explanation ??
    (isCorrect
      ? `Correct! "${correctOptText}" is the right answer.`
      : `The correct answer is: "${correctOptText}".`);

  return (
    <div
      className="rounded-2xl border border-border bg-card p-5 shadow-game space-y-4"
      data-ocid="mcq-panel"
    >
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-xs font-mono capitalize">
          {question.category}
        </Badge>
        <span className="text-xs text-muted-foreground font-mono">
          Q{index + 1} / {total}
        </span>
      </div>

      <p className="font-display font-semibold text-base text-foreground leading-snug">
        {question.question}
      </p>

      <div className="space-y-2">
        {question.options.map((opt, i) => {
          const letters = ["A", "B", "C", "D"];
          const isSelected = selectedOption === opt.id;
          const isThisCorrect = opt.id === question.correctOptionId;

          // After answering: show green for correct, red for selected-wrong
          let optClass =
            "border-border bg-muted/30 text-foreground hover:border-primary/50 hover:bg-primary/5";
          let badgeClass = "bg-muted text-muted-foreground";

          if (isAnswered) {
            if (isThisCorrect) {
              optClass =
                "border-green-500 bg-green-500/15 text-green-800 dark:text-green-300 cursor-default";
              badgeClass = "bg-green-500 text-white";
            } else if (isSelected && !isThisCorrect) {
              optClass =
                "border-red-500 bg-red-500/15 text-red-800 dark:text-red-300 cursor-default";
              badgeClass = "bg-red-500 text-white";
            } else {
              optClass =
                "border-border bg-muted/20 text-muted-foreground opacity-60 cursor-default";
            }
          } else if (isSelected) {
            optClass = "border-accent bg-accent/15 text-accent-foreground";
            badgeClass = "bg-accent text-accent-foreground";
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                if (!isAnswered) onSelect(opt.id);
              }}
              disabled={isAnswered}
              className={cn(
                "w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-game flex items-center gap-3",
                optClass,
              )}
              data-ocid={`mcq-option-${opt.id}`}
            >
              <span
                className={cn(
                  "w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-colors duration-200",
                  badgeClass,
                )}
              >
                {isAnswered && isThisCorrect ? (
                  <CheckCircle size={14} />
                ) : isAnswered && isSelected && !isThisCorrect ? (
                  <XCircle size={14} />
                ) : (
                  (letters[i] ?? i + 1)
                )}
              </span>
              {opt.text}
            </button>
          );
        })}
      </div>

      {/* Explanation — shown immediately after answering */}
      <AnimatePresence>
        {isAnswered && (
          <motion.div
            key="explanation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className={cn(
              "rounded-xl px-4 py-3 text-sm border flex items-start gap-2.5",
              isCorrect
                ? "bg-green-500/10 border-green-500/30 text-green-800 dark:text-green-300"
                : "bg-red-500/10 border-red-500/30 text-red-800 dark:text-red-300",
            )}
            data-ocid="mcq-explanation"
          >
            <span className="shrink-0 mt-0.5">
              {isCorrect ? (
                <CheckCircle
                  size={15}
                  className="text-green-600 dark:text-green-400"
                />
              ) : (
                <XCircle size={15} className="text-red-500 dark:text-red-400" />
              )}
            </span>
            <p className="leading-relaxed">{explanationText}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between pt-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onPrev}
          disabled={!canPrev}
          className="gap-1"
        >
          <ArrowLeft size={14} /> Prev
        </Button>
        <Button
          size="sm"
          onClick={onNext}
          className="gap-1"
          data-ocid="mcq-next"
        >
          {isLast ? "Go to Coding" : "Next"} <ArrowRight size={14} />
        </Button>
      </div>
    </div>
  );
});

// ─── Coding Panel ─────────────────────────────────────────────────────────────
const CodingPanel = memo(function CodingPanel({
  challenge,
  answer,
  onAnswer,
  index,
  total,
  onNext,
  onPrev,
  canPrev,
  isLast,
}: {
  challenge: CodingChallenge;
  answer: string;
  onAnswer: (a: string) => void;
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
  canPrev: boolean;
  isLast: boolean;
}) {
  const typeLabel = {
    [CodingChallengeType.inputOutput]: "I/O Problem",
    [CodingChallengeType.outputPrediction]: "Output Prediction",
    [CodingChallengeType.errorFinding]: "Error Finding",
  }[challenge.challengeType];

  const typeColor = {
    [CodingChallengeType.inputOutput]: "border-accent/40 text-accent",
    [CodingChallengeType.outputPrediction]:
      "border-secondary/40 text-secondary",
    [CodingChallengeType.errorFinding]:
      "border-destructive/40 text-destructive",
  }[challenge.challengeType];

  // Multiple-choice mode: challenge has pre-built options
  const hasOptions =
    Array.isArray(challenge.options) && challenge.options.length > 0;
  const isAnswered = hasOptions ? answer !== "" : false;
  const isCorrect = isAnswered && answer === challenge.correctOptionId;

  const correctOptText =
    challenge.options?.find((o) => o.id === challenge.correctOptionId)?.text ??
    challenge.correctOptionId ??
    "";
  const explanationText =
    challenge.explanation ??
    (isCorrect
      ? `Correct! "${correctOptText}" is the right answer.`
      : `The correct answer is: "${correctOptText}".`);

  return (
    <div
      className="rounded-2xl border border-border bg-card p-5 shadow-game space-y-4"
      data-ocid="coding-panel"
    >
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Code size={16} className="text-accent" />
          <span
            className={cn(
              "text-xs font-mono font-semibold border rounded-full px-2 py-0.5",
              typeColor,
            )}
          >
            {typeLabel}
          </span>
        </div>
        <span className="text-xs text-muted-foreground font-mono">
          C{index + 1} / {total}
        </span>
      </div>

      <div>
        <p className="font-display font-semibold text-base text-foreground leading-snug">
          {challenge.title}
        </p>
        <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
          {challenge.description}
        </p>
      </div>

      {challenge.codeSnippet && (
        <pre className="text-xs font-mono bg-muted/60 p-4 rounded-xl overflow-x-auto text-foreground border border-border leading-relaxed">
          {challenge.codeSnippet}
        </pre>
      )}

      {/* Show sample I/O only for non-multiple-choice mode */}
      {!hasOptions && (
        <div className="grid gap-2 sm:grid-cols-2">
          {challenge.sampleInput && (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
                Sample Input
              </p>
              <pre className="font-mono text-xs bg-muted p-2.5 rounded-lg text-foreground border border-border">
                {challenge.sampleInput}
              </pre>
            </div>
          )}
          {challenge.sampleOutput && (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">
                Expected Output
              </p>
              <pre className="font-mono text-xs bg-muted p-2.5 rounded-lg text-foreground border border-border">
                {challenge.sampleOutput}
              </pre>
            </div>
          )}
        </div>
      )}

      {challenge.hint && (
        <div className="flex items-start gap-2 text-xs rounded-lg bg-accent/8 border border-accent/20 px-3 py-2">
          <HelpCircle size={13} className="text-accent mt-0.5 shrink-0" />
          <span className="text-muted-foreground">{challenge.hint}</span>
        </div>
      )}

      {/* Multiple-choice options (same visual style as McqPanel) */}
      {hasOptions ? (
        <>
          <div className="space-y-2">
            {challenge.options!.map((opt, i) => {
              const letters = ["A", "B", "C", "D"];
              const isSelected = answer === opt.id;
              const isThisCorrect = opt.id === challenge.correctOptionId;

              let optClass =
                "border-border bg-muted/30 text-foreground hover:border-primary/50 hover:bg-primary/5";
              let badgeClass = "bg-muted text-muted-foreground";

              if (isAnswered) {
                if (isThisCorrect) {
                  optClass =
                    "border-green-500 bg-green-500/15 text-green-800 dark:text-green-300 cursor-default";
                  badgeClass = "bg-green-500 text-white";
                } else if (isSelected && !isThisCorrect) {
                  optClass =
                    "border-red-500 bg-red-500/15 text-red-800 dark:text-red-300 cursor-default";
                  badgeClass = "bg-red-500 text-white";
                } else {
                  optClass =
                    "border-border bg-muted/20 text-muted-foreground opacity-60 cursor-default";
                }
              } else if (isSelected) {
                optClass = "border-accent bg-accent/15 text-accent-foreground";
                badgeClass = "bg-accent text-accent-foreground";
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    if (!isAnswered) onAnswer(opt.id);
                  }}
                  disabled={isAnswered}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-game flex items-center gap-3",
                    optClass,
                  )}
                  data-ocid={`coding-option-${opt.id}`}
                >
                  <span
                    className={cn(
                      "w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-colors duration-200",
                      badgeClass,
                    )}
                  >
                    {isAnswered && isThisCorrect ? (
                      <CheckCircle size={14} />
                    ) : isAnswered && isSelected && !isThisCorrect ? (
                      <XCircle size={14} />
                    ) : (
                      (letters[i] ?? i + 1)
                    )}
                  </span>
                  {opt.text}
                </button>
              );
            })}
          </div>

          {/* Explanation shown after answering */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                key="coding-explanation"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm border flex items-start gap-2.5",
                  isCorrect
                    ? "bg-green-500/10 border-green-500/30 text-green-800 dark:text-green-300"
                    : "bg-red-500/10 border-red-500/30 text-red-800 dark:text-red-300",
                )}
                data-ocid="coding-explanation"
              >
                <span className="shrink-0 mt-0.5">
                  {isCorrect ? (
                    <CheckCircle
                      size={15}
                      className="text-green-600 dark:text-green-400"
                    />
                  ) : (
                    <XCircle
                      size={15}
                      className="text-red-500 dark:text-red-400"
                    />
                  )}
                </span>
                <p className="leading-relaxed">{explanationText}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        /* Fallback: free-text textarea for challenges without options */
        <Textarea
          value={answer}
          onChange={(e) => onAnswer(e.target.value)}
          placeholder={
            challenge.challengeType === CodingChallengeType.outputPrediction
              ? "Type the expected output..."
              : challenge.challengeType === CodingChallengeType.errorFinding
                ? "Describe the error(s) found..."
                : "Write your solution or answer..."
          }
          rows={4}
          className="font-mono text-sm bg-background border-input resize-none"
          data-ocid="coding-answer"
        />
      )}

      <div className="flex items-center justify-between pt-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onPrev}
          disabled={!canPrev}
          className="gap-1"
        >
          <ArrowLeft size={14} /> Prev
        </Button>
        <Button
          size="sm"
          onClick={onNext}
          className="gap-1"
          data-ocid="coding-next"
        >
          {isLast ? "Review & Submit" : "Next"} <ChevronRight size={14} />
        </Button>
      </div>
    </div>
  );
});

// ─── Review Panel ─────────────────────────────────────────────────────────────
function ReviewPanel({
  mcqs,
  coding,
  mcqAnswers,
  codingAnswers,
  onSubmit,
  isSubmitting,
  error,
}: {
  mcqs: McqQuestion[];
  coding: CodingChallenge[];
  mcqAnswers: Map<string, string>;
  codingAnswers: Map<string, string>;
  onSubmit: () => void;
  isSubmitting: boolean;
  error: string | null;
}) {
  const answeredMcq = mcqAnswers.size;
  const answeredCoding = codingAnswers.size;
  const allDone =
    answeredMcq === mcqs.length && answeredCoding === coding.length;

  return (
    <div
      className="rounded-2xl border border-border bg-card p-5 shadow-game space-y-4"
      data-ocid="review-panel"
    >
      <h3 className="font-display font-bold text-lg text-foreground">
        Review & Submit
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <div
          className={cn(
            "rounded-xl p-3 text-center border",
            answeredMcq === mcqs.length
              ? "bg-accent/10 border-accent/30"
              : "bg-muted/40 border-border",
          )}
        >
          <p className="font-mono font-bold text-xl text-foreground">
            {answeredMcq}/{mcqs.length}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">MCQs answered</p>
        </div>
        <div
          className={cn(
            "rounded-xl p-3 text-center border",
            answeredCoding === coding.length
              ? "bg-accent/10 border-accent/30"
              : "bg-muted/40 border-border",
          )}
        >
          <p className="font-mono font-bold text-xl text-foreground">
            {answeredCoding}/{coding.length}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Coding answered
          </p>
        </div>
      </div>
      {!allDone && (
        <p className="text-xs text-primary flex items-center gap-1.5">
          <HelpCircle size={13} /> You have unanswered questions — you can still
          submit.
        </p>
      )}
      {error && (
        <p className="text-xs text-destructive flex items-center gap-1.5">
          <AlertCircle size={13} /> {error}
        </p>
      )}
      <Button
        className="w-full font-display font-semibold gap-2 h-12"
        onClick={onSubmit}
        disabled={isSubmitting}
        data-ocid="submit-answers"
      >
        <Send size={16} />
        {isSubmitting ? "Submitting..." : "Submit Answers"}
      </Button>
    </div>
  );
}

// ─── Results Phase ────────────────────────────────────────────────────────────
function ResultsPhase({
  attempt,
  levelId,
  levelTitle,
  mcqs,
  onHome,
  onRetry,
  onNextLevel,
}: {
  attempt: LevelAttempt;
  levelId: string;
  levelTitle: string;
  mcqs: McqQuestion[];
  onHome: () => void;
  onRetry: () => void;
  onNextLevel: () => void;
}) {
  const passed = attempt.passed;
  const total = Number(attempt.totalScore);
  const mcqScore = Number(attempt.mcqScore);
  const codingScore = Number(attempt.codingScore);
  const timeBonus = Number(attempt.timeBonus);
  const timeTaken = Number(attempt.timeTakenSeconds);

  // Build answer key map
  const mcqAnswerMap = new Map(
    attempt.mcqAnswers.map((a) => [
      a.questionId.toString(),
      a.selectedOptionId,
    ]),
  );

  const scoreRows = [
    { label: "MCQ Score", value: mcqScore, color: "text-primary" },
    { label: "Coding Score", value: codingScore, color: "text-accent" },
    { label: "Time Bonus", value: timeBonus, color: "text-secondary" },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-5">
      {/* Hero result card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.4,
          type: "spring",
          stiffness: 280,
          damping: 22,
        }}
        className={cn(
          "rounded-2xl border p-6 text-center space-y-4 shadow-game-lg",
          passed
            ? "border-accent/40 bg-gradient-to-b from-accent/10 to-card"
            : "border-destructive/30 bg-gradient-to-b from-destructive/8 to-card",
        )}
        data-ocid="result-screen"
      >
        {/* Trophy / fail icon */}
        <motion.div
          initial={{ scale: 0.4, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            delay: 0.1,
            type: "spring",
            stiffness: 400,
            damping: 18,
          }}
          className={cn(
            "w-20 h-20 mx-auto rounded-2xl flex items-center justify-center",
            passed ? "bg-accent/20 glow-accent" : "bg-destructive/15",
          )}
        >
          {passed ? (
            <Trophy size={36} className="text-accent" />
          ) : (
            <XCircle size={36} className="text-destructive" />
          )}
        </motion.div>

        <div>
          <p className="font-display font-bold text-3xl text-foreground">
            {passed ? "Level Complete!" : "Keep Practicing!"}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Level {levelId} — {levelTitle}
          </p>
        </div>

        {/* Score breakdown */}
        <div className="grid grid-cols-3 gap-3">
          {scoreRows.map(({ label, value, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="bg-muted/40 border border-border rounded-xl p-3"
            >
              <p className={cn("font-mono font-bold text-xl", color)}>
                {value}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </motion.div>
          ))}
        </div>

        {/* Total score */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className={cn(
            "rounded-xl p-4 border",
            passed
              ? "bg-primary/10 border-primary/25"
              : "bg-muted/40 border-border",
          )}
        >
          <p className="text-xs text-muted-foreground mb-0.5">Total Score</p>
          <p className="font-display font-bold text-4xl text-primary">
            {total.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Time taken: {formatTime(timeTaken)}
          </p>
        </motion.div>

        {/* Status badge */}
        <div
          className={cn(
            "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold",
            passed
              ? "bg-accent/20 text-accent border border-accent/30"
              : "bg-destructive/15 text-destructive border border-destructive/25",
          )}
        >
          {passed ? (
            <>
              <CheckCircle size={15} /> Level Passed
            </>
          ) : (
            <>
              <XCircle size={15} /> Did Not Pass
            </>
          )}
        </div>
      </motion.div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid gap-3"
      >
        {passed ? (
          <Button
            className="w-full h-12 font-display font-semibold gap-2 shadow-game glow-primary"
            onClick={onNextLevel}
            data-ocid="result-next-level"
          >
            Next Level <ChevronRight size={18} />
          </Button>
        ) : (
          <Button
            className="w-full h-12 font-display font-semibold gap-2"
            onClick={onRetry}
            data-ocid="result-retry"
          >
            <RefreshCw size={16} /> Try Again
          </Button>
        )}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={onHome}
            className="gap-1"
            data-ocid="result-home"
          >
            <ArrowLeft size={14} /> Home
          </Button>
          <Button variant="outline" asChild data-ocid="result-leaderboard">
            <a href="/leaderboard">
              <Trophy size={14} className="mr-1" /> Leaderboard
            </a>
          </Button>
        </div>
      </motion.div>

      {/* Answer Key */}
      {mcqs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="rounded-2xl border border-border bg-card p-5 shadow-game space-y-3"
          data-ocid="answer-key"
        >
          <h3 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
            <BookOpen size={16} className="text-accent" />
            MCQ Answer Key
          </h3>
          <div className="space-y-2">
            {mcqs.map((q, i) => {
              const selected = mcqAnswerMap.get(q.id.toString());
              const correct = q.correctOptionId;
              const isCorrect = selected === correct;
              const correctOpt = q.options.find((o) => o.id === correct);
              const selectedOpt = q.options.find((o) => o.id === selected);

              return (
                <div
                  key={q.id.toString()}
                  className={cn(
                    "rounded-xl border p-3 text-sm space-y-1",
                    isCorrect
                      ? "border-accent/30 bg-accent/8"
                      : "border-destructive/25 bg-destructive/5",
                  )}
                >
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 mt-0.5">
                      {isCorrect ? (
                        <CheckCircle size={14} className="text-accent" />
                      ) : (
                        <XCircle size={14} className="text-destructive" />
                      )}
                    </span>
                    <p className="text-foreground font-medium leading-snug">
                      Q{i + 1}: {q.question}
                    </p>
                  </div>
                  {!isCorrect && (
                    <div className="pl-5 space-y-0.5 text-xs">
                      {selected && (
                        <p className="text-destructive">
                          Your answer: {selectedOpt?.text ?? selected}
                        </p>
                      )}
                      <p className="text-accent">
                        Correct: {correctOpt?.text ?? correct}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
