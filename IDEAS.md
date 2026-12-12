# My Strength Log: Ideas and Backlog

Place this file in the project root, next to `CHANGELOG.md`.

Last updated: 2026-12-11 (v2.13.7 progression interface refinement; proposed, not approved)

## Current Development Status

**Approved stable baseline:** v2.11.0  
**Last known usable build (not approved):** v2.12.3. This is the most recent build identified by the user as usable, but it has not been approved as a release.  
**Later experimental builds:** v2.12.4, v2.12.5, and v2.12.6 are proposed follow-up builds and are not currently considered usable until their export behavior is fully tested and accepted. Do not treat them as replacements for the v2.12.3 usable build.  
**Latest development build:** v2.13.1 — proposed, not approved; based on the v2.13.0 development build and the approved v2.12.11 baseline. Corrected Trends Print / PDF scaling by applying the print stylesheet class to the exported SVG, constraining its printable size, and keeping the chart together where pagination permits. The complete numerical appendix remains on following page(s). Browser print-preview and device verification remain outstanding.  
**Current project direction:** Preserve v2.12.3 as the last known usable, unapproved reference build. Continue corrections from the appropriate project source without treating later experimental builds as approved or known usable. Proposed v2.12.2 moves Warm-up to a separate control above the tag groups, disables the other tags when Warm-up is selected, and consolidates RPE/RIR side by side. Proposed v2.12.3 displays Warm-up explicitly in the entry button and consistently at the end of each history set line; empty details display as “No tags”. Proposed v2.12.4 adds a combined PNG download and print/PDF export for all three Trends graphs using the selected time range; exports contain graph titles, descriptions, units, and date labels only, not workout details or comments. Proposed v2.12.5 corrects the export SVG layout: each graph is rendered in its own fixed-size section, interactive hit-target circles are removed from the export, titles/date metadata no longer overlap, and print sizing is constrained to the page. The build remains proposed until user review and approval.


### Completed in proposed v2.13.7 — Progression interface refinement
- Replaced oversized Sets period buttons with a compact Period selector; Date Range fields appear only when selected, and Load next 12 remains a secondary action.
- Kept Trends period controls compact and grouped Save Image / Print / PDF under a collapsible Export charts disclosure.
- Reduced chart-card spacing and adjusted date inputs for narrow screens while preserving existing app colors, typography, table, chart interactions, and export functionality.
- Accepted limitation: mobile browser rendering, actual date filtering, and export behavior still require hands-on verification.

### Completed in proposed v2.13.6 — Universal progression history browsing
- Applied to every exercise: Sets defaults to the latest 12 workouts, `Next 12` appends older records in batches, `Date Range` filters inclusively by selected dates, and `All` displays the complete exercise history.
- Kept `Next 12`, `Date Range`, and `All` together in one compact horizontal control row.
- Trends shares the Recent / Date Range / All period selection. Recent Trends analyze the latest 12 workouts; Date Range and All analyze all matching records. Sets pagination does not truncate Trends calculations.
- Accepted limitation pending device review: the compact controls and date inputs have only source-level and static checks so far; mobile browser interaction and visual fit still require verification.

**Approved release baseline:** v2.12.11 is the latest approved stable version. Proposed v2.13.0 adds exercise-aware Trends for bodyweight repetitions. Proposed v2.13.1 corrects timed bodyweight exercises (such as planks) to use hold-duration metrics rather than weighted metrics. Timed mode is determined by the exercise kind metadata; bodyweight repetition mode is inferred when all recorded non-timed working sets have no positive external load. Mixed weighted/bodyweight variations under one exercise name remain a limitation.


### Completed in proposed v2.13.1
- Added timed-bodyweight Trends for longest hold, total hold duration, average working-set RPE, and average working-set RIR. Durations are stored and calculated in seconds and formatted as seconds or mm:ss. The set-tag summary and exports are available for timed and repetition-based bodyweight exercises.
- Corrected mode selection so exercises marked as timed do not fall through to weighted load/1RM/volume graphs.
- Accepted limitation: exercise mode follows the exercise type metadata; a single exercise should not mix timed, repetition-based, and externally weighted variants.

