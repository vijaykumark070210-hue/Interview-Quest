import Map "mo:core/Map";
import List "mo:core/List";
import Order "mo:core/Order";
import Types "../types/user";
import Common "../types/common";

module {
  // Return the user profile for a given principal
  public func getProfile(
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    userId : Common.UserId,
  ) : ?Types.UserProfile {
    profiles.get(userId);
  };

  // Upsert a user profile
  public func saveProfile(
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    userId : Common.UserId,
    profile : Types.UserProfile,
  ) : () {
    profiles.add(userId, profile);
  };

  // Check if a username is already taken by another principal
  public func isUsernameTaken(
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    username : Text,
    excludePrincipal : ?Common.UserId,
  ) : Bool {
    let lowerUsername = username.toLower();
    for ((principalId, profile) in profiles.entries()) {
      if (profile.username.toLower() == lowerUsername) {
        switch (excludePrincipal) {
          case (?excluded) {
            if (not excluded.equal(principalId)) return true;
          };
          case null { return true };
        };
      };
    };
    false;
  };

  // Collect leaderboard: top N users sorted by totalScore desc
  public func getLeaderboard(
    profiles : Map.Map<Common.UserId, Types.UserProfile>,
    statsMap : Map.Map<Common.UserId, Types.UserStats>,
    limit : Nat,
  ) : [Types.UserStats] {
    // Build stats for every user that has a profile
    let allStats = List.empty<Types.UserStats>();
    for ((principalId, profile) in profiles.entries()) {
      let stats = switch (statsMap.get(principalId)) {
        case (?s) s;
        case null {
          {
            principal = principalId;
            username = profile.username;
            totalScore = 0;
            highestLevel = 1;
            completedLevels = 0;
          };
        };
      };
      allStats.add(stats);
    };

    // Sort descending by totalScore
    let sorted = allStats.sort(func(a : Types.UserStats, b : Types.UserStats) : Order.Order {
      if (a.totalScore > b.totalScore) #less
      else if (a.totalScore < b.totalScore) #greater
      else #equal
    });

    // Take top N
    let result = sorted.toArray();
    if (result.size() <= limit) result
    else result.sliceToArray(0, limit.toInt());
  };
};
