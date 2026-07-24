import type {
  CodingAnswer,
  CodingChallenge as CodingChallengeBase,
  LevelAttempt,
  LevelInfo,
  McqAnswer,
  McqOption,
  McqQuestion as McqQuestionBase,
  UserProfile,
  UserProgressPublic,
  UserStats,
} from "../backend";
import { CodingChallengeType } from "../backend";

/** Extended MCQ question with optional explanation for immediate answer feedback */
export interface McqQuestion extends McqQuestionBase {
  explanation?: string;
}

/** Option for coding challenge multiple-choice mode */
export interface CodingOption {
  id: string;
  text: string;
}

/** Extended CodingChallenge with multiple-choice options and explanation for immediate feedback */
export interface CodingChallenge extends CodingChallengeBase {
  options?: CodingOption[];
  correctOptionId?: string;
  explanation?: string;
}

export type {
  LevelInfo,
  McqOption,
  McqAnswer,
  CodingAnswer,
  LevelAttempt,
  UserStats,
  UserProfile,
  UserProgressPublic,
};

export { CodingChallengeType };

export type LevelState = "locked" | "unlocked" | "completed" | "in_progress";

export interface LevelCardData {
  levelInfo: LevelInfo;
  state: LevelState;
  bestScore?: bigint;
  completionPercentage?: number;
}

export interface GameSession {
  levelId: bigint;
  mcqQuestions: McqQuestion[];
  codingChallenges: CodingChallenge[];
  mcqAnswers: Map<string, string>;
  codingAnswers: Map<string, string>;
  currentQuestionIndex: number;
  phase: "mcq" | "coding" | "complete";
  startTime: number;
}

export interface BadgeData {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface LeaderboardEntry extends UserStats {
  rank: number;
}