### Completed in proposed v2.13.0
- Added bodyweight-only Trends: best-set repetitions, total working repetitions, average working-set RPE, average working-set RIR, and descriptive tag counts. Weighted exercises keep their existing three load-based metrics. Existing workout data remains unchanged.
- Accepted limitation: automatic mode detection treats an exercise as bodyweight-only only when all recorded working sets across its history have no positive external load. Exercises mixing added-load and unweighted variations under the same exercise record remain in weighted mode.

### Three-release development roadmap (planning only)

| Proposed release | Focus | Current status |
|---|---|---|
| v2.12.0–v2.12.3 | Progression and workout-entry improvements | Proposed; v2.12.3 includes separate Warm-up control, disabled other tags while selected, compact paired RPE/RIR, per-graph metric explanations, and consistent Warm-up/history labels; testing/review pending |
| v2.13.0 | History and workout feedback | Planned; do not start until Phase 1 is reviewed |
| v2.14.0 | Settings and timer improvements | Planned; do not start until Phase 2 is reviewed |

**Phase 1 — Progression and workout entry**
- Progression table with a fixed Date column and horizontal scrolling.
- Review whether latest-workout and best-set summary cards belong in the design; earlier discussions included both adding and later removing them. The fresh v2.12.0 design omits permanent summary cards.
- Improve set-entry spacing and keyboard navigation. Set-entry spacing and Enter-key navigation between weight/repetition fields were added in the proposed v2.12.0 build; mobile keyboard behavior remains to be verified.
- RPE uses whole-number values 6–10. Preserve RIR and all seven set tags.
- Any progression calculations must use actual recorded data and distinguish estimates from measured results.
- Proposed v2.12.0 adds Sets/Trends, three trend metrics, range selection, graph point/crosshair selection, workout details/comment markers, and warm-up classification. Proposed v2.12.1 initially placed Warm-up among Effort tags. Proposed v2.12.2 supersedes that interaction: Warm-up has its own top-level control; when selected, Execution, Effort, and Velocity tags are disabled, while RPE/RIR remain available. RPE and RIR are displayed side by side; RIR remains 0–4. Per-graph information about definitions, calculations, training use, and limitations remains included. Proposed v2.12.3 also makes Warm-up the explicit label in the entry button and the trailing classification on history set lines; sets without details display “No tags”. Proposed v2.12.4 adds Save Image (combined PNG) and Print / PDF actions to Trends, honoring the selected date range and excluding workout details/comments. Proposed v2.12.5 corrects exported graph scaling and removes interactive hit-target circles that rendered as large black blobs. Proposed v2.12.6 adds adaptive numerical labels (all points for up to 12 workouts; first/latest, latest per month, and highest value for denser periods), explicit X/Y axis titles, and a complete per-metric numerical appendix in the PDF. All workout points remain in each trend line; PNG remains graph-only, while PDF includes every eligible workout date/value across additional pages. Browser and Android export behavior still require device verification. Proposed v2.12.7 improves the Sets table with newest-first ordering, a fixed Date column and horizontally scrollable set columns, orange warm-up values without repeated WU labels, alternating row styling, blue progression highlighting for a heavier corresponding working set with maintained/increased reps, a star for the highest recorded working-set load, and a compact latest-versus-previous workout comparison. No workout data structure changes. Proposed v2.12.8 initially corrected accidental graph-point selection during vertical scrolling by removing pointer-move selection while retaining tap/click and keyboard selection with the crosshair; workout comments in selected details are collapsed behind “View workout comment”. Proposed v2.12.9 refines this interaction: horizontal finger drags continuously move the crosshair and update workout details/comments; vertical gestures remain native page scrolling; diagonal gestures follow the dominant axis; tapping anywhere within a graph selects the nearest workout point. Keyboard selection and the collapsed comment disclosure remain. Proposed v2.12.10 corrects Trends Print / PDF first-page sizing by applying the existing `.charts` print rule to the exported root SVG, constraining its size for A4 portrait printing, and preventing avoidable page breaks within the chart; the complete numerical appendix remains on subsequent pages. Proposed v2.12.11 removes repeated working/warm-up set counts beneath each progression-table date and reduces the sticky Date column width from 104px to 92px; individual set cells and their existing highlights remain unchanged. No workout data or storage schema changes.

**Phase 2 — History and workout feedback**
- Collapsible workout history.
- Improved saved-workout confirmation.
- Total training volume.
- Comparison with the previous workout.
- Quick access to progression.

