export type AccountRole = "student" | "admin";

export interface LevelCompletionRecord {
  passed: boolean;
  score: number;
  timeTaken: number;
  completedAt: string;
}

export interface PlayerProgress {
  highestUnlockedLevel: number;
  completedLevels: Record<number, LevelCompletionRecord>;
}

export interface WeeklySnapshot {
  weekKey: string;
  score: number;
  attempts: number;
  levelScores: Record<number, number>;
  activeDays: string[];
  generatedAt?: string;
  resetReason?: "automatic" | "admin";
}

export interface PlayerAccount {
  id: string;
  role: AccountRole;
  name: string;
  characterName: string;
  passwordHash: string;
  createdAt: string;
  lastLoginAt: string | null;
  lastActivityDate: string | null;
  currentStreak: number;
  longestStreak: number;
  progress: PlayerProgress;
  weekly: WeeklySnapshot;
  weeklyHistory: WeeklySnapshot[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  characterName: string;
  weeklyScore: number;
  totalScore: number;
  highestLevel: number;
  completedLevels: number;
  weeklyCompletedLevels: number;
  streak: number;
  longestStreak: number;
}

const ACCOUNTS_KEY = "interview-quest-accounts-v1";
const SESSION_KEY = "interview-quest-session-v1";
const STORE_EVENT = "interview-quest-store-change";
const ADMIN_CHARACTER = "admin";
const ADMIN_PASSWORD_HASH =
  "e86f78a8a3caf0b60d8e74e5942aa6d86dc150cd3c03338aef25b7d2d7e3acc7";

interface AccountStore {
  version: 1;
  accounts: PlayerAccount[];
}

const emptyProgress = (): PlayerProgress => ({
  highestUnlockedLevel: 1,
  completedLevels: {},
});

function localDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getWeekKey(date = new Date()): string {
  const local = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = local.getDay();
  const distanceToMonday = day === 0 ? -6 : 1 - day;
  local.setDate(local.getDate() + distanceToMonday);
  return localDateKey(local);
}

function emptyWeek(weekKey = getWeekKey()): WeeklySnapshot {
  return {
    weekKey,
    score: 0,
    attempts: 0,
    levelScores: {},
    activeDays: [],
  };
}

function defaultAdmin(): PlayerAccount {
  return {
    id: "admin-account",
    role: "admin",
    name: "Administrator",
    characterName: ADMIN_CHARACTER,
    passwordHash: ADMIN_PASSWORD_HASH,
    createdAt: new Date().toISOString(),
    lastLoginAt: null,
    lastActivityDate: null,
    currentStreak: 0,
    longestStreak: 0,
    progress: readLegacyProgress() ?? emptyProgress(),
    weekly: emptyWeek(),
    weeklyHistory: [],
  };
}

function normalizeAccount(account: Partial<PlayerAccount>): PlayerAccount {
  const role: AccountRole = account.role === "admin" ? "admin" : "student";
  return {
    id: account.id ?? crypto.randomUUID(),
    role,
    name: account.name?.trim() || "Player",
    characterName: account.characterName?.trim() || "player",
    passwordHash: account.passwordHash ?? "",
    createdAt: account.createdAt ?? new Date().toISOString(),
    lastLoginAt: account.lastLoginAt ?? null,
    lastActivityDate: account.lastActivityDate ?? null,
    currentStreak: account.currentStreak ?? 0,
    longestStreak: account.longestStreak ?? 0,
    progress: {
      highestUnlockedLevel: account.progress?.highestUnlockedLevel ?? 1,
      completedLevels: account.progress?.completedLevels ?? {},
    },
    weekly: {
      ...emptyWeek(account.weekly?.weekKey ?? getWeekKey()),
      ...account.weekly,
      levelScores: account.weekly?.levelScores ?? {},
      activeDays: account.weekly?.activeDays ?? [],
    },
    weeklyHistory: account.weeklyHistory ?? [],
  };
}

function readRawStore(): AccountStore {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AccountStore>;
      const accounts = (parsed.accounts ?? []).map(normalizeAccount);
      if (!accounts.some((account) => account.role === "admin")) {
        accounts.unshift(defaultAdmin());
      }
      return { version: 1, accounts };
    }
  } catch {
    // A clean store is created below when existing data is unreadable.
  }
  return { version: 1, accounts: [defaultAdmin()] };
}

