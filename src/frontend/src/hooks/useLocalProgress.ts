import {
  type LevelCompletionRecord,
  getCurrentAccount,
  getTotalScore,
  recordLevelCompletion,
  resetCurrentAccountLevel,
  subscribeAccountStore,
} from "@/lib/accountStore";
import { useCallback, useEffect, useMemo, useState } from "react";

export interface UseLocalProgressReturn {
  highestUnlockedLevel: number;
  completedLevels: Record<number, LevelCompletionRecord>;
  isLevelUnlocked: (levelId: number) => boolean;
  markLevelCompleted: (
    levelId: number,
    score: number,
    timeTaken: number,
  ) => void;
  resetLevel: (levelId: number) => void;
  totalScore: number;
  completedCount: number;
}

function readProgress() {
  const account = getCurrentAccount();
  return {
    highestUnlockedLevel: account?.progress.highestUnlockedLevel ?? 1,
    completedLevels: account?.progress.completedLevels ?? {},
    totalScore: account ? getTotalScore(account) : 0,
  };
}

export function useLocalProgress(): UseLocalProgressReturn {
  const [progress, setProgress] = useState(readProgress);

  useEffect(() => subscribeAccountStore(() => setProgress(readProgress())), []);

  const isLevelUnlocked = useCallback(
    (levelId: number): boolean =>
      levelId === 1 || levelId <= progress.highestUnlockedLevel,
    [progress.highestUnlockedLevel],
  );

  const markLevelCompleted = useCallback(
    (levelId: number, score: number, timeTaken: number) => {
      recordLevelCompletion(levelId, score, timeTaken);
    },
    [],
  );

  const resetLevel = useCallback((levelId: number) => {
    resetCurrentAccountLevel(levelId);
  }, []);

  const completedCount = useMemo(
    () =>
      Object.values(progress.completedLevels).filter((completion) =>
        Boolean(completion.passed),
      ).length,
    [progress.completedLevels],
  );

  return {
    highestUnlockedLevel: progress.highestUnlockedLevel,
    completedLevels: progress.completedLevels,
    isLevelUnlocked,
    markLevelCompleted,
    resetLevel,
    totalScore: progress.totalScore,
    completedCount,
  };
}
