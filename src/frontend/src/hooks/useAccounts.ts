import {
  type LeaderboardEntry,
  type PlayerAccount,
  getAccounts,
  getArchivedWeekKeys,
  getLeaderboardEntries,
  subscribeAccountStore,
} from "@/lib/accountStore";
import { useEffect, useState } from "react";

export function useWeeklyLeaderboard() {
  const [data, setData] = useState<LeaderboardEntry[]>(() =>
    getLeaderboardEntries(),
  );
  useEffect(
    () => subscribeAccountStore(() => setData(getLeaderboardEntries())),
    [],
  );
  return { data, isLoading: false };
}

export function useAccountDirectory() {
  const [accounts, setAccounts] = useState<PlayerAccount[]>(() =>
    getAccounts(),
  );
  const [archivedWeekKeys, setArchivedWeekKeys] = useState<string[]>(() =>
    getArchivedWeekKeys(),
  );
  useEffect(
    () =>
      subscribeAccountStore(() => {
        setAccounts(getAccounts());
        setArchivedWeekKeys(getArchivedWeekKeys());
      }),
    [],
  );
  return { accounts, archivedWeekKeys };
}
