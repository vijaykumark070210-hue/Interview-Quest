import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/user";
import Common "../types/common";
import UserLib "../lib/user";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<Common.UserId, Types.UserProfile>,
  statsMap : Map.Map<Common.UserId, Types.UserStats>,
) {
  // ── Required by authorization extension ────────────────────────────────

  public query ({ caller }) func getCallerUserProfile() : async ?Types.UserProfile {
    profiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : Types.UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    // Enforce username uniqueness
    if (UserLib.isUsernameTaken(profiles, profile.username, ?caller)) {
      Runtime.trap("Username already taken");
    };
    UserLib.saveProfile(profiles, caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?Types.UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    UserLib.getProfile(profiles, user);
  };

  // ── Leaderboard ────────────────────────────────────────────────────────

  /// Returns the top 20 users by total score
  public query func getLeaderboard() : async [Types.UserStats] {
    UserLib.getLeaderboard(profiles, statsMap, 20);
  };

  /// Returns the caller's own UserStats (score, highest level, etc.)
  public query ({ caller }) func getMyStats() : async ?Types.UserStats {
    statsMap.get(caller);
  };
};
