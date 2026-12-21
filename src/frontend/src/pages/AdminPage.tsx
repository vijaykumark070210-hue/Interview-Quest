import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAccountDirectory } from "@/hooks/useAccounts";
import {
  type LeaderboardEntry,
  buildWeeklyReportRows,
  getWeekKey,
  resetWeeklyLeaderboard,
} from "@/lib/accountStore";
import {
  BarChart3,
  CalendarDays,
  Download,
  Flame,
  RefreshCcw,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

function escapeCsv(value: string | number): string {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

function downloadReport(rows: LeaderboardEntry[], weekKey: string) {
  const headers = [
    "Rank",
    "Student Name",
    "Character Name",
    "Weekly Score",
    "Weekly Levels",
    "Current Streak",
    "Highest Level",
    "All-time Score",
  ];
  const body = rows.map((row, index) => [
    index + 1,
    row.name,
    row.characterName,
    row.weeklyScore,
    row.weeklyCompletedLevels,
    row.streak,
    row.highestLevel,
    row.totalScore,
  ]);
  const csv = [headers, ...body]
    .map((line) => line.map(escapeCsv).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `interview-quest-weekly-report-${weekKey}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function AdminPage() {
  const { accounts, archivedWeekKeys } = useAccountDirectory();
  const [selectedWeek, setSelectedWeek] = useState(getWeekKey());
  const students = useMemo(
    () => accounts.filter((account) => account.role === "student"),
    [accounts],
  );
  const currentRows = useMemo(() => {
    void accounts;
    return buildWeeklyReportRows(
      selectedWeek === getWeekKey() ? undefined : selectedWeek,
    );
  }, [selectedWeek, accounts]);
  const currentWeekRows = useMemo(() => {
    void accounts;
    return buildWeeklyReportRows();
  }, [accounts]);
  const leader = currentWeekRows[0];
  const activeThisWeek = currentWeekRows.filter(
    (student) => student.weeklyScore > 0,
  ).length;
  const averageScore = students.length
    ? Math.round(
        currentWeekRows.reduce((sum, student) => sum + student.weeklyScore, 0) /
          students.length,
      )
    : 0;

  const handleWeeklyReset = () => {
    const confirmed = window.confirm(
      "Reset the current weekly leaderboard for all students? A report snapshot will be saved first.",
    );
    if (!confirmed) return;
    resetWeeklyLeaderboard();
    setSelectedWeek(getWeekKey());
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center glow-primary">
              <ShieldCheck className="text-primary" />
            </div>
            <div>
              <h1 className="font-display font-black text-3xl">
                Admin Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">
                Weekly competition overview and reports
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => downloadReport(currentRows, selectedWeek)}
              disabled={currentRows.length === 0}
            >
              <Download size={16} /> Download report
            </Button>
            <Button className="gap-2" onClick={handleWeeklyReset}>
              <RefreshCcw size={16} /> Reset weekly board
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-7 space-y-7">
        <section className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            icon={<Users />}
            label="Registered Students"
            value={students.length}
            hint="Persistent player accounts"
          />
          <StatCard
            icon={<Trophy />}
            label="Weekly Leader"
            value={leader?.characterName ?? "—"}
            hint={leader ? `${leader.weeklyScore} points` : "No score recorded"}
          />
          <StatCard
            icon={<Flame />}
            label="Active This Week"
            value={activeThisWeek}
            hint="Students with weekly points"
          />
          <StatCard
            icon={<BarChart3 />}
            label="Average Weekly Score"
            value={averageScore}
            hint="Across registered students"
          />
        </section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-border bg-card shadow-game overflow-hidden"
        >
          <div className="p-5 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-xl">
                Student standings
              </h2>
              <p className="text-sm text-muted-foreground">
                Current streak, level, weekly score, and overall progress
              </p>
            </div>
            <Badge variant="secondary">Week of {getWeekKey()}</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-sm">
              <thead className="bg-muted/50 text-muted-foreground">
                <tr>
                  {[
                    "Rank",
                    "Student",
                    "Character",
                    "Weekly score",
                    "Streak",
                    "Level",
                    "Levels done",
                    "All-time score",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-4 py-3 text-left font-semibold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentWeekRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-12 text-center text-muted-foreground"
                    >
                      No student accounts yet.
                    </td>
                  </tr>
                ) : (
                  currentWeekRows.map((student, index) => (
                    <tr
                      key={student.id}
                      className="border-t border-border/60 hover:bg-muted/25"
                    >
                      <td className="px-4 py-3 font-display font-black">
                        #{index + 1}
                      </td>
                      <td className="px-4 py-3 font-semibold">
                        {student.name}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">
                        {student.characterName}
                      </td>
                      <td className="px-4 py-3 text-primary font-bold">
                        {student.weeklyScore}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1">
                          <Flame size={14} className="text-secondary" />
                          {student.streak} days
                        </span>
                      </td>
                      <td className="px-4 py-3">{student.highestLevel}</td>
                      <td className="px-4 py-3">{student.completedLevels}</td>
                      <td className="px-4 py-3">{student.totalScore}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.section>

        <section className="rounded-2xl border border-border bg-card shadow-game p-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display font-bold text-xl flex items-center gap-2">
                <CalendarDays size={20} className="text-primary" /> Weekly
                reports
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                A report snapshot is automatically archived when a new Monday
                week begins, and also before an admin reset.
              </p>
            </div>
            <select
              value={selectedWeek}
              onChange={(event) => setSelectedWeek(event.target.value)}
              className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value={getWeekKey()}>
                Current week · {getWeekKey()}
              </option>
              {archivedWeekKeys
                .filter((key) => key !== getWeekKey())
                .map((key) => (
                  <option key={key} value={key}>
                    Archived · {key}
                  </option>
                ))}
            </select>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <ReportMetric label="Students ranked" value={currentRows.length} />
            <ReportMetric
              label="Top score"
              value={currentRows[0]?.weeklyScore ?? 0}
            />
            <ReportMetric
              label="Levels completed"
              value={currentRows.reduce(
                (sum, row) => sum + row.weeklyCompletedLevels,
                0,
              )}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  hint: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-2xl border border-border bg-card p-5 shadow-game"
    >
      <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
        {icon}
      </div>
      <div className="font-display font-black text-2xl truncate">{value}</div>
      <div className="text-sm font-semibold mt-1">{label}</div>
      <div className="text-xs text-muted-foreground mt-1">{hint}</div>
    </motion.div>
  );
}

function ReportMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-muted/40 border border-border p-4">
      <div className="font-display font-black text-2xl text-primary">
        {value}
      </div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
