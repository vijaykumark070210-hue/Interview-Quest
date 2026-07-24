import Common "common";

module {
  public type UserProfile = {
    username : Text;
    name : Text; // display name
  };

  // Shared-safe snapshot for leaderboard / profile reads
  public type UserStats = {
    principal : Common.UserId;
    username : Text;
    totalScore : Nat;
    highestLevel : Common.LevelId;
    completedLevels : Nat;
  };
};
