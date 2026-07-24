import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/game";
import UserTypes "../types/user";
import Common "../types/common";
import GameLib "../lib/game";

mixin (
  progressMap : Map.Map<Common.UserId, Types.UserProgress>,
  attemptsMap : Map.Map<Common.UserId, List.List<Types.LevelAttempt>>,
  mcqs : Map.Map<Common.LevelId, List.List<Types.McqQuestion>>,
  challenges : Map.Map<Common.LevelId, List.List<Types.CodingChallenge>>,
  statsMap : Map.Map<Common.UserId, UserTypes.UserStats>,
) {
  // ── Level info ─────────────────────────────────────────────────────────

  public query ({ caller }) func getLevelInfo(levelId : Common.LevelId) : async Types.LevelInfo {
    if (levelId < 1 or levelId > 100) Runtime.trap("Invalid level id");
    let unlocked = GameLib.isLevelUnlocked(progressMap, caller, levelId);
    {
      levelId = levelId;
      title = "Level " # levelId.toText();
      mcqCount = 5;
      codingCount = 5;
      timeLimitSeconds = 300;
      isUnlocked = unlocked;
    };
  };

  public query ({ caller }) func getAllLevels() : async [Types.LevelInfo] {
    var levels : [Types.LevelInfo] = [];
    for (i in Nat.range(1, 101)) {
      let unlocked = GameLib.isLevelUnlocked(progressMap, caller, i);
      let info : Types.LevelInfo = {
        levelId = i;
        title = "Level " # i.toText();
        mcqCount = 5;
        codingCount = 5;
        timeLimitSeconds = 300;
        isUnlocked = unlocked;
      };
      levels := levels.concat([info]);
    };
    levels;
  };

  // ── Questions ──────────────────────────────────────────────────────────

  public query func getLevelMcqs(levelId : Common.LevelId) : async [Types.McqQuestion] {
    // No unlock gate — questions are always accessible.
    // Level unlock/lock is enforced on the frontend via localStorage progress.
    GameLib.getMcqsForLevel(mcqs, levelId);
  };

  public query func getLevelCodingChallenges(levelId : Common.LevelId) : async [Types.CodingChallenge] {
    // No unlock gate — challenges are always accessible.
    // Level unlock/lock is enforced on the frontend via localStorage progress.
    GameLib.getCodingChallengesForLevel(challenges, levelId);
  };

  // ── Progress ───────────────────────────────────────────────────────────

  public query ({ caller }) func getMyProgress() : async ?Types.UserProgressPublic {
    switch (progressMap.get(caller)) {
      case (?p) ?{
        userId = p.userId;
        highestUnlockedLevel = p.highestUnlockedLevel;
        totalScore = p.totalScore;
        completedLevelsCount = p.completedLevelsCount;
      };
      case null null;
    };
  };

  // ── Level completion ───────────────────────────────────────────────────

  public shared ({ caller }) func submitLevelAnswers(
    levelId : Common.LevelId,
    mcqAnswers : [Types.McqAnswer],
    codingAnswers : [Types.CodingAnswer],
    timeTakenSeconds : Nat,
  ) : async Types.LevelAttempt {
    // No unlock gate — level progression is tracked in localStorage on the frontend.

    let (mcqScore, _mcqCorrect) = GameLib.scoreMcqAnswers(mcqs, levelId, mcqAnswers);
    let (codingScore, _codingCorrect) = GameLib.scoreCodingAnswers(challenges, levelId, codingAnswers);
    let timeBonus = GameLib.calcTimeBonus(timeTakenSeconds, 300);
    let totalScore = mcqScore + codingScore + timeBonus;
    let passed = totalScore >= 40;

    let attempt : Types.LevelAttempt = {
      levelId = levelId;
      userId = caller;
      mcqAnswers = mcqAnswers;
      codingAnswers = codingAnswers;
      timeTakenSeconds = timeTakenSeconds;
      mcqScore = mcqScore;
      codingScore = codingScore;
      timeBonus = timeBonus;
      totalScore = totalScore;
      completedAt = Time.now();
      passed = passed;
    };

    GameLib.recordAttempt(progressMap, attemptsMap, attempt);

    // Sync UserStats for leaderboard
    let progress = GameLib.getOrCreateProgress(progressMap, caller);
    // Rebuild stats from progress
    let currentStats = switch (statsMap.get(caller)) {
      case (?s) s;
      case null {
        { principal = caller; username = ""; totalScore = 0; highestLevel = 1; completedLevels = 0 };
      };
    };
    let updatedStats : UserTypes.UserStats = {
      currentStats with
      totalScore = progress.totalScore;
      highestLevel = progress.highestUnlockedLevel;
      completedLevels = progress.completedLevelsCount;
    };
    statsMap.add(caller, updatedStats);

    attempt;
  };

  public query ({ caller }) func getMyAttempts() : async [Types.LevelAttempt] {
    GameLib.getUserAttempts(attemptsMap, caller);
  };

  public query ({ caller }) func getMyBestAttempts() : async [Types.LevelAttempt] {
    GameLib.getBestAttemptPerLevel(attemptsMap, caller);
  };
};
