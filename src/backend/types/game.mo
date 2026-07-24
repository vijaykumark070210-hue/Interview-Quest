import Common "common";

module {
  // ─── Question types ───────────────────────────────────────────────────────

  public type McqOption = {
    id : Text;      // "A" | "B" | "C" | "D"
    text : Text;
  };

  public type McqQuestion = {
    id : Common.QuestionId;
    levelId : Common.LevelId;
    category : Text;   // "aptitude" | "hr" | "technical"
    question : Text;
    options : [McqOption];
    correctOptionId : Text;
    points : Nat;      // default 10
  };

  public type CodingChallengeType = {
    #inputOutput;     // traditional I/O problem
    #errorFinding;    // find the bug
    #outputPrediction; // what does this code output?
  };

  public type CodingChallenge = {
    id : Common.QuestionId;
    levelId : Common.LevelId;
    challengeType : CodingChallengeType;
    title : Text;
    description : Text;
    codeSnippet : ?Text;       // for errorFinding / outputPrediction
    sampleInput : ?Text;
    sampleOutput : ?Text;
    hint : ?Text;
    points : Nat;              // default 10
  };

  // ─── Level metadata ───────────────────────────────────────────────────────

  public type LevelInfo = {
    levelId : Common.LevelId;
    title : Text;
    mcqCount : Nat;         // always 5
    codingCount : Nat;      // always 5
    timeLimitSeconds : Nat; // always 300 (5 min)
    isUnlocked : Bool;      // computed per user at call time
  };

  // ─── Attempt types ────────────────────────────────────────────────────────

  public type McqAnswer = {
    questionId : Common.QuestionId;
    selectedOptionId : Text;
  };

  public type CodingAnswer = {
    challengeId : Common.QuestionId;
    answer : Text; // text answer / selected output
  };

  public type LevelAttempt = {
    levelId : Common.LevelId;
    userId : Common.UserId;
    mcqAnswers : [McqAnswer];
    codingAnswers : [CodingAnswer];
    timeTakenSeconds : Nat;
    mcqScore : Nat;
    codingScore : Nat;
    timeBonus : Nat;
    totalScore : Nat;
    completedAt : Common.Timestamp;
    passed : Bool;
  };

  // ─── Progress ─────────────────────────────────────────────────────────────

  public type UserProgress = {
    userId : Common.UserId;
    var highestUnlockedLevel : Common.LevelId; // starts at 1
    var totalScore : Nat;
    var completedLevelsCount : Nat;
  };

  // Shared-safe snapshot for public API responses (no var fields)
  public type UserProgressPublic = {
    userId : Common.UserId;
    highestUnlockedLevel : Common.LevelId;
    totalScore : Nat;
    completedLevelsCount : Nat;
  };
};
