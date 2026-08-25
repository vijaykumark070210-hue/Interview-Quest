# Design Brief: Interview Preparation Game

**Category** | Interactive gamified learning experience
**Tone** | Energetic, modern, competitive, motivational
**Differentiation** | XP-bar progress animations, badge pop-ups, smooth timer countdown, level grid state transitions, game-like elevation hierarchy

## Palette (OKLCH Light / Dark)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | 0.96 0.01 0 | 0.12 0.01 0 | Page background, default surface |
| Foreground | 0.12 0.01 0 | 0.95 0.01 0 | Primary text, high contrast |
| Card | 0.98 0.01 0 | 0.16 0.01 0 | Level cards, question containers, elevated surfaces |
| Primary (Orange) | 0.58 0.24 42 | 0.68 0.28 42 | CTA buttons, XP bar fill, active states |
| Secondary (Blue) | 0.42 0.19 248 | 0.65 0.25 248 | Secondary actions, focus states, code blocks |
| Accent (Teal) | 0.62 0.27 173 | 0.72 0.3 173 | Success badges, achievements, highlights |
| Destructive (Red) | 0.55 0.22 25 | 0.65 0.19 22 | Error states, incorrect answers, warnings |
| Muted | 0.85 0.02 0 | 0.22 0.01 0 | Disabled states, secondary text, subtle backgrounds |
| Border | 0.9 0.01 0 | 0.24 0.01 0 | Dividers, input borders, card edges |

## Typography

| Layer | Font | Size | Weight | Usage |
|-------|------|------|--------|-------|
| Display | Bricolage Grotesque | 32–48px | 700–900 | Level titles, badges, achievement headers |
| Body | DM Sans | 14–16px | 400–500 | Question text, option labels, instructions |
| Mono | JetBrains Mono | 12–14px | 400–600 | Code snippets, error messages, terminal output |

**Scales:** 12 / 14 / 16 / 18 / 24 / 32 / 48px

## Structural Zones

| Zone | Background | Border | Elevation | Purpose |
|------|-----------|--------|-----------|---------|
| Header | card | border | shadow-game | User profile, score, current level |
| Main Content | background | — | — | Level grid, gameplay area, questions |
| Level Card | card | border | shadow-game | Clickable level with state indicator |
| Gameplay Panel | card | border | shadow-game-lg | MCQ / coding challenge display |
| Timer Overlay | secondary/0.9 | — | shadow-game-lg | 5-min countdown, pulses on warning |
| Badge Popup | accent | — | shadow-game-lg | Achievement animation, level-up notice |
| Leaderboard | card | border | shadow-game | Global ranking, scrollable |
| Footer | background | border-t | — | Navigation, legal links |

## Shape Language

| Element | Radius | Notes |
|---------|--------|-------|
| Cards | 16px | Rounded rectangles for level cards, question panels |
| Buttons | 8px | Subtle rounding for option buttons, CTA buttons |
| Badges | 0 | Sharp geometric shapes for achievement badges (hexagon/shield visual) |
| Inputs | 8px | Form fields, timer borders |
| Dialog | 16px | Modal overlays for results, achievements |

## Component Patterns

- **Progress Bar:** XP-bar style, animated fill (`animate-progress-fill`), accent color, labeled with %, displayed under header
- **Timer:** Large countdown (5:00 format), pulses red at <60s (`animate-timer-pulse`), secondary color, centered
- **Level Card:** Locked (faded, icon lock), In-Progress (border accent), Completed (checkmark, teal accent)
- **Badge:** Pop animation on trigger (`animate-badge-pop`), glow effect (`glow-accent`), 2–3 sec hold then fade
- **Option Button:** Secondary blue background, accent border on hover, white text, 8px radius
- **Leaderboard Row:** Alternating subtle background, rank number, username, score in primary, level in muted

## Motion & Animation

| Animation | Trigger | Duration | Easing | Effect |
|-----------|---------|----------|--------|--------|
| progress-fill | Level progression | 0.6s | ease-out | Width fills from 0% to target |
| badge-pop | Achievement unlocked | 0.5s | cubic-bezier(0.34, 1.56, 0.64, 1) | Scale from 0.5 + bounce, opacity fade-in |
| timer-pulse | <60s remaining | 2s infinite | ease-in-out | Opacity flickers 1 → 0.7 |
| level-unlock | Level completed | 0.4s | ease-out | 3D rotateY effect, opacity fade-in |
| transition-smooth | Hover, state change | 0.3s | cubic-bezier(0.4, 0, 0.2, 1) | Color, background, shadow transitions |
| transition-game | Quick feedback | 0.2s | cubic-bezier(0.34, 1.56, 0.64, 1) | Bounce easing for button presses |

## Color Tokens (Semantic Usage)

- **Primary (Orange):** CTA buttons, active progress bar, level unlock glow, correct answer highlight
- **Secondary (Blue):** Secondary actions, focus rings, code display backgrounds, timer text
- **Accent (Teal):** Success badges, achievement icons, unlocked level borders, correct answer checkmark
- **Destructive (Red):** Incorrect answers, error messages, warning timer (<60s)
- **Muted:** Disabled buttons, locked level overlays, secondary text (instructions, metadata)

## Responsive Breakpoints

- **Mobile (< 640px):** Single-column level grid, full-width cards, stacked timer + score
- **Tablet (640–1024px):** 2-column grid, side-by-side leaderboard
- **Desktop (> 1024px):** 3-4 column grid, sidebar leaderboard, horizontal stats bar

## Accessibility & Contrast

- All interactive elements maintain AA+ contrast (foreground on primary/secondary backgrounds)
- Focus states: 2px ring in accent color, 4px offset
- Timer countdown uses both color (red) and animation (pulse) for warning state
- Badge achievements use icon + text, not color alone

## Constraints

- No full-page gradients; use layered cards instead
- Limit animations to 0.2–0.6s (quick feedback, not distracting)
- Keep shadow depth consistent: `shadow-game` for regular cards, `shadow-game-lg` for modal/overlay
- All colors must pass WCAG AA on intended backgrounds
- Mobile-first: design flows vertically first, expand grid horizontally on larger screens

## Signature Detail

**Bouncy badge pop-up** on achievement unlock — combines scale animation with cubic-bezier easing (0.34, 1.56, 0.64, 1) for a celebratory, energetic feel that reinforces the gamified experience. Pairs with glow effect (`glow-accent`) and 2-3 sec auto-fade for quick reward feedback.
