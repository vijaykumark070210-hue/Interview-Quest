import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Types "./types/common";
import GameTypes "./types/game";
import UserTypes "./types/user";
import GameLib "./lib/game";
import UserApiMixin "./mixins/user-api";
import GameApiMixin "./mixins/game-api";

actor {
  // ── Authorization state ────────────────────────────────────────────────
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── User state ─────────────────────────────────────────────────────────
  let profiles    = Map.empty<Types.UserId, UserTypes.UserProfile>();
  let statsMap    = Map.empty<Types.UserId, UserTypes.UserStats>();

  // ── Game state ─────────────────────────────────────────────────────────
  let progressMap = Map.empty<Types.UserId, GameTypes.UserProgress>();
  let attemptsMap = Map.empty<Types.UserId, List.List<GameTypes.LevelAttempt>>();
  let mcqs        = Map.empty<Types.LevelId, List.List<GameTypes.McqQuestion>>();
  let challenges  = Map.empty<Types.LevelId, List.List<GameTypes.CodingChallenge>>();

  // ── Seed questions on startup ──────────────────────────────────────────
  GameLib.seedQuestions(mcqs, challenges);

  // ── Mixins ─────────────────────────────────────────────────────────────
  include UserApiMixin(accessControlState, profiles, statsMap);
  include GameApiMixin(progressMap, attemptsMap, mcqs, challenges, statsMap);
};