function dispatchStoreChange(): void {
  window.dispatchEvent(new CustomEvent(STORE_EVENT));
}

function writeStore(store: AccountStore, notify = true): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(store));
  if (notify) dispatchStoreChange();
}

function rollWeeklyPeriods(store: AccountStore): AccountStore {
  const currentWeek = getWeekKey();
  let changed = false;
  const accounts = store.accounts.map((account) => {
    if (account.weekly.weekKey === currentWeek) return account;
    changed = true;
    const previousWeek: WeeklySnapshot = {
      ...account.weekly,
      generatedAt: new Date().toISOString(),
      resetReason: "automatic",
    };
    return {
      ...account,
      weeklyHistory: [...account.weeklyHistory, previousWeek].slice(-52),
      weekly: emptyWeek(currentWeek),
    };
  });
  const next = { ...store, accounts };
  if (changed) writeStore(next, false);
  return next;
}

function getStore(): AccountStore {
  const initial = readRawStore();
  const normalized = rollWeeklyPeriods(initial);
  writeStore(normalized, false);
  return normalized;
}

function updateAccount(
  accountId: string,
  updater: (account: PlayerAccount) => PlayerAccount,
): PlayerAccount | null {
  const store = getStore();
  let updated: PlayerAccount | null = null;
  const accounts = store.accounts.map((account) => {
    if (account.id !== accountId) return account;
    updated = updater(account);
    return updated;
  });
  if (!updated) return null;
  writeStore({ ...store, accounts });
  return updated;
}

function daysBetween(previous: string, current: string): number {
  const [py, pm, pd] = previous.split("-").map(Number);
  const [cy, cm, cd] = current.split("-").map(Number);
  const a = Date.UTC(py, pm - 1, pd);
  const b = Date.UTC(cy, cm - 1, cd);
  return Math.round((b - a) / 86_400_000);
}

function withDailyActivity(account: PlayerAccount): PlayerAccount {
  const today = localDateKey();
  if (account.lastActivityDate === today) return account;
  const nextStreak =
    account.lastActivityDate &&
    daysBetween(account.lastActivityDate, today) === 1
      ? account.currentStreak + 1
      : 1;
  return {
    ...account,
    lastActivityDate: today,
    currentStreak: nextStreak,
    longestStreak: Math.max(account.longestStreak, nextStreak),
    weekly: {
      ...account.weekly,
      activeDays: account.weekly.activeDays.includes(today)
        ? account.weekly.activeDays
        : [...account.weekly.activeDays, today],
    },
  };
}

export async function hashPassword(password: string): Promise<string> {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function subscribeAccountStore(listener: () => void): () => void {
  const storageListener = (event: StorageEvent) => {
    if (event.key === ACCOUNTS_KEY || event.key === SESSION_KEY) listener();
  };
  window.addEventListener(STORE_EVENT, listener);
  window.addEventListener("storage", storageListener);
  return () => {
    window.removeEventListener(STORE_EVENT, listener);
    window.removeEventListener("storage", storageListener);
  };
}

export function getAccounts(): PlayerAccount[] {
  return getStore().accounts;
}

export function getCurrentAccount(): PlayerAccount | null {
  const accountId = localStorage.getItem(SESSION_KEY);
  if (!accountId) return null;
  return (
    getStore().accounts.find((account) => account.id === accountId) ?? null
  );
}

function readLegacyProgress(): PlayerProgress | null {
  try {
    const raw = localStorage.getItem("interview-quest-progress");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      highestUnlockedLevel?: number;
      completedLevels?: Record<
        number,
        { passed: boolean; score: number; timeTaken: number }
      >;
    };
    const completedLevels = Object.fromEntries(
      Object.entries(parsed.completedLevels ?? {}).map(
        ([levelId, completion]) => [
          Number(levelId),
          { ...completion, completedAt: new Date().toISOString() },
        ],
      ),
    );
    return {
      highestUnlockedLevel: parsed.highestUnlockedLevel ?? 1,
      completedLevels,
    };
  } catch {
    return null;
  }
}

