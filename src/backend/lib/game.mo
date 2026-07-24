import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/game";
import Common "../types/common";
import Seed1 "seed1";
import Seed2 "seed2";
import Seed3 "seed3";
import Seed4 "seed4";

module {
  // ─── Questions ─────────────────────────────────────────────────────────

  public func getMcqsForLevel(
    mcqs : Map.Map<Common.LevelId, List.List<Types.McqQuestion>>,
    levelId : Common.LevelId,
  ) : [Types.McqQuestion] {
    switch (mcqs.get(levelId)) {
      case (?list) list.toArray();
      case null [];
    };
  };

  public func getCodingChallengesForLevel(
    challenges : Map.Map<Common.LevelId, List.List<Types.CodingChallenge>>,
    levelId : Common.LevelId,
  ) : [Types.CodingChallenge] {
    switch (challenges.get(levelId)) {
      case (?list) list.toArray();
      case null [];
    };
  };

  // ─── Progress ──────────────────────────────────────────────────────────

  public func getOrCreateProgress(
    progressMap : Map.Map<Common.UserId, Types.UserProgress>,
    userId : Common.UserId,
  ) : Types.UserProgress {
    switch (progressMap.get(userId)) {
      case (?p) p;
      case null {
        let newProgress : Types.UserProgress = {
          userId = userId;
          var highestUnlockedLevel = 1;
          var totalScore = 0;
          var completedLevelsCount = 0;
        };
        progressMap.add(userId, newProgress);
        newProgress;
      };
    };
  };

  public func isLevelUnlocked(
    progressMap : Map.Map<Common.UserId, Types.UserProgress>,
    userId : Common.UserId,
    levelId : Common.LevelId,
  ) : Bool {
    // Level 1 is always unlocked
    if (levelId == 1) return true;
    switch (progressMap.get(userId)) {
      case (?p) levelId <= p.highestUnlockedLevel;
      case null levelId == 1;
    };
  };

  // ─── Scoring ───────────────────────────────────────────────────────────

  // Evaluate MCQ answers: 10 pts each correct
  public func scoreMcqAnswers(
    mcqs : Map.Map<Common.LevelId, List.List<Types.McqQuestion>>,
    levelId : Common.LevelId,
    answers : [Types.McqAnswer],
  ) : (Nat, Nat) {
    let questionList = switch (mcqs.get(levelId)) {
      case (?list) list;
      case null return (0, 0);
    };
    var score = 0;
    var correct = 0;
    for (answer in answers.values()) {
      switch (questionList.find(func(q : Types.McqQuestion) : Bool { q.id == answer.questionId })) {
        case (?q) {
          if (q.correctOptionId == answer.selectedOptionId) {
            score += q.points;
            correct += 1;
          };
        };
        case null {};
      };
    };
    (score, correct);
  };

  // Evaluate coding answers: 10 pts each correct (matched against sampleOutput)
  public func scoreCodingAnswers(
    challenges : Map.Map<Common.LevelId, List.List<Types.CodingChallenge>>,
    levelId : Common.LevelId,
    answers : [Types.CodingAnswer],
  ) : (Nat, Nat) {
    let challengeList = switch (challenges.get(levelId)) {
      case (?list) list;
      case null return (0, 0);
    };
    var score = 0;
    var correct = 0;
    for (answer in answers.values()) {
      switch (challengeList.find(func(c : Types.CodingChallenge) : Bool { c.id == answer.challengeId })) {
        case (?c) {
          switch (c.sampleOutput) {
            case (?expected) {
              if (expected.toLower().trim(#text " ") == answer.answer.toLower().trim(#text " ")) {
                score += c.points;
                correct += 1;
              };
            };
            case null {};
          };
        };
        case null {};
      };
    };
    (score, correct);
  };

  // Time bonus: +10 pts per full minute remaining (max 4 bonuses = 40 pts for <1 min)
  // timeLimitSeconds = 300 (5 min), bonus = +10 per full minute left
  public func calcTimeBonus(timeTakenSeconds : Nat, timeLimitSeconds : Nat) : Nat {
    if (timeTakenSeconds >= timeLimitSeconds) return 0;
    let secondsRemaining = timeLimitSeconds - timeTakenSeconds;
    let minutesRemaining = secondsRemaining / 60;
    minutesRemaining * 10;
  };

  // ─── Level completion ──────────────────────────────────────────────────

  // Record a completed level attempt and update user progress/score
  public func recordAttempt(
    progressMap : Map.Map<Common.UserId, Types.UserProgress>,
    attemptsMap : Map.Map<Common.UserId, List.List<Types.LevelAttempt>>,
    attempt : Types.LevelAttempt,
  ) : () {
    // Store attempt
    let userAttempts = switch (attemptsMap.get(attempt.userId)) {
      case (?list) list;
      case null {
        let newList = List.empty<Types.LevelAttempt>();
        attemptsMap.add(attempt.userId, newList);
        newList;
      };
    };
    userAttempts.add(attempt);

    // Update progress if passed
    if (attempt.passed) {
      let progress = getOrCreateProgress(progressMap, attempt.userId);
      // Add score always (best attempt logic is in getBestAttemptPerLevel)
      progress.totalScore += attempt.totalScore;
      progress.completedLevelsCount += 1;
      // Unlock next level
      if (attempt.levelId >= progress.highestUnlockedLevel) {
        progress.highestUnlockedLevel := attempt.levelId + 1;
      };
    };
  };

  // Get all attempts for a user across all levels
  public func getUserAttempts(
    attemptsMap : Map.Map<Common.UserId, List.List<Types.LevelAttempt>>,
    userId : Common.UserId,
  ) : [Types.LevelAttempt] {
    switch (attemptsMap.get(userId)) {
      case (?list) list.toArray();
      case null [];
    };
  };

  // Get best attempt per level for a user (highest totalScore per levelId)
  public func getBestAttemptPerLevel(
    attemptsMap : Map.Map<Common.UserId, List.List<Types.LevelAttempt>>,
    userId : Common.UserId,
  ) : [Types.LevelAttempt] {
    let allAttempts = switch (attemptsMap.get(userId)) {
      case (?list) list;
      case null return [];
    };

    let bestMap = Map.empty<Common.LevelId, Types.LevelAttempt>();
    for (attempt in allAttempts.values()) {
      switch (bestMap.get(attempt.levelId)) {
        case (?existing) {
          if (attempt.totalScore > existing.totalScore) {
            bestMap.add(attempt.levelId, attempt);
          };
        };
        case null bestMap.add(attempt.levelId, attempt);
      };
    };

    bestMap.values().toArray();
  };

  // ─── Seed data ─────────────────────────────────────────────────────────

  public func seedQuestions(
    mcqs : Map.Map<Common.LevelId, List.List<Types.McqQuestion>>,
    challenges : Map.Map<Common.LevelId, List.List<Types.CodingChallenge>>,
  ) : () {
    // Only seed if not already seeded
    if (mcqs.containsKey(1)) return;

    // Build flat maps and populate via seed modules
    let mcqFlat = Map.empty<Nat, Types.McqQuestion>();
    let codingFlat = Map.empty<Nat, Types.CodingChallenge>();

    Seed1.seedQ1to25(mcqFlat, codingFlat);
    Seed2.seedQ26to50(mcqFlat, codingFlat);
    Seed3.seedQ51to75(mcqFlat, codingFlat);
    Seed4.seedQ76to100(mcqFlat, codingFlat);

    // Organise MCQs by levelId
    for ((_, q) in mcqFlat.entries()) {
      switch (mcqs.get(q.levelId)) {
        case (?list) list.add(q);
        case null {
          let newList = List.empty<Types.McqQuestion>();
          newList.add(q);
          mcqs.add(q.levelId, newList);
        };
      };
    };

    // Organise coding challenges by levelId
    for ((_, c) in codingFlat.entries()) {
      switch (challenges.get(c.levelId)) {
        case (?list) list.add(c);
        case null {
          let newList = List.empty<Types.CodingChallenge>();
          newList.add(c);
          challenges.add(c.levelId, newList);
        };
      };
    };
  };
};
