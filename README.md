# InterviewQuest — npm Edition

This is the updated InterviewQuest project with the original React/Vite game flow preserved and the requested account, streak, weekly leaderboard, admin, report, and level-reset features added.

## What was changed

- Converted the project entry commands from pnpm to npm.
- Preserved the existing level cards, questions, coding challenges, scoring screen, animations, and general design.
- Added student sign-up and sign-in using:
  - Student name
  - Unique character name
  - Password
- Added persistent per-account progress. Logging out and signing back in with the same character name keeps completed levels, score, unlocked levels, and streak.
- Added daily-use streak tracking similar to Snapchat.
- Changed the leaderboard to a weekly leaderboard.
- Added weekly score, current streak, level, and weekly completed-level information.
- Added automatic weekly rollover every Monday. The rollover is applied the next time the app is opened and the previous week is archived.
- Added an admin dashboard showing leading students, weekly scores, streaks, levels, total progress, and activity.
- Added downloadable weekly CSV reports.
- Added admin access at `/admin` (separate from student sign-in) to manually reset the weekly leaderboard. A report snapshot is archived before reset.
- Replaced the old full-progress reset with a student-controlled single-level reset.
- Added migration of the previous `interview-quest-progress` browser record into the first newly created student account.

## Requirements

- Node.js 18 or newer
- npm 9 or newer

## Install and run

From the project root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally:

```text
http://localhost:5173
```

The root `npm install` command automatically installs the frontend dependencies.

## Other npm commands

```bash
npm run typecheck
npm run check
npm run build
npm run preview
```

## Admin login

Open `http://localhost:5173/admin` (or `/admin` in the running app) and sign in with:

```text
Admin name: admin
Password: Admin@123
```

The admin can:

- View registered students
- See the current weekly leader
- See weekly points, streak, current level, completed levels, and all-time score
- Download the current or archived weekly report as CSV
- Manually reset the weekly leaderboard

## Student flow

1. Open the login page.
2. Select **New student**.
3. Enter the student name, character name, and password.
4. Complete levels normally.
5. Logout from the top navigation.
6. Sign in again using the same character name and password.
7. The saved progress and streak remain available.

## Weekly leaderboard behavior

- A week starts on Monday.
- Weekly points use each student's best passing score for each level during that week.
- Replaying a level with a better score increases the weekly total only by the score improvement.
- When a new Monday week is detected, the previous week is archived automatically and the current weekly score starts from zero.
- Admin manual reset also archives a snapshot before resetting.

## Daily streak behavior

- The streak updates when the student opens the app while signed in, logs in, or completes a level.
- Using the app on consecutive calendar days increases the streak.
- Missing a day starts the next streak again from one.
- The longest streak is retained.

## Single-level reset behavior

- The **Reset Level** option appears on the student dashboard after at least one level is completed.
- The student selects one completed level.
- Only that selected level's completion and score are cleared.
- Other completed levels and the account remain unchanged.

## Data storage

The original project is configured to work without an active Internet Computer canister by using its built-in static question fallback. The new account, password hash, progress, streak, leaderboard, and weekly-report data are stored in browser local storage.

This makes the supplied project fully runnable with npm without requiring a separate database. Because browser local storage is device/browser-specific, accounts created in one browser are not automatically shared with another device. A centralized production deployment would require connecting these account features to a deployed backend/database.

## Password handling

Passwords are converted to SHA-256 hashes before being stored in browser storage. This avoids storing the entered password as plain text. For a public production system, authentication should still be moved to a secure server-side backend with salted password hashing and protected sessions.

## Project structure

```text
interview-quest/
├── package.json
├── package-lock.json
├── .npmrc
├── README.md
├── src/
│   ├── backend/                 # Existing Motoko/Internet Computer backend
│   └── frontend/
│       ├── package.json
│       ├── .npmrc
│       └── src/
│           ├── components/     # Existing UI plus updated navigation
│           ├── contexts/       # Authentication context
│           ├── hooks/          # Account, backend and progress hooks
│           ├── lib/            # Account/progress/weekly-report storage
│           └── pages/          # Login, student, leaderboard and admin pages
└── remaining original project configuration files
```

## Validation performed

- TypeScript typecheck: passed
- Account registration/login test: passed
- Account-specific progress save test: passed
- Weekly score update test: passed
- Single-level reset test: passed

The production build could not be executed inside the Linux packaging environment because the uploaded archive contained Windows-only optional native Rollup/Biome binaries. The final zip excludes `node_modules`; running `npm install` on the target computer installs the correct platform-specific packages before `npm run build` or `npm run dev`.