export async function registerStudent(input: {
  name: string;
  characterName: string;
  password: string;
}): Promise<PlayerAccount> {
  const name = input.name.trim();
  const characterName = input.characterName.trim();
  if (name.length < 2) throw new Error("Enter the student's full name.");
  if (!/^[a-zA-Z0-9 _-]{3,24}$/.test(characterName)) {
    throw new Error(
      "Character name must be 3-24 letters, numbers, spaces, _ or -.",
    );
  }
  if (input.password.length < 6) {
    throw new Error("Password must contain at least 6 characters.");
  }
  const store = getStore();
  if (
    store.accounts.some(
      (account) =>
        account.characterName.toLowerCase() === characterName.toLowerCase(),
    )
  ) {
    throw new Error("That character name is already registered.");
  }
  const account: PlayerAccount = withDailyActivity({
    id: crypto.randomUUID(),
    role: "student",
    name,
    characterName,
    passwordHash: await hashPassword(input.password),
    createdAt: new Date().toISOString(),
    lastLoginAt: new Date().toISOString(),
    lastActivityDate: null,
    currentStreak: 0,
    longestStreak: 0,
    progress: emptyProgress(),
    weekly: emptyWeek(),
    weeklyHistory: [],
  });
  writeStore({ ...store, accounts: [...store.accounts, account] });
  localStorage.removeItem("interview-quest-progress");
  localStorage.setItem(SESSION_KEY, account.id);
  dispatchStoreChange();
  return account;
}

export async function loginAccount(
  characterName: string,
  password: string,
): Promise<PlayerAccount> {
  const store = getStore();
  const account = store.accounts.find(
    (item) =>
      item.characterName.toLowerCase() === characterName.trim().toLowerCase(),
  );
  if (!account || account.passwordHash !== (await hashPassword(password))) {
    throw new Error("Invalid character name or password.");
  }
  const updated = updateAccount(account.id, (current) => ({
    ...withDailyActivity(current),
    lastLoginAt: new Date().toISOString(),
  }));
  if (!updated) throw new Error("Unable to open this account.");
  localStorage.setItem(SESSION_KEY, account.id);
  dispatchStoreChange();
  return updated;
}

export function touchCurrentAccountActivity(): PlayerAccount | null {
  const current = getCurrentAccount();
  if (!current) return null;
  return updateAccount(current.id, (account) => withDailyActivity(account));
}

export function logoutAccount(): void {
  localStorage.removeItem(SESSION_KEY);
  dispatchStoreChange();
}

export function recordLevelCompletion(
  levelId: number,
  score: number,
  timeTaken: number,
): void {
  const current = getCurrentAccount();
  if (!current || current.role !== "student") return;
  updateAccount(current.id, (account) => {
    const active = withDailyActivity(account);
    const existing = active.progress.completedLevels[levelId];
    const passed = score >= 40;
    const shouldReplace = !existing || score > existing.score;
    const completedLevels = {
      ...active.progress.completedLevels,
      ...(shouldReplace
        ? {
            [levelId]: {
              passed,
              score,
              timeTaken,
              completedAt: new Date().toISOString(),
            },
          }
        : {}),
    };
    const previousWeeklyBest = active.weekly.levelScores[levelId] ?? 0;
    const nextWeeklyBest = passed
      ? Math.max(previousWeeklyBest, score)
      : previousWeeklyBest;
    return {
      ...active,
      progress: {
        highestUnlockedLevel: passed
          ? Math.max(active.progress.highestUnlockedLevel, levelId + 1)
          : active.progress.highestUnlockedLevel,
        completedLevels,
      },
      weekly: {
        ...active.weekly,
        attempts: active.weekly.attempts + 1,
        score: active.weekly.score + (nextWeeklyBest - previousWeeklyBest),
        levelScores: {
          ...active.weekly.levelScores,
          ...(passed ? { [levelId]: nextWeeklyBest } : {}),
        },
      },
    };
  });
}

