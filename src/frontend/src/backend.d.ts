import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserStats {
    principal: UserId;
    username: string;
    highestLevel: LevelId;
    totalScore: bigint;
    completedLevels: bigint;
}
export interface UserProfile {
    username: string;
    name: string;
}
export type Timestamp = bigint;
export interface CodingChallenge {
    id: QuestionId;
    title: string;
    levelId: LevelId;
    hint?: string;
    sampleOutput?: string;
    description: string;
    codeSnippet?: string;
    challengeType: CodingChallengeType;
    sampleInput?: string;
    points: bigint;
}
export interface McqAnswer {
    questionId: QuestionId;
    selectedOptionId: string;
}
export type QuestionId = bigint;
export interface UserProgressPublic {
    highestUnlockedLevel: LevelId;
    userId: UserId;
    completedLevelsCount: bigint;
    totalScore: bigint;
}
export interface LevelInfo {
    title: string;
    levelId: LevelId;
    mcqCount: bigint;
    timeLimitSeconds: bigint;
    isUnlocked: boolean;
    codingCount: bigint;
}
export type LevelId = bigint;
export interface CodingAnswer {
    answer: string;
    challengeId: QuestionId;
}
export type UserId = Principal;
export interface LevelAttempt {
    completedAt: Timestamp;
    levelId: LevelId;
    codingScore: bigint;
    userId: UserId;
    codingAnswers: Array<CodingAnswer>;
    timeBonus: bigint;
    totalScore: bigint;
    timeTakenSeconds: bigint;
    mcqScore: bigint;
    mcqAnswers: Array<McqAnswer>;
    passed: boolean;
}
export interface McqOption {
    id: string;
    text: string;
}
export interface McqQuestion {
    id: QuestionId;
    correctOptionId: string;
    levelId: LevelId;
    question: string;
    category: string;
    options: Array<McqOption>;
    points: bigint;
}
export enum CodingChallengeType {
    inputOutput = "inputOutput",
    outputPrediction = "outputPrediction",
    errorFinding = "errorFinding"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllLevels(): Promise<Array<LevelInfo>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getLeaderboard(): Promise<Array<UserStats>>;
    getLevelCodingChallenges(levelId: LevelId): Promise<Array<CodingChallenge>>;
    getLevelInfo(levelId: LevelId): Promise<LevelInfo>;
    getLevelMcqs(levelId: LevelId): Promise<Array<McqQuestion>>;
    getMyAttempts(): Promise<Array<LevelAttempt>>;
    getMyBestAttempts(): Promise<Array<LevelAttempt>>;
    getMyProgress(): Promise<UserProgressPublic | null>;
    getMyStats(): Promise<UserStats | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitLevelAnswers(levelId: LevelId, mcqAnswers: Array<McqAnswer>, codingAnswers: Array<CodingAnswer>, timeTakenSeconds: bigint): Promise<LevelAttempt>;
}