**Phase 3 — Settings and timer improvements**
- Better organization of settings.
- Clearer backup/import information and data-management confirmations.
- Investigate timer reliability, including background behavior and device-specific testing.

### Shared design and safety requirements
- Preserve the existing dark background, KeroCare blue, typography, card borders, spacing, button sizing, mobile-first layout, and navigation unless a specific change is approved.
- Preserve existing workout records and compatibility. Avoid changing the workout data structure unless essential and explicitly planned.
- Preserve RIR and all seven performance tags; validate historical-record compatibility if RPE validation changes.
- Protect backup/import operations. Any operation that could overwrite or lose workout history requires an explicit confirmation and a verified backup plan.
- Test timer behavior on actual devices; browser-only checks cannot verify background vibration or alarm reliability.
- Treat every phase as a separately reviewed and tested release. The roadmap is planning, not authorization to modify the app.

### Items discussed after the v2.11.0 baseline

These items arose during planning and the fresh proposed v2.12.0 implementation. Completion is subject to package testing and user approval.

**Progression and trends**
- Separate progression into **Sets** and **Trends** views.
- Three trend graphs: Top Set Load, Estimated 1RM, and Total Training Volume.
- Shared time-range selector: 1 month, 3 months, 6 months, and All.
- Estimated 1RM using the Epley equation, clearly labeled as an estimate rather than a tested maximum; intended working range discussed was 1–10 reps.
- Total training volume calculated from working sets as weight × reps; timed sets excluded.
- Optional Warm-up designation per set. Warm-up sets remain in workout history but are excluded from working-set progression metrics. Existing and new sets should default to working sets; do not infer warm-up status for historical records.
- Graph interaction concept: date/value selection, a crosshair or guide line, and a compact details panel showing workout details. The panel should be hidden until a point is selected and dismissible.
- Small markers on dates with workout comments; selecting a marker should show the original comment in the same details panel. Do not show an empty comment panel when no comment exists.

**Workout entry**
- Review set-entry spacing and keyboard navigation on mobile and desktop.
- Whole-number RPE values 6–10; retain RIR and the existing seven tags.

**Release planning and implementation constraints**
- The three phases above were proposed to reduce combined risk to workout entry, validation, progression calculations, history navigation, backup/import, and timer behavior.
- Preserve the existing workout data structure wherever possible; plan and obtain approval before any migration or potentially destructive data change.
- The v2.12.0 implementation attempt was rejected. Its graph/comment interaction and visual presentation must not be treated as accepted implementation.

## How to use this file

- Add new ideas at the bottom of the matching section, with the next free ID.
- Status values: **Idea** → **Discussed** → **Approved** → **Done** (add the version, e.g. `Done in 1.2.0`).
- An idea is not implemented until its status is **Approved** and a release is requested.
- Every implemented change still follows the project rules (minimal change, `CHANGELOG.md` entry, SemVer, tests, completion report).
- Sections: Features, Fixes, Improvements. IDs are never reused.

## Features

### #1 Rest timer on the main screen
- **Status:** Idea
- **Suggested version type:** MINOR
- Move the timer to the main screen.
- Let the user enter the rest time.
- Play a sound and vibrate when the timer ends.
- **Notes for discussion:**
  - Sound needs a prior tap in browsers.
  - Vibration works on Android Chrome but not on iOS Safari (use sound plus a visual flash there).
  - Base the timer on an end timestamp so it stays accurate if the screen locks.
  - Open questions: remember the rest time between sessions? Auto-start after saving a set?

### #2 Custom exercises
- **Status:** Done in 2.0.0 (follow-up releases 2.1.0, 2.2.0, 2.2.1, 2.3.0)
- **Suggested version type:** MINOR (needs a data-safety plan first)
- Let the user add and enter their own exercises, not only Squat and Deadlift.
- **Notes for discussion:**
  - Keep Squat and Deadlift as built-in defaults and add a separate exercise list so existing records stay untouched.
  - If a database version upgrade is needed, plan a migration and a backup/export step first.
  - Open questions: per-exercise sets/reps (e.g. 4x8)? History kept per exercise?
- **Outcome (as built):**
  - Clean slate for every user: no built-in exercises. Squat and Deadlift are ordinary exercises; existing data was carried over automatically.
  - Add exercises by picking a suggestion or typing a name, with a movement type. The exercise list is stored in localStorage (not IndexedDB), and the suggestion list is in `exercise-presets.js`.
  - Hide keeps all history. Delete removes the exercise and its workouts after typing `DELETE`, with an optional backup download.
  - Bodyweight sets (weight 0) are shown as BW. The Progression table shows weight×reps.