export function resetCurrentAccountLevel(levelId: number): void {
  const current = getCurrentAccount();
  if (!current || current.role !== "student") return;
  updateAccount(current.id, (account) => {
    const completedLevels = { ...account.progress.completedLevels };
    delete completedLevels[levelId];
    const levelScores = { ...account.weekly.levelScores };
    const weeklyScoreRemoved = levelScores[levelId] ?? 0;
    delete levelScores[levelId];
    return {
      ...account,
      progress: {
        ...account.progress,
        completedLevels,
      },
      weekly: {
        ...account.weekly,
        score: Math.max(0, account.weekly.score - weeklyScoreRemoved),
        levelScores,
      },
    };
  });
}

export function getTotalScore(account: PlayerAccount): number {
  return Object.values(account.progress.completedLevels).reduce(
    (sum, completion) => sum + (completion.passed ? completion.score : 0),
    0,
  );
}

export function getLeaderboardEntries(): LeaderboardEntry[] {
  return getStore()
    .accounts.filter((account) => account.role === "student")
    .map((account) => ({
      id: account.id,
      name: account.name,
      characterName: account.characterName,
      weeklyScore: account.weekly.score,
      totalScore: getTotalScore(account),
      highestLevel: account.progress.highestUnlockedLevel,
      completedLevels: Object.values(account.progress.completedLevels).filter(
        (item) => item.passed,
      ).length,
      weeklyCompletedLevels: Object.keys(account.weekly.levelScores).length,
      streak: account.currentStreak,
      longestStreak: account.longestStreak,
    }));
}

export function resetWeeklyLeaderboard(): void {
  const store = getStore();
  const now = new Date().toISOString();
  const weekKey = getWeekKey();
  const accounts = store.accounts.map((account) => {
    if (account.role !== "student") return account;
    const snapshot: WeeklySnapshot = {
      ...account.weekly,
      weekKey: `${account.weekly.weekKey}-manual-${now.slice(11, 19).replaceAll(":", "")}`,
      generatedAt: now,
      resetReason: "admin",
    };
    return {
      ...account,
      weeklyHistory: [...account.weeklyHistory, snapshot].slice(-52),
      weekly: emptyWeek(weekKey),
    };
  });
  writeStore({ ...store, accounts });
}

export function buildWeeklyReportRows(weekKey?: string): LeaderboardEntry[] {
  const store = getStore();
  return store.accounts
    .filter((account) => account.role === "student")
    .map((account) => {
      const snapshot = weekKey
        ? account.weeklyHistory.find((item) => item.weekKey === weekKey)
        : account.weekly;
      return {
        id: account.id,
        name: account.name,
        characterName: account.characterName,
        weeklyScore: snapshot?.score ?? 0,
        totalScore: getTotalScore(account),
        highestLevel: account.progress.highestUnlockedLevel,
        completedLevels: Object.values(account.progress.completedLevels).filter(
          (item) => item.passed,
        ).length,
        weeklyCompletedLevels: Object.keys(snapshot?.levelScores ?? {}).length,
        streak: account.currentStreak,
        longestStreak: account.longestStreak,
      };
    })
    .sort((a, b) => b.weeklyScore - a.weeklyScore);
}

export function getArchivedWeekKeys(): string[] {
  const keys = new Set<string>();
  for (const account of getStore().accounts) {
    for (const snapshot of account.weeklyHistory) keys.add(snapshot.weekKey);
  }
  return Array.from(keys).sort().reverse();
}
