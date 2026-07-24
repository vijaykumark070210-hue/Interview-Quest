import { useCallback, useEffect, useRef, useState } from "react";
import type {
  CodingAnswer,
  CodingChallenge,
  McqAnswer,
  McqQuestion,
} from "../types/game";

export type GamePhase = "mcq" | "coding" | "review" | "complete";

interface GameState {
  phase: GamePhase;
  currentIndex: number;
  mcqAnswers: Map<string, string>;
  codingAnswers: Map<string, string>;
  timeRemaining: number;
  isTimerActive: boolean;
  timeTaken: number;
}

interface UseGameOptions {
  mcqQuestions: McqQuestion[];
  codingChallenges: CodingChallenge[];
  timeLimitSeconds: number;
  onTimeUp: () => void;
}

export function useGame({
  mcqQuestions,
  codingChallenges,
  timeLimitSeconds,
  onTimeUp,
}: UseGameOptions) {
  const [state, setState] = useState<GameState>({
    phase: "mcq",
    currentIndex: 0,
    mcqAnswers: new Map(),
    codingAnswers: new Map(),
    timeRemaining: timeLimitSeconds,
    isTimerActive: true,
    timeTaken: 0,
  });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const onTimeUpRef = useRef(onTimeUp);
  onTimeUpRef.current = onTimeUp;

  useEffect(() => {
    if (!state.isTimerActive) return;
    timerRef.current = setInterval(() => {
      setState((prev) => {
        const next = prev.timeRemaining - 1;
        if (next <= 0) {
          if (timerRef.current) clearInterval(timerRef.current);
          onTimeUpRef.current();
          return {
            ...prev,
            timeRemaining: 0,
            isTimerActive: false,
            timeTaken: timeLimitSeconds,
          };
        }
        return { ...prev, timeRemaining: next };
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.isTimerActive, timeLimitSeconds]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setState((prev) => {
      if (!prev.isTimerActive) return prev;
      return {
        ...prev,
        isTimerActive: false,
        timeTaken: Math.round((Date.now() - startTimeRef.current) / 1000),
      };
    });
  }, []);

  const answerMcq = useCallback((questionId: string, optionId: string) => {
    setState((prev) => {
      const next = new Map(prev.mcqAnswers);
      next.set(questionId, optionId);
      return { ...prev, mcqAnswers: next };
    });
  }, []);

  const answerCoding = useCallback((challengeId: string, answer: string) => {
    setState((prev) => {
      const next = new Map(prev.codingAnswers);
      next.set(challengeId, answer);
      return { ...prev, codingAnswers: next };
    });
  }, []);

  const nextQuestion = useCallback(() => {
    setState((prev) => {
      if (prev.phase === "mcq") {
        const nextIdx = prev.currentIndex + 1;
        if (nextIdx >= mcqQuestions.length) {
          return { ...prev, phase: "coding", currentIndex: 0 };
        }
        return { ...prev, currentIndex: nextIdx };
      }
      if (prev.phase === "coding") {
        const nextIdx = prev.currentIndex + 1;
        if (nextIdx >= codingChallenges.length) {
          return { ...prev, phase: "review", currentIndex: 0 };
        }
        return { ...prev, currentIndex: nextIdx };
      }
      return prev;
    });
  }, [mcqQuestions.length, codingChallenges.length]);

  const prevQuestion = useCallback(() => {
    setState((prev) => {
      if (prev.currentIndex > 0) {
        return { ...prev, currentIndex: prev.currentIndex - 1 };
      }
      if (prev.phase === "coding" && prev.currentIndex === 0) {
        return { ...prev, phase: "mcq", currentIndex: mcqQuestions.length - 1 };
      }
      return prev;
    });
  }, [mcqQuestions.length]);

  const submitGame = useCallback(() => {
    stopTimer();
    setState((prev) => ({ ...prev, phase: "complete" }));
  }, [stopTimer]);

  const getMcqAnswersArray = useCallback((): McqAnswer[] => {
    return Array.from(state.mcqAnswers.entries()).map(
      ([questionId, selectedOptionId]) => ({
        questionId: BigInt(questionId),
        selectedOptionId,
      }),
    );
  }, [state.mcqAnswers]);

  const getCodingAnswersArray = useCallback((): CodingAnswer[] => {
    return Array.from(state.codingAnswers.entries()).map(
      ([challengeId, answer]) => ({
        challengeId: BigInt(challengeId),
        answer,
      }),
    );
  }, [state.codingAnswers]);

  const totalQuestions = mcqQuestions.length + codingChallenges.length;
  const answeredCount = state.mcqAnswers.size + state.codingAnswers.size;

  return {
    ...state,
    answerMcq,
    answerCoding,
    nextQuestion,
    prevQuestion,
    submitGame,
    stopTimer,
    getMcqAnswersArray,
    getCodingAnswersArray,
    totalQuestions,
    answeredCount,
  };
}