- **Not built:** per-exercise sets and reps (every exercise starts at 4×8; sets can still be added or removed in the workout form). See #16.
- **Releases:** 2.0.0 (custom exercises), 2.1.0 (bodyweight fix, Delete), 2.2.0 (reps in Progression), 2.2.1 (Progression table fit), 2.3.0 (typed DELETE confirmation).

### #3 RPE, RIR, and categorized set tags
- **Status:** Done in 2.8.0
- **Suggested version type:** MINOR
- Replaced the single-choice Performance input with per-set optional RPE, RIR, and independently selectable tags.
- RPE accepts whole numbers 6–10 only; RIR accepts whole numbers 0–4. Either measure may be left blank or entered independently. The app does not automatically derive one from the other.
- Tags remain the same seven options, grouped into three categories: Execution (Good / Form issue), Effort (Easy / Medium / Hard), and Velocity (Fast / Slow). Choose at most one tag per category; each category is optional. Combinations across categories are allowed (e.g. Good + Hard + Slow).
- The four-set grid remains in place; each set shows a compact effort summary (RPE, RIR, and tag count) that opens a modal with full details. The modal groups the seven tags into three clearly labeled categories to keep selection understandable and compact.
- Existing workouts remain readable: legacy `performance` values are surfaced as tags when no tag array exists. New records retain a legacy performance field for compatibility, while JSON backup/import carries the new fields.
- Added a History-screen action to copy the entire workout history as readable text for AI analysis, including dates, exercise names, every set, weight, reps/time, RPE, RIR, all tag names, and workout comments. It copies all workouts even when the history list is filtered.
- In 2.7.2, made the copy-success message platform-neutral; it no longer names a specific AI service.
- In 2.7.3, corrected the app footer version and bumped the service-worker cache so the corrected HTML is fetched.
- In 2.8.0, grouped tags into Execution, Effort, and Velocity, with no more than one selection per category. Existing saved tags are preserved; when editing older records with conflicting selections, they remain until the user chooses a replacement in that category.

### #4 Cloud backup and sync
- **Status:** Idea
- **Suggested version type:** Split into steps (see below)
- Let users connect their preferred cloud service: Google Drive, Microsoft OneDrive, and possibly other storage providers.
- Requirements:
  - Secure authorization and permission management.
  - User-selected backup destination.
  - Upload, download, and restore.
  - Conflict handling when workout data changes on multiple devices.
  - Clear separation between backup and full two-way sync.
- **Suggested split:**
  - **#4a Manual export/import file (JSON).** No accounts or servers. MINOR.
  - **#4b Cloud backup/restore** to a user-chosen provider (upload, download, restore only). MINOR.
  - **#4c Full two-way sync** with conflict handling. Possibly MAJOR.
- **Notes for discussion:**
  - A PWA has no server of its own. Google Drive and OneDrive need OAuth sign-in and app registration with each provider, HTTPS hosting, and careful token storage.
  - Restore can overwrite workouts: require a confirmation step and an automatic local backup before any restore.
  - Conflicts (4c): "newest wins" vs. merging by set. Merging is safer but needs unique IDs and timestamps on every set.

### #5 Workout data analysis and graphs
- **Status:** Idea
- **Suggested version type:** MINOR (suggest splitting)
- Visualize weight, repetitions, sets, and training volume over time.
- Show progression and regression for each exercise.
- Track estimated one-repetition maximum (1RM).
- Compare workout sessions and identify trends.
- Summarize consistency, personal records, and training history.
- **Suggested split:** #5a per-exercise charts and PRs; #5b consistency summaries and session comparison.
- **Notes for discussion:**
  - Read-only on existing data, so low risk to records.
  - Works best after #2 and #3 (more exercises and effort data).
  - Estimated 1RM is a formula (e.g. Epley), most reliable for sets of about 10 reps or fewer. Label it "estimated".
  - Charts need a drawing method. A library adds a dependency, which conflicts with the no-new-dependencies rule, so decide explicitly or draw simple charts by hand.

### #6 AI coaching (CSCS and ACSM informed)
- **Status:** Idea
- **Suggested version type:** MINOR, possibly MAJOR for an AI-service version
- Develop an AI coaching capability informed by CSCS principles and American College of Sports Medicine (ACSM) exercise guidelines.
- Analyze workout history and training performance.
- Recommend progressive overload and appropriate weight increases.
- Suggest sets, repetitions, rest intervals, and training frequency.
- Identify plateaus, excessive fatigue, and potential under-recovery.
- Adapt recommendations to training goals, experience, and available equipment.
- Explain recommendations and their supporting rationale.
- **Important:** Recommendations should be evidence-informed, distinguish established guidelines from estimates, and account for safety and individual limitations.
- **Notes for discussion:**
  - **Rules-based coach (offline) first:** fixed, predictable, private, testable logic (e.g. progress weight when all reps are hit at a low RIR).
  - **True AI coach later:** needs an AI service, which means a server or API key, cost, privacy decisions, and sending workout data off the device. A PWA cannot safely hold an API key itself. Comes after cloud work (#4).
  - Tag each recommendation as "Guideline-based" or "Estimate".
  - Show a standing "not medical advice" note and a "stop and see a professional" prompt for pain or injury.
  - Fatigue and under-recovery flags need logged data (RIR, effort, possibly soreness), so #3 is a prerequisite.
  - With little history, say there is not enough data rather than guess.

### #7 Security and privacy
- **Status:** Idea
- **Suggested version type:** Review checklist plus small MINOR items (e.g. app PIN lock)
- Consider securing the app and protecting user privacy.
- **Notes for discussion:**
  - Current baseline is good: data stays on the device, with no accounts and no server.
  - Hosting: HTTPS only, plus security headers such as a Content Security Policy.
  - Code hygiene: no third-party scripts, and safe handling of anything the user types (exercise names, notes) so it cannot inject code.
  - Data protection: optionally encrypt exported files and cloud backups; optional app PIN or lock screen for shared phones (treat as a small separate feature).
  - Privacy: a short privacy policy stating what is stored and where. If selling to people in regions such as the EU, privacy law (e.g. GDPR) applies.
  - Cloud (#4) and AI coaching (#6) send data off the device, so they need consent screens and clear explanations.
  - Do this review before cloud features and before selling.

### #8 Locking the app for sale to individuals
- **Status:** Idea
- **Suggested version type:** MINOR or MAJOR depending on the approach
- Possibly lock the app so it can be sold to individuals (e.g. locked by phone number, a locking/license code, etc.).
- **Notes for discussion:**
  - A PWA runs on the user's own device, so any lock inside the app can eventually be bypassed. It deters casual sharing, not determined copying.
  - Phone-number locking is a poor fit: a PWA cannot read the phone number. It would need SMS verification (paid service, collects phone numbers, privacy burden). Email or a license code is simpler.
  - Options, simplest to strongest:
    1. License key sold through a platform (e.g. Gumroad, Lemon Squeezy) and entered once in the app. Easy, but keys can be shared.
    2. License key checked by a small server, limited to a number of devices. Stronger, but needs a server and upkeep.
    3. App store distribution (e.g. Google Play) wrapping the PWA. The store handles payment and licensing, but adds fees and a larger rewrite.
  - Open questions: one-time price or subscription? Free trial? Devices per buyer? How much copying is acceptable?
  - Depends on hosting and payment decisions, so place late in the build order. Needs #7 first.

### #11 Merge duplicate exercises
- **Status:** Idea
- **Suggested version type:** MINOR
- Let the user say that two exercises are the same (for example "BB press" and "Bench Press") so their history combines.
- **Notes for discussion:**
  - Safe way: record the merge as a link ("B counts as A") and show combined history, without rewriting any workout. It can be undone.
  - Most useful once graphs (#5) exist.

### #13 Recently deleted (undo for exercise deletion)
- **Status:** Idea
- **Suggested version type:** MINOR (needs a data-safety plan first)
- Keep a deleted exercise and its workouts in a holding area for a while so deletion can be undone.
- **Notes for discussion:**
  - Delete is currently permanent (typed `DELETE` confirmation plus an optional backup download). Undo would be the real safety net.
  - Changes how data is stored, so plan it before building. Related to backups (#4).

### #16 Per-exercise default sets and reps
- **Status:** Idea
- **Suggested version type:** MINOR
- Let each exercise have its own default number of sets and reps instead of 4×8 for all.
- **Notes for discussion:**
  - Relates to training type and periodization (strength vs hypertrophy). Fits with effort tracking (#3) and coaching (#6).
  - Open questions: a default per exercise only, or per workout? Show the plan in Progression?

### #17 Timed exercises (Reps or Time)
- **Status:** Done in 2.4.0
- **Suggested version type:** MINOR
- Exercises like planks and wall sits are measured in seconds. Each exercise is measured in Reps or Time, chosen when it is added (suggestions such as Plank come as Time). Timed sets store `seconds` (reps 0); weight 0 is bodyweight and a weight can still be added.
- **Not built:** a hold stopwatch, mm:ss input, a way to change the type of an exercise that already has workouts, and a progression suggestion for timed exercises.

### #18 Distance exercises
- **Status:** Idea
- **Suggested version type:** MINOR
- Farmer's walk, sled push, sprints: measure distance, often together with weight.
- **Notes for discussion:** next measurement type after Time, using its own optional field (e.g. meters) so existing workouts need no conversion. Needs a decision on the unit (metric or imperial) and whether it follows the lb/kg setting.

### #22 Jump or box height
- **Status:** Idea
- **Suggested version type:** MINOR
- Box jumps and other plyometrics. Relevant if power training matters. Lower priority.

### #23 Body measurements
- **Status:** Idea
- **Suggested version type:** MINOR
- Body weight, body fat, soreness or sleep. Not per set: a separate feature, useful for coaching (#6).

## Fixes

_None recorded yet._

## Improvements

### #9 Suggest-an-exercise link
- **Status:** Idea
- **Suggested version type:** MINOR
- Give users a way to ask for exercises missing from the suggestion list.
- **Notes for discussion:**
  - Google Form link preferred: no email address exposed, so less spam risk. A `mailto:` link to a dedicated address is the alternative. Needs your form URL or address.
  - Users can already type any exercise, so this only feeds the suggestion list. Editing the list in `exercise-presets.js` is a small PATCH release.

### #10 Similar-name warning when adding an exercise
- **Status:** Idea
- **Suggested version type:** MINOR
- Warn when a new name is close to an existing one ("Bench" vs "Bench Press"), with "Use existing" and "Add anyway".
- **Notes for discussion:** exact duplicates (ignoring capitals and spaces) are already blocked. This would catch near-misses and keep graphs (#5) accurate.

### #12 Permanent preset IDs and use of movement type
- **Status:** Idea
- **Suggested version type:** MINOR
- Exercises made from the suggestion list already have fixed IDs (for example `bench-press`) and every exercise has a movement type, but nothing uses them yet.
- **Notes for discussion:**
  - Needed for reliable graphs (#5) and coaching (#6). Typed custom exercises have generated IDs, so analysis would treat them as the user's own named exercise.
  - Preset IDs must never be changed or reused.

### #14 Hint that tapping a workout in History opens the edit form
- **Status:** Idea
- **Suggested version type:** PATCH or MINOR
- Editing and deleting a single workout already exist but are not obvious. Add a short hint on the History screen.

### #15 Progression suggestion for bodyweight and lighter exercises
- **Status:** Idea
- **Suggested version type:** MINOR
- The "+10 lb / +5 kg" suggestion is tuned for heavy lifts and is hidden when the top weight is BW.
- **Notes for discussion:** options are a per-exercise weight step, or a rep-based suggestion for bodyweight exercises. Fits with coaching (#6).

### #19 Per-side or per-hand flag
- **Status:** Idea
- **Suggested version type:** MINOR
- Mark a set as per side or per hand (lunges, single-arm rows, dumbbells) so volume is not misread.

### #20 Assisted weight label
- **Status:** Idea
- **Suggested version type:** MINOR
- Today a weight on a bodyweight exercise means added weight. Assisted exercises (assisted pull-up machine) need a way to show the weight is subtracted.

### #21 Tempo
- **Status:** Idea
- **Suggested version type:** MINOR
- Record tempo (for example 3-1-1) as a note or short text field on a set. Low priority.

## Suggested build order

Based on dependencies and risk (not yet approved):

1. #4a Manual export/import (safety net before data-affecting changes; basic JSON export/import already exists in the app, so this step is about extending it)
2. #1 Rest timer
3. #3 RIR and set tags
4. ~~#2 Custom exercises~~ (done in 2.0.0)
5. #7 Security and privacy review (before cloud and before selling)
6. #5 Analysis and graphs
7. #6 AI coaching (rules-based first)
8. #4b Cloud backup, then #4c two-way sync
9. #8 Licensing and locking for sale

## Workflow reminders

- One item per chat, started inside this Project, with the latest project ZIP attached.
- Ask for a plan first (files to touch, risk to workout data), then approve before any code.
- Complex items (#2, #4) get a plan-only chat before the build chat.


### #24 Cross-platform native applications (Android and iOS)
- **Status:** Discussed
- **Suggested version type:** MAJOR (larger migration; may be delivered in staged releases)
- Rebuild My Strength Log as a cross-platform mobile application so it can be distributed as native Android and iOS apps.
- **Recommended approach:** Evaluate Flutter or React Native and select one after a technical proof of concept. Maintain one shared codebase for workout rules and core application behavior, with native platform integrations where needed.
- **Scope to consider:**
  - Preserve existing exercise, workout, set, progression, and timer functionality.
  - Use native local storage and define a safe import/migration path for existing PWA workout records before changing or retiring the PWA.
  - Implement platform-appropriate notifications, sound, and vibration, while respecting Android and iOS background-execution restrictions.
  - Keep offline-first operation.
  - Treat cloud synchronization as a separate feature and design decision; a native rebuild does not automatically provide cloud sync.
  - Consider Apple Health and other platform integrations only as separately approved enhancements.
- **Risks and planning notes:**
  - Do not remove or replace the existing PWA until data migration and feature parity are verified.
  - Test Android and iOS independently; background behavior and store requirements differ.
  - Native distribution introduces app-store accounts, review requirements, signing, release management, and ongoing platform maintenance.
  - Choose the framework only after comparing required APIs, long-term maintenance, accessibility, and development effort.
- **Current decision:** Keep the PWA as the primary product for now. Revisit native cross-platform development when the feature set and user needs justify the migration.


### #25 Background timer alerts and audio coexistence
- **Status:** Idea
- **Suggested version type:** MINOR (PWA investigation first; native Android work may require a separate larger release)
- Improve rest-timer alerts when My Strength Log is minimized or another app is in the foreground, including when Spotify, YouTube, or a podcast is playing.
- **Observed behavior:** On Samsung Android using Chrome, when My Strength Log is minimized and another app is in use, neither sound nor vibration alert is delivered at timer completion. The alert becomes apparent only after reopening My Strength Log.
- **Goals:**
  - Keep the displayed countdown accurate after the browser suspends and resumes the app.
  - Investigate supported Android notification mechanisms as a background alert fallback.
  - Preserve other apps' music or podcast playback; avoid unnecessarily pausing or interrupting audio.
  - Evaluate whether reliable background alerts can be supported in the PWA, and identify any requirements that would instead need native Android background scheduling.
- **Test scenarios:** App foreground; minimized with another app open; screen locked; another audio app playing; return to the app after the timer deadline.
- **Technical note:** An absolute end timestamp helps the countdown recover after suspension but does not itself execute an alert while the page is suspended. Browser notification and background-execution capabilities must be verified on Android Chrome.
- **Current decision:** Investigate PWA-compatible options before committing to native implementation. Keep v2.6.1 behavior unchanged until a specific implementation is approved.



### #26 KeroCare Performance branding
- **Status:** Done in 2.9.1
- **Suggested version type:** MINOR
- Use the KeroCare master brand with the Performance division identity: KEROCARE PERFORMANCE.
- Installed home-screen name: Kero.
- In-app heading: KEROCARE PERFORMANCE.
- Tagline: STRENGTH · FITNESS · SCIENCE.
- Use the K + performance-swoosh app icon in the exact original v2.8.0 blue (#1D4ED8); reduce and center the complete white mark to provide clear internal padding and prevent launcher-mask clipping; launcher label remains Kero.
- In v2.9.1, corrected the heading and app metadata to KEROCARE PERFORMANCE and reduced the icon artwork to 80% of its previous dimensions while preserving the background color.


## Improvements

### #27 Two-column home dashboard
- **Status:** Done in 2.10.0
- **Suggested version type:** MINOR
- Replace the tall single-column exercise buttons with a symmetrical two-column grid.
- Preserve the configured exercise order; fill left-to-right and top-to-bottom. Keep an incomplete final row left-aligned rather than stretching a single tile.
- Place Add, History, and Settings in one compact, equal-width row below the exercise grid.
- Do not add search or category filters; keep the dashboard space focused on exercises.
- Preserve the existing dark background, blue exercise buttons, branding, and exercise/workout behavior.
- **Outcome:** Implemented in 2.10.0 with responsive sizing for narrow screens. The no-exercises state retains the existing quick-pick suggestions.


## #28 Individual exercise screen layout
- Status: **Approved for implementation; proposed in 2.11.0, awaiting release approval**
- Make previous workout and rest timer collapsible, improve set-entry column proportions, compact the optional workout comment, and keep Save Workout accessible while scrolling.
- Accepted limitation: the sticky save area and native disclosure behavior still require testing on physical mobile devices and installed PWAs.


## #29 Strength standards and estimated training-load calculator
- **Status:** Idea (requested for future implementation; not yet approved for development)
- **Suggested version type:** MINOR
- Add a dedicated Strength Assessment / Strength Standards screen for exercises selected by the user.
- Calculate an estimated 1RM from eligible recorded sets using a clearly identified estimation formula; show the formula and make clear that the result is an estimate, not a tested maximum.
- Provide estimated working loads for selected repetition targets (the discussion mentioned 5 and 8 reps; confirm the full repetition range and whether any set-count calculations are also intended before implementation).
- Allow the user to choose which exercises appear in the assessment.
- Compare estimated strength with sourced strength-standard reference data, with appropriate matching or adjustment for exercise variation, body weight, age, and sex where supported by the selected reference. Clearly identify the source and limitations of each standard; do not present unsupported categories as authoritative.
- Keep training-load estimates (what weight may be appropriate for a repetition target) separate from strength classification (comparison against a reference population).
- Consider tracking changes over time using workout history.
- **Data and safety notes:** Read existing workout records without modifying them. Define handling for timed exercises, assisted/bodyweight movements, unusual rep ranges, and sets with missing or invalid data. Do not infer a tested 1RM from an estimate.
- **Open design question:** Confirm whether the requested “5 sets, 8 sets” means 5-rep and 8-rep load estimates, or calculations for five and eight sets.


### #30 Compact History controls and Settings hierarchy
- **Status:** Done in 2.13.2 (proposed build; not approved).
- Compact the History exercise filter and full-history copy action into one consistent horizontal utility row, including when only a small number of exercises exist. Preserve the full-history copy payload and all filtering behavior.
- Reorder Settings so Backup & Data is first, My Exercises second, compact Units and Theme preferences follow, and individual exercise deletion controls are isolated in a Danger Zone at the bottom.
- Preserve Hide/Show behavior, per-exercise deletion, the typed DELETE confirmation for exercises with workout history, and the existing backup-before-deletion option. No bulk-delete function was added.
- Use the existing theme variables and button palette; keep destructive actions red and primary backup export blue.
- **Accepted limitation:** Physical-device rendering and real backup/import workflows require separate runtime testing.


### v2.13.3 — Settings and History follow-up (Proposed)
- Restored Delete beside Hide/Show in My Exercises and removed the separate Danger Zone container.
- Added selected-exercise Progression beside the History filter and Copy all controls.
- Moved Delete Workout below the timer section at the end of the edit page.
- Existing deletion confirmations, backup safeguards, workout records, and storage schema are preserved.


### v2.13.4 — History toolbar and typography correction (Proposed)
- Restored History and Settings control font sizes to the v2.13.1 baseline while retaining compact control dimensions.
- Rebuilt the History toolbar as a single horizontal flex row containing the exercise selector and Copy all, with Progression shown only for an individual exercise selection.
- **Accepted limitation:** On very narrow displays, available width is constrained; the selector is allowed to shrink while the three controls remain in one row. Physical-device verification remains necessary.


### Completed in proposed v2.13.5
- Replaced the History toolbar's text actions with compact, accessible icon controls to preserve a single horizontal row on phones. Progression appears only for an individual exercise selection.
- Made History copying follow the active exercise filter: All exercises copies all workout records; an individual exercise selection copies only that exercise's records. Copy content and confirmation text explicitly identify the scope.
- Reduced typography only for Export JSON, Export CSV, and Import JSON controls in Backup & Data to fit their button widths.
- Accepted limitation: actual phone rendering and clipboard behavior require browser/device verification.
