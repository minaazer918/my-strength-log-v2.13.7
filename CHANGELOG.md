## 2.13.7 — 2026-12-11 (Proposed — Not Approved)

### Changed
- Refined the universal progression interface to reduce visual crowding while preserving the existing dark theme, blue accent palette, workout table, and chart styling.
- Replaced the large Sets period buttons with a compact Period selector. Date Range reveals compact From / To fields and Apply; Recent and All are selected from the same control. `Load next 12` remains available as a secondary action only when older rows exist.
- Kept the Trends period selector compact, aligned its date controls with the Sets layout, and moved Save Image / Print / PDF into a collapsible Export charts disclosure.
- Reduced unnecessary spacing and padding in progression tabs and trend cards; adjusted narrow-screen date controls to avoid horizontal overflow.
- Updated the build footer to `v2.13.7` and service-worker cache from `strength-log-v44` to `strength-log-v45`. No workout records, storage schema, or export data formats were changed.

### Files
- `app.js` — compact Sets period selector, shared date controls, collapsible Trends export actions, and selector event handling.
- `style.css` — progression spacing, compact controls, trend-card density, and mobile date-field layout.
- `index.html` — updated footer build version.
- `sw.js` — incremented cache identifier to refresh changed assets.
- `CHANGELOG.md` — documented this proposed build and actual verification results.
- `IDEAS.md` — recorded completion and the remaining device-testing limitation.

### Test results
- `node --check app.js` — passed.
- `node --check exercise-presets.js` — passed.
- `manifest.json` JSON parsing — passed.
- Targeted source assertions for Sets period selection, Date Range / Apply, All, incremental loading, Trends period controls, export action IDs, mobile layout rules, footer version, and cache version — passed.
- ZIP integrity (`unzip -t`), exact top-level folder (`my-strength-log/`), required-file presence, absence of unexpected directories, and footer/changelog/ZIP version consistency — passed.
- Headless Chromium mobile screenshot attempt — timed out; visual rendering and browser interaction remain unverified.
- Browser interaction, visual rendering at mobile widths, date-filter behavior with live workout data, export interaction, and full workout-data regression — not verified.

---

## 2.13.6 — 2026-12-11 (Proposed — Not Approved)

### Changed
- Added universal progression-history controls for every exercise: the Sets tab initially shows the latest 12 workouts, `Next 12` progressively adds older workouts, `Date Range` filters by inclusive start/end dates, and `All` displays the full exercise history.
- Kept the three history controls on one compact horizontal row; `Next 12` is hidden when all records are already displayed or when another viewing mode is selected.
- Added the same Recent / Date Range / All period selection to Trends. Recent Trends use the latest 12 workouts; Date Range and All use every matching workout. Loading additional rows in Sets does not limit Trends calculations.
- Updated the build footer to `v2.13.6` and service-worker cache from `strength-log-v43` to `strength-log-v44`.

### Files
- `app.js` — shared progression period state, incremental Sets loading, inclusive date filtering, and synchronized Trends period selection.
- `style.css` — compact one-row progression controls and responsive date inputs.
- `index.html` — updated footer build version.
- `sw.js` — incremented cache identifier.
- `CHANGELOG.md` — documented this proposed build and actual verification results.

### Test results
- `node --check app.js` — passed.
- `node --check exercise-presets.js` — passed.
- `manifest.json` JSON parsing — passed.
- Targeted source assertions — passed for latest-12 default, incremental 12-record loading, inclusive date filtering, All mode, shared Trends filtering, independent Sets pagination, compact one-row controls, footer version, and service-worker cache version.
- ZIP integrity, exact top-level folder, required-file presence, and version/cache consistency — passed.
- Browser interaction, visual rendering at mobile widths, live date-filter behavior, and full workout-data regression — not verified.

---

## 2.13.5 — 2026-12-10 (Proposed — Not Approved)

### Changed
- Changed the History toolbar's Progression and Copy actions to compact, accessible icon controls so the exercise selector and actions fit in one horizontal row on narrow screens. Progression remains visible only when an individual exercise is selected.
- Made the History copy action selection-aware: All exercises copies every exercise's workout history; an individual selection copies only that exercise's history. The copied text identifies the scope and exercise, and the status message confirms what was copied.
- Reduced font size only for the three Backup & Data actions (Export JSON, Export CSV, Import JSON) so their labels fit their individual button areas. Other app typography is unchanged.
- Updated the build footer to `v2.13.5` and service-worker cache from `strength-log-v42` to `strength-log-v43`.

### Files
- `app.js` — filtered copy payload, explicit scope headings and confirmation messages, accessible icon actions, and conditional Progression control.
- `style.css` — compact single-row History icon controls and Backup & Data button-only font sizing.
- `index.html` — updated footer build version.
- `sw.js` — incremented cache identifier.
- `CHANGELOG.md` — documented this proposed build and actual verification results.
- `IDEAS.md` — recorded the completed History copy-scope and compact toolbar refinement.

### Test results
- `node --check app.js` — passed.
- `node --check exercise-presets.js` — passed.
- Targeted source assertions for filtered copy scope, conditional Progression, toolbar order/layout, accessible icon labels, Backup-only font sizing, footer version, and cache version — passed.
- Actual browser rendering, physical-device/mobile interaction, clipboard behavior in the deployed environment, and live workout-data regression — not verified.

---

## 2.13.4 — 2026-12-10 (Proposed — Not Approved)

### Changed
- Restored History and Settings control typography to the v2.13.1 baseline; retained the compact layout without reducing control text sizes.
- Rebuilt the History utilities as one flex toolbar: exercise selector, Copy all, and (only for an individually selected exercise) Progression. The selector flexes to preserve one horizontal row on narrow screens.
- Updated the build footer to `v2.13.4` and service-worker cache from `strength-log-v41` to `strength-log-v42`.

### Files
- `app.js` — explicit grouped History toolbar markup and selected-exercise Progression link.
- `style.css` — restored baseline font sizing and single-row responsive History toolbar; retained existing Settings and Delete Workout layout changes.
- `index.html` — updated footer build version.
- `sw.js` — incremented cache identifier.
- `CHANGELOG.md` — documented this proposed build and actual verification results.
- `IDEAS.md` — recorded the typography and History toolbar correction.

### Test results
- `node --check app.js` — passed.
- `node --check exercise-presets.js` — passed.
- `manifest.json` JSON parsing — passed.
- Targeted source assertions — passed for the grouped History controls, conditional Progression rendering, single-row flex layout, restored baseline font sizing, retained Copy all handler, footer version, and service-worker cache version.
- ZIP integrity, exact top-level folder, required-file presence, and project file-count comparison against the original v2.13.1 package — passed.
- Actual browser rendering, physical-device/mobile interaction, and live workout-data regression — not verified.

---

## 2.13.3 — 2026-12-10 (Proposed — Not Approved)

### Changed
- Restored an individual Delete button beside Hide/Show for each exercise in Settings and removed the separate Danger Zone card. Existing deletion confirmation and backup-before-delete behavior remain unchanged.
- Added the selected exercise's Progression link to the History toolbar alongside the exercise filter and Copy all control. The link appears only when an individual exercise is selected.
- Moved DELETE WORKOUT to the bottom of the workout edit page, after the timer section, so it appears below the timer controls.
- Updated the build footer to `v2.13.3` and service-worker cache from `strength-log-v40` to `strength-log-v41`.

### Files
- `app.js` — Settings exercise actions, History toolbar progression link, and workout deletion placement.
- `style.css` — compact three-control History toolbar, inline Hide/Delete actions, and bottom-positioned workout deletion button.
- `index.html` — updated footer build version.
- `sw.js` — incremented cache identifier.
- `CHANGELOG.md` — documented this proposed build and verification results.

### Test results
- `node --check app.js` — passed.
- Targeted source assertions — passed for inline Hide/Delete controls, removal of the Danger Zone section, selected-exercise Progression inside the History toolbar, and Delete Workout after the timer section; existing `data-d` deletion handler and typed confirmation remain present.
- ZIP integrity, exact single top-level folder (`my-strength-log/`), required-file presence, and preservation of all 13 project files — passed.
- Browser rendering, mobile interaction, and live workout-data regression — not verified.

---

## 2.13.2 — 2026-12-10 (Proposed — Not Approved)

### Changed
- Reworked the History toolbar so the exercise filter and full-history copy action share one compact horizontal row for every exercise count. Renamed the visible action to “Copy all” while retaining the complete AI-ready workout-history copy payload and existing filter navigation.
- Reorganized Settings with Backup & Data first, My Exercises second, compact Units and Theme preferences next, and individual exercise deletion controls in a Danger Zone at the bottom. Hide/Show remains beside each exercise.
- Preserved the existing per-exercise deletion flow, including typed DELETE confirmation for exercises with workout history and the download-backup-first option. No bulk-delete action, workout-data changes, storage migration, or export/import format changes were introduced.
- Added compact styling using the existing theme variables: existing blue for the primary JSON export, neutral secondary controls, and existing theme red for destructive actions.
- Updated the build footer to `v2.13.2` and service-worker cache from `strength-log-v39` to `strength-log-v40`.

### Files
- `app.js` — compact History toolbar and reorganized Settings markup/interaction placement.
- `style.css` — compact History controls, Backup actions, preference rows, exercise controls, and Danger Zone styling.
- `index.html` — updated footer build version.
- `sw.js` — incremented service-worker cache identifier.
- `CHANGELOG.md` — documented this proposed build and actual verification results.
- `IDEAS.md` — recorded the completed design refinement and accepted limitations.

### Test results
- `node --check app.js` — passed.
- `node --check exercise-presets.js` — passed.
- `manifest.json` JSON parsing — passed.
- Targeted source assertions — passed for the single-row History filter/copy controls, preserved full-history copy handler, Settings section order, Hide/Show controls, Danger Zone deletion placement, typed DELETE confirmation, backup-before-delete action, and JSON/CSV export plus JSON import handlers.
- Footer/changelog build version and service-worker cache consistency — passed.
- ZIP integrity, exact single top-level folder (`my-strength-log/`), required-file presence, and preservation of all 13 original project files — passed.
- Actual browser rendering, physical Android/mobile responsiveness, live IndexedDB workout-data regression, and real JSON/CSV export/import workflows — not verified in a running browser.

---

## 2.13.1 — 2026-12-10 (Proposed — Not Approved)

### Changed
- Corrected Trends mode selection for timed bodyweight exercises. Exercises identified as timed now receive dedicated time-based metrics instead of the weighted load/estimated-1RM/volume graphs that cannot evaluate timed sets.
- Added Longest Hold and Total Hold Duration metrics, with working-set Average RPE and Average RIR for timed exercises. Timed-set durations are calculated in seconds and displayed in seconds or mm:ss format.
- Retained Best Set Repetitions, Total Working Repetitions, Average RPE, and Average RIR for bodyweight repetition exercises; weighted exercise metrics remain unchanged.
- Included the descriptive set-tag summary and bodyweight set labeling for both bodyweight modes. PNG and Print/PDF export layouts use the selected mode's metrics and tag summary.
- Updated the build footer to `v2.13.1` and service-worker cache from `strength-log-v38` to `strength-log-v39`. No workout records or storage schema were changed.

### Files
- `app.js` — separated timed, bodyweight-repetition, and weighted Trends modes; added timed metrics and included timed/bodyweight summaries in details and exports.
- `index.html` — updated footer build version.
- `sw.js` — incremented service-worker cache identifier.
- `CHANGELOG.md` — documented this proposed correction and test results.
- `IDEAS.md` — documented timed exercise support and the remaining mixed-mode limitation.

### Test results
- `node --check app.js` — passed.
- `manifest.json` JSON parsing — passed.
- Targeted source assertions — passed for timed mode detection, longest/total hold metrics, RPE/RIR metrics, bodyweight repetition metrics, weighted metric retention, and non-weighted tag/export branches.
- ZIP integrity, exact project-root folder, required files, footer/changelog/cache version consistency — passed.
- Actual Android/browser rendering, real user-data validation, crosshair interaction, and physical PNG/Print-PDF output — not yet verified.

---

## 2.13.0 — 2026-12-09 (Proposed — Not Approved)

### Changed
- Added automatic Trends mode selection for exercises whose recorded working sets contain no positive external load. These bodyweight-only exercises now show Best Set Repetitions, Total Working Repetitions, Average Working-Set RPE, and Average Working-Set RIR instead of load, estimated 1RM, and weight-volume graphs.
- Added a Set Tag Summary for bodyweight-only exercises, counting recorded Execution, Effort, and Velocity tags over the selected date range. Tags remain descriptive categories and are not converted into arbitrary numerical scores.
- Updated selected-workout details to show “Bodyweight” instead of a zero external load for bodyweight-only exercises, and to include recorded set tags.
- Preserved weighted-exercise metrics and calculations. Existing date filters, crosshair selection, workout details/comments, and PNG/Print-PDF exports remain available; bodyweight exports include the four metrics and tag summary.
- No workout records, storage schema, or import/export data format were changed. Updated build footer to `v2.13.0` and service-worker cache from `strength-log-v37` to `strength-log-v38`.

### Files
- `app.js` — bodyweight-only detection, repetition/RPE/RIR metrics, tag summary, bodyweight detail formatting, and dynamic graph/export layout.
- `style.css` — compact tag-summary chip styling.
- `index.html` — updated build footer.
- `sw.js` — incremented cache identifier for the new build.
- `CHANGELOG.md` — documented this proposed build and verification results.
- `IDEAS.md` — recorded the completed bodyweight Trends feature and its detection limitation.

### Test results
- `node --check app.js` — passed.
- `manifest.json` JSON parsing — passed.
- Targeted source assertions — passed for weighted/bodyweight metric selection, working-set filtering, RPE/RIR averaging, tag counts, bodyweight detail labels, dynamic graph/export layout, and tag-summary inclusion in PNG/Print-PDF source generation.
- Browser interaction, real workout-data testing, Android display, and actual PNG/Print-PDF output — not yet verified.

---

## 2.12.11 — 2026-12-09 (Proposed — Not Approved)

### Changed
- Removed the repeated working-set and warm-up-set counts beneath each workout date in the Squat/Exercise Progression Sets table. Individual set cells and their warm-up/progression highlighting remain the source of this information.
- Reduced the sticky Date column width from 104px to 92px to reclaim horizontal space while keeping the date visible.
- Updated the displayed build version to `v2.12.11` and incremented the service-worker cache from `strength-log-v36` to `strength-log-v37` so the changed table assets are refreshed. No workout records, calculations, or storage schema were changed.

### Files
- `app.js` — removed the per-row working/warm-up count line from the progression table.
- `style.css` — narrowed the sticky Date column and removed the now-unused count-line styling.
- `index.html` — updated the footer build version.
- `sw.js` — incremented the service-worker cache identifier.
- `CHANGELOG.md` — documented this proposed build and test results.
- `IDEAS.md` — recorded the completed table-compactness improvement.

### Test results
- `node --check app.js` — passed.
- `manifest.json` JSON parsing — passed.
- Static assertion that progression rows contain only the date in the Date cell — passed.
- Static assertions for the 92px sticky Date column and removal of the unused count-line CSS — passed.
- Footer/changelog build version and service-worker cache consistency — passed.
- ZIP integrity, exact single top-level folder (`my-strength-log/`), required-file presence, and absence of temporary/system files — passed.

---

## 2.12.10 — 2026-12-08 (Proposed — Not Approved)

### Changed
- Fixed the Trends Print / PDF first-page layout by assigning the exported root SVG the `charts` class expected by the print stylesheet. The SVG now scales to the printable page width while preserving its aspect ratio.
- Kept the chart and its heading together where pagination permits, constrained the chart height for A4 portrait output, and retained the numerical appendix page break.
- Updated the displayed build version to `v2.12.10` and incremented the service-worker cache from `strength-log-v35` to `strength-log-v36` so the updated print code is refreshed.

### Files
- `app.js` — added the print stylesheet class to the exported SVG and added print sizing/page-break constraints.
- `index.html` — updated the footer build version.
- `sw.js` — incremented the cache identifier.
- `CHANGELOG.md` — documented this proposed build and verification results.
- `IDEAS.md` — recorded the completed print-layout correction.

### Test results
- `node --check app.js` — passed.
- `manifest.json` JSON parsing — passed.
- Static assertions for the SVG class, print width/height constraints, chart page-break handling, retained appendix page break, and version/cache consistency — passed.
- ZIP integrity, exact single top-level folder (`my-strength-log/`), required project files, and absence of temporary directories — passed.
- Actual browser print preview, page count, physical printer output, and Android print behavior — not performed; remain unverified.

---

## 2.12.9 — 2026-12-08 (Proposed — Not Approved)

### Changed
- Restored continuous finger-drag crosshair selection on Trends graphs while separating horizontal graph interaction from vertical page scrolling. Horizontal drags follow the nearest workout point; vertical gestures are left to native page scrolling; diagonal gestures use the dominant direction.
- Made point selection easier: tapping anywhere within a graph selects the nearest workout point, rather than requiring a precise tap on a small dot. Workout details and comments update as the crosshair moves, without rebuilding the graph on every pointer movement. Keyboard point selection remains available.
- Preserved existing trend calculations, date filtering, workout records, selected-workout details, and PNG/Print-PDF export logic. No workout data or storage schema changes.
- Updated the build footer to `v2.12.9` and incremented the service-worker cache from `strength-log-v34` to `strength-log-v35` to refresh the changed assets.

### Files
- `app.js` — added axis-aware pointer gesture handling, nearest-point selection, live crosshair/detail updates, and easier graph tap selection.
- `style.css` — retained vertical native touch scrolling while preventing text selection on the graph.
- `index.html` — updated the displayed build version.
- `sw.js` — incremented the cache identifier.
- `CHANGELOG.md` — documented this proposed build and actual test results.
- `IDEAS.md` — updated development status and recorded the accepted interaction behavior.

### Test results
- `node --check app.js` — passed.
- `manifest.json` JSON parsing — passed.
- Static interaction assertions (axis-aware pointer handling, horizontal drag selection, native vertical scrolling, nearest-point tap selection, live crosshair/details, keyboard support) — passed.
- ZIP integrity, exact single top-level folder (`my-strength-log/`), required files, footer/changelog/ZIP version consistency, and service-worker cache consistency — passed.
- Browser interaction, real workout-data behavior, responsive/mobile scrolling, and physical Android testing — not performed; remain unverified.

---

## 2.12.8 — 2026-12-08 (Proposed — Not Approved)

### Changed
- Corrected Trends graph interaction so vertical page scrolling no longer selects graph points: removed pointer-move selection and retained deliberate tap/click and keyboard selection. The selected point still displays the crosshair and workout details.
- Kept the crosshair and point-selection workflow. Workout comments now remain collapsed behind a deliberate “View workout comment” disclosure inside the selected workout details.
- Updated the build footer to `v2.12.8` and incremented the service-worker cache from `strength-log-v33` to `strength-log-v34` so the changed app assets are refreshed. No workout data or storage schema changes.

### Files
- `app.js` — removed pointer-move point selection; retained click/keyboard selection; made workout comments collapsible.
- `index.html` — updated build footer.
- `sw.js` — incremented cache identifier.
- `CHANGELOG.md` — documented this proposed build and actual verification results.
- `IDEAS.md` — recorded the completed Trends interaction correction and its verification status.

### Test results
- `node --check app.js` — passed.
- `manifest.json` JSON validation — passed.
- Static assertions for retained crosshair markup, click/keyboard selection, absence of pointer-move selection, collapsed comment disclosure, footer/changelog/cache version consistency — passed.
- ZIP integrity, exact single top-level folder (`my-strength-log/`), required project files, and version consistency — pending package validation.
- Browser interaction, real workout-data behavior, responsive/mobile scrolling, and physical Android testing — not performed; remain unverified.

---

## 2.12.7 — 2026-12-08 (Proposed — Not Approved)

### Changed
- Redesigned the Sets progression table while retaining its compact table format: the Date column remains fixed during horizontal scrolling, set columns remain horizontally scrollable, and the latest 12 workouts display newest first.
- Removed repeated warm-up labels from individual cells. Warm-up set values are orange, working-set improvement highlighting remains blue, and a compact legend explains the visual indicators.
- Improved table readability with alternating row backgrounds, clearer row metadata, consistent spacing, and sticky column/header styling.
- Added working-set progression indicators when a set is heavier than the corresponding set in the previous workout and has at least as many repetitions. The highest recorded working-set load is marked with a star as a personal-best load.
- Added a compact latest-versus-previous-workout comparison below the table, including set-by-set load/repetition values and changes where comparable.
- Preserved workout records and the existing storage schema. Updated footer to `v2.12.7` and service-worker cache from `strength-log-v32` to `strength-log-v33`.

### Files
- `app.js` — newest-first progression table, fixed-date table markup, warm-up/progression/personal-best indicators, and latest-versus-previous comparison.
- `style.css` — sticky table column/header, horizontal scrolling, row styling, legend, and compact comparison layout.
- `index.html` — updated build footer to `v2.12.7`.
- `sw.js` — incremented cache identifier to `strength-log-v33`.
- `CHANGELOG.md` — documented this proposed build and actual verification results.
- `IDEAS.md` — updated current development status and recorded the completed progression-table improvements for this proposed build.

### Test results
- `node --check app.js` — passed.
- `manifest.json` JSON validation — passed.
- Static assertions for newest-first display, fixed Date column, horizontal scrolling, warm-up color/legend, progression and personal-best indicators, previous-workout comparison, footer/cache/changelog version consistency — passed.
- ZIP integrity, exact single top-level folder (`my-strength-log/`), 12 required project files, no unexpected directories, and footer/changelog/ZIP/cache version consistency — passed.
- Browser visual/responsive testing and interaction with real workout records — not performed; a headless Chromium launch timed out. Physical Android testing — not performed. These remain unverified.

---

## 2.12.6 — 2026-12-08 (Proposed — Not Approved)

### Changed
- Improved Trends exports for short and long date ranges. PNG graphs retain every workout data point and line, while numerical labels adapt to density: all points are labeled when there are 12 or fewer workouts; longer periods label the first and latest workouts, the latest workout in each month, and the highest value while retaining every point in the plotted trend.
- Added explicit Workout Date X-axis labels and metric-specific Y-axis labels to exported graphs.
- Expanded the PDF/print report with a complete numerical data appendix for each of the three metrics. Every eligible workout in the selected period is listed with its exact date and calculated value; tables continue across pages as needed. PNG remains a clean graph-only image with adaptive value labels.
- Preserved interactive point selection in the app and all underlying workout records/calculations. No workout data or storage schema changes. Updated footer to `v2.12.6` and service-worker cache from `strength-log-v31` to `strength-log-v32`.

### Files
- `app.js` — adaptive export labels, axis titles, full PDF data appendix, and long-image sizing.
- `index.html` — updated build footer.
- `sw.js` — incremented cache identifier.
- `CHANGELOG.md` — documented this proposed build and verification.
- `IDEAS.md` — updated development status and export design.

### Test results
- `node --check app.js` — passed.
- `manifest.json` JSON validation — passed.
- Static assertions for adaptive label threshold, first/latest/monthly/high-value labels, preservation of every plotted point, X/Y axis titles, all-workout PDF appendix, PNG export, selected-range data sourcing, footer/changelog/cache version consistency, and IDEAS status — passed.
- ZIP integrity, exact top-level folder, required project files, and version consistency — passed.
- Browser PNG rendering, multi-page print/PDF pagination, and physical Android device behavior — not performed; remain unverified.

---

## 2.12.5 — 2026-12-08 (Proposed — Not Approved)

### Changed
- Corrected the combined Trends export layout used by both Save Image and Print / PDF. Each of the three metrics now occupies a dedicated fixed-height section with separate title, description, unit, and graph viewport; the exercise/range/date heading is separated from the first graph heading.
- Exported chart SVGs now remove invisible interactive point-hit circles and interaction-only attributes before embedding. This prevents the enlarged hit areas from appearing as opaque black blobs in exported PNG/PDF output while retaining the visible data points, lines, axes, gridlines, crosshair, and date labels.
- Improved print-page sizing and print-color handling so the combined report is constrained to an A4 portrait page.
- Updated footer to `v2.12.5` and service-worker cache from `strength-log-v30` to `strength-log-v31`. No workout data or storage schema changes.

### Files
- `app.js` — rebuilt shared SVG export layout and removed interactive hit targets from exported charts; adjusted print stylesheet.
- `index.html` — updated build footer.
- `sw.js` — incremented cache identifier.
- `CHANGELOG.md` — documented this proposed build and verification.
- `IDEAS.md` — updated development status and export correction notes.

### Test results
- `node --check app.js` — passed.
- Static assertions for fixed export dimensions, three separate graph sections, removal of `.point-hit` elements, date/title separation, selected-range labeling, PNG/PDF shared export markup, and print page sizing — passed.
- Manifest JSON validation, ZIP integrity, exact top-level folder, required-file presence, and footer/changelog/cache version consistency — passed.
- Android Chrome PNG download, Android print dialog/PDF output, and physical device rendering — not performed; these remain unverified.

---

## 2.12.4 — 2026-12-07 (Proposed — Not Approved)

### Changed
- Added **Save Image** to Squat/Exercise Progression → Trends. It creates one combined PNG containing the exercise name, selected time range, export date, and all three trend graphs with their metric titles, descriptions, units, and date-axis labels. It downloads through the browser's normal file-download flow (typically the phone's Downloads folder; the browser/device may ask where to save).
- Added **Print / PDF** to Trends. It opens a clean print view containing only the three graphs and their labels; the user can select a printer or choose Save as PDF and select the destination in the system print dialog.
- Export output intentionally excludes workout details, comments, and full history; those remain available through the separate History → Copy full Workout history for AI analysis action. The export uses the currently selected 1M, 3M, 6M, or All range and existing graph calculations.
- Updated footer to `v2.12.4` and service-worker cache from `strength-log-v29` to `strength-log-v30`. No workout data or storage schema changes.

### Files
- `app.js` — added combined graph export rendering, PNG download, and print/PDF view.
- `style.css` — added responsive placement for export actions.
- `index.html` — updated build footer.
- `sw.js` — incremented cache identifier.
- `CHANGELOG.md` — documented this proposed build and verification.
- `IDEAS.md` — updated development status and recorded the completed export design.

### Test results
- `node --check app.js` — passed.
- Static assertions for both export controls, selected-range binding, all three metric cards, PNG generation, print view, filenames, and exclusion of workout-history content — passed.
- Manifest JSON validation, ZIP integrity, exact top-level folder, required-file presence, and version/cache consistency — passed.
- Actual browser PNG rendering/download, Android download destination behavior, print dialog/PDF generation, and physical device testing — not performed; these remain unverified.

---

## 2.12.3 — 2026-12-07 (Proposed — Not Approved)

### Changed
- Updated the per-set Effort / Tags button to display **Warm-up** when a set is classified as warm-up, instead of the generic tag count.
- Standardized set-line formatting in workout history and previous-workout details as `weight × reps — classification/details`. Warm-up sets now end with `— Warm-up` rather than receiving a prefix and showing `No effort details`.
- Replaced the empty-details wording `No effort details` with `No tags` for sets without RPE, RIR, or tags. Warm-up classification takes priority over RPE/RIR/tags in the set-line display.
- Updated the footer to `v2.12.3` and incremented the service-worker cache from `strength-log-v28` to `strength-log-v29`. No workout data schema or stored records were changed.

### Files
- `app.js` — updated set-detail button text and centralized set classification/details formatting for history and previous-workout lines, including legacy Warm-up tag recognition.
- `index.html` — updated footer to `v2.12.3`.
- `sw.js` — incremented cache identifier to `strength-log-v29`.
- `CHANGELOG.md` — recorded this proposed patch and test results.
- `IDEAS.md` — updated current development status and documented the history display behavior.

### Test results
- `node --check app.js` — passed.
- Targeted source assertions for Warm-up button label, Warm-up-first history formatting, `No tags` fallback, legacy Warm-up tag recognition, and version/cache consistency — passed.
- Manifest JSON validation, ZIP integrity, exact top-level folder, required-file presence, and package version consistency — passed.
- Browser rendering, live workout editing, and physical Android/touch testing — not performed; these remain unverified.

---

## 2.12.2 — 2026-12-07 (Proposed — Not Approved)

### Changed
- Redesigned the per-set details panel: moved Warm-up to a separate prominent control above the tags and placed RPE and RIR side by side to reduce vertical space.
- Selecting Warm-up now disables and visually mutes Execution, Effort, and Velocity tags. RPE and RIR remain available for warm-up sets. Unchecking Warm-up re-enables the tag controls.
- RIR remains available as whole-number values 0–4; RPE remains whole-number values 6–10. Existing saved Warm-up flags and legacy Warm-up tag values remain readable; saved workout data structure is unchanged.
- Updated the app footer to `v2.12.2` and incremented the service-worker cache from `strength-log-v27` to `strength-log-v28` so the revised interface is refreshed.

### Files
- `app.js` — separated Warm-up from tag categories, added disabled-state behavior and preserved legacy warm-up compatibility; arranged RPE/RIR controls in paired fields.
- `style.css` — added compact paired-field styling, prominent Warm-up control, and muted/disabled tag styling.
- `index.html` — updated footer to `v2.12.2`.
- `sw.js` — incremented cache identifier to `strength-log-v28`.
- `CHANGELOG.md` — recorded this proposed build and test results.
- `IDEAS.md` — updated current development status and Phase 1 design decisions.

### Test results
- `node --check app.js` — passed.
- Targeted source assertions — passed for separate Warm-up placement, disabling of all three tag groups while Warm-up is selected, continued RPE/RIR availability, RPE 6–10, RIR 0–4, legacy Warm-up compatibility, and footer/cache version alignment.
- Manifest JSON validation, ZIP integrity, exact top-level folder, required-file presence, and package version consistency — passed.
- Browser interaction, actual visual rendering, and physical Android/touch testing — not performed; these remain unverified.

---

## 2.12.1 — 2026-12-07 (Proposed — Not Approved)

### Changed
- Moved Warm-up designation into the existing Effort / Tags → Add details panel as a Warm-up tag; removed the separate checkbox below each set. Warm-up can coexist with Easy, Medium, or Hard because it classifies the set rather than its effort. Existing saved warm-up flags are displayed as the tag when editing and remain backward-compatible.
- Added an information (i) control at the upper-right of each Trends graph. Each explanation covers what the metric shows, its calculation, how to use it in training, and its limitations.
- Incremented the service-worker cache from `strength-log-v26` to `strength-log-v27` and updated the footer to `v2.12.1`.

### Files
- `app.js` — moved warm-up into the tag workflow, retained warm-up persistence/import compatibility, and added per-metric information content and dialog behavior.
- `style.css` — removed the separate warm-up row styling and added metric-information control/dialog styling.
- `index.html` — updated footer to `v2.12.1`.
- `sw.js` — incremented cache identifier to `strength-log-v27`.
- `CHANGELOG.md` — recorded this proposed patch and test results.
- `IDEAS.md` — updated Phase 1 status and design decisions.

### Test results
- `node --check app.js` — passed.
- Static feature assertions for tag placement, independent Warm-up classification, legacy warm-up flag compatibility, per-graph information content, footer/cache/changelog consistency — passed. Formula spot checks for top set load, Epley estimated 1RM, and working-set volume — passed.
- Browser interaction and physical Android testing — not performed; visual rendering, dialog interaction, touch behavior, and service-worker refresh remain unverified.

---

## 2.12.0 — 2026-12-07 (Proposed — Not Approved)

### Added
- Added Sets and Trends views to exercise progression, with a shared 1M / 3M / 6M / All time-range selector.
- Added Top Set Load, Estimated 1RM (Epley, working sets of 1–10 reps), and Total Training Volume graphs. Warm-up and timed sets are excluded from these weight-based metrics.
- Added selectable graph points, a vertical crosshair, compact workout details, and comment markers that reveal original workout comments only when present.
- Added an optional per-set Warm-up designation. New and historical sets default to Working unless explicitly marked; the flag is optional and backward-compatible.
- Kept RPE restricted to whole numbers 6–10, retaining RIR and the existing seven tags; improved workout-entry spacing, mobile keyboard hints, and Enter-key navigation between set fields.
- Updated the app footer to the actual build version and incremented the service-worker cache from `strength-log-v25` to `strength-log-v26`.

### Files
- `app.js` — added warm-up persistence/import compatibility and progression/trends rendering and interaction.
- `style.css` — added warm-up control and responsive graph/detail styling.
- `app.js` — added Enter-key progression between weight/repetition fields.
- `index.html` — updated footer to `v2.12.0` only.
- `sw.js` — incremented cache identifier to `strength-log-v26`.
- `CHANGELOG.md` — documented this proposed build and validation results.
- `IDEAS.md` — update completion status after tests/review; no existing ideas removed.

### Test results
- `node --check app.js` — passed.
- Static feature assertions — passed for Sets/Trends views, all three metric definitions, time-range controls, crosshair/point interaction, comment markers, compact details, per-set warm-up persistence, import compatibility, and whole-number RPE validation.
- Backward-compatibility checks — passed by inspection: legacy sets without a `warmup` property continue to be treated as working sets; no IndexedDB schema/version migration was introduced.
- Footer/version, manifest JSON, service-worker cache increment, ZIP integrity, exact project root, required files, and exclusion of temporary directories — validated during packaging.
- Automated browser interaction could not run because the browser environment blocked local app navigation. Physical Android/PWA behavior, graph touch interaction, and installed-app cache refresh remain unverified.

---

## Documentation update — 2026-12-06 (no application version change)

### Changed
- Added a current development status section to `IDEAS.md`, identifying v2.11.0 as the approved baseline and v2.12.0 as rejected.
- Added the three-phase proposed roadmap and recorded items discussed after the v2.11.0 baseline, including progression/trend concepts and implementation constraints.
- Preserved the existing ideas, IDs, suggested build order, and prior changelog history.

### Files
- `IDEAS.md` — added project status, planning roadmap, and post-v2.11.0 discussion record.
- `CHANGELOG.md` — documented this documentation-only update.

### Test results
- Source preservation check — passed; original `IDEAS.md` content retained with the new section inserted near the top.
- Required status/roadmap terms and post-v2.11.0 discussion items — passed text assertions.
- Application code and behavior — not changed or tested.
- Browser/device behavior — not tested; no application build was created.

---

## 2.11.0 — 2026-12-02 (approved stable release)

### Release approval
- User approved v2.11.0 as the current stable release.
- The approved application footer displays `v2.11.0` only, with no proposed/beta/test label.
- The service-worker cache remains `strength-log-v25`; no application asset or runtime code changed as part of this approval.

### Files
- `CHANGELOG.md` — recorded approval and stable-release status.
- `IDEAS.md` — marked the individual exercise screen redesign (#28) as completed in v2.11.0; retained the future Strength Standards idea (#29).

### Test results
- `node --check app.js` — passed.
- Footer/version consistency, manifest identity, and service-worker cache checks — passed.
- ZIP integrity, exact single `my-strength-log/` root, and required-file inventory — passed.
- Browser rendering, installed-PWA update, and physical-device behavior — not re-tested as part of this approval-only update.

---

## Documentation update — 2026-12-02 (no application version change)

### Added
- Added idea #29, Strength standards and estimated training-load calculator, to `IDEAS.md` for future consideration. The entry records the requested exercise selection, estimated 1RM, repetition-specific load estimates, sourced strength comparisons, data-safety considerations, and the unresolved “5 sets / 8 sets” wording.

### Files
- `IDEAS.md` — appended idea #29; all existing ideas preserved.
- `CHANGELOG.md` — documented this planning-only update.

### Test results
- Documentation presence and preservation checks — passed; idea #29 is present and existing ideas #28 and earlier entries are retained.
- Application code and behavior — not changed or retested.
- ZIP integrity and package structure — passed; exactly one `my-strength-log/` root and all 12 required project files are present.

---

## 2.11.0 — 2026-11-26 (approved stable release)

### Correction
- Corrected the application footer to display only `v2.11.0`, following the established version-display convention. Release approval status remains documented here, not in the application UI.
- Incremented the service-worker cache identifier from `strength-log-v24` to `strength-log-v25` so installed PWAs request the corrected footer.

### Files
- `index.html` — removed the unapproved `PROPOSED` label; footer now displays the version number only.
- `sw.js` — incremented the cache identifier to `strength-log-v25`.
- `CHANGELOG.md` — documented this correction and actual validation results.

### Test results
- `node --check app.js` — passed.
- Footer text and service-worker cache assertions — passed. ZIP integrity, exact top-level folder, and required-file inventory — passed.
- Browser rendering and installed-PWA cache refresh — not verified in this environment.

---

## 2.11.0 — 2026-11-26 (approved stable release)

### Correction
- Updated the application footer to display `v2.11.0 · PROPOSED`, so the test build identifies its proposed version without presenting it as an approved stable release.
- Incremented the service-worker cache identifier from `strength-log-v23` to `strength-log-v24` so installed PWAs request the corrected footer.

### Files
- `index.html` — corrected the footer version label to `v2.11.0 · PROPOSED`.
- `sw.js` — incremented the cache identifier to `strength-log-v24`.
- `CHANGELOG.md` — documented this correction and its validation results.

### Test results
- `node --check app.js` — passed.
- Footer label, cache identifier, exact project root, required-file inventory, and ZIP integrity checks — passed.
- Browser rendering and installed-PWA cache refresh — not verified in this environment.

---

## 2.11.0 — 2026-11-25 (approved stable release)

### Changed
- Made the previous-workout panel collapsible with a compact date, set-count, and first-set summary; all previous sets and the Copy Previous Workout action remain available when expanded.
- Reorganized set-entry column proportions to give weight and details controls more usable space on narrow phones.
- Made the workout comment an optional collapsible panel that opens automatically when an existing comment is present.
- Made the rest timer collapsible while retaining all presets, custom duration, Start/Pause/Reset, Sound, Vibrate, and the persistent running-timer bar. The collapsed summary continues to display the timer state and remaining time.
- Added a sticky Save Workout area; it moves above the persistent timer bar while the timer is active.

### Files
- `app.js` — updated exercise form disclosures, previous-workout summary, timer summary, and save-button wrapper; no workout schema or calculation changes.
- `style.css` — added compact disclosure, improved set-grid sizing, and sticky save-area styles.
- `sw.js` — incremented cache identifier from `strength-log-v22` to `strength-log-v23`.
- `CHANGELOG.md` — added this proposed release entry; previous history retained.

### Test results
- `node --check app.js` — passed.
- Source assertions for collapsible previous workout/comment/timer, preserved Copy Previous Workout and timer controls, live collapsed timer summary, and sticky save placement — passed.
- Workout data/schema references and existing save/copy handlers remain present — passed static regression assertions.
- ZIP integrity, exact `my-strength-log/` root, required-file inventory, approved footer version, proposed changelog version, manifest branding, and service-worker cache consistency — passed.
- Browser rendering, keyboard interaction, physical-phone layout, installed-PWA cache refresh, and real-device timer behavior — not verified in this environment.

### Release status
- Proposed v2.11.0 only. The approved application footer remains v2.10.0 pending user approval.

---

## 2.10.0 — 2026-11-25

### Added
- Reworked the home dashboard into a two-column exercise grid, preserving the configured exercise order and left-aligning an incomplete final row.
- Placed Add, History, and Settings together in a compact three-column action row beneath the exercise grid.
- Kept the existing dark theme, blue exercise-button treatment, branding, and exercise navigation. The no-exercises state retains its quick-pick suggestions and now uses the same compact action row.
- Added responsive sizing for narrow phone screens; no search or filter controls were introduced.

### Files
- `app.js` — updated the home dashboard markup; exercise ordering, workout routes, quick-pick behavior, and stored workout data logic remain unchanged.
- `style.css` — added dashboard grid, compact action-row, and narrow-screen styles.
- `index.html` — updated the displayed application version to v2.10.0.
- `sw.js` — incremented the cache identifier from `strength-log-v21` to `strength-log-v22`.
- `CHANGELOG.md` — added this entry; previous history retained.
- `IDEAS.md` — recorded the completed dashboard improvement.

### User acceptance
- User approved v2.10.0 as the official stable version on 2026-11-25.

### Test results
- `node --check app.js` — passed.
- Dashboard source assertions (two-column exercise grid, three-column action row, configured exercise ordering, and Add/History/Settings navigation) — passed.
- ZIP integrity, exact `my-strength-log/` project root, required-file inventory, footer/changelog version consistency, manifest branding, and service-worker cache consistency — passed.
- Browser rendering, interactive navigation on a physical phone, and installed-PWA cache refresh — not verified in this environment.

## 2.9.1 — 2026-11-22

### Fixed
- Corrected the in-app product heading and browser/PWA application name from **KERO PERFORMANCE** to **KEROCARE PERFORMANCE**, aligning the Performance division with the KeroCare parent brand.
- Kept the installed home-screen short name **Kero** and the tagline **STRENGTH · FITNESS · SCIENCE**.
- Reduced the complete white K + swoosh artwork to 80% of its previous dimensions and centered it on the original blue background (#1D4ED8), adding internal clearance to reduce clipping by rounded launcher masks.
- Incremented the service-worker cache from `strength-log-v20` to `strength-log-v21` so installed apps request the corrected branding assets.

### Files
- `app.js` — in-app heading updated to KEROCARE PERFORMANCE.
- `index.html` — browser title and footer version updated to v2.9.1.
- `manifest.json` — full app name updated to KEROCARE PERFORMANCE; short name remains Kero.
- `icon.svg`, `icon-192.png`, `icon-512.png` — centered and reduced the white K + swoosh artwork; retained the original blue background.
- `sw.js` — cache identifier incremented to `strength-log-v21`.
- `IDEAS.md` — updated completed branding item #26 to reflect KeroCare Performance and v2.9.1.
- `CHANGELOG.md` — added this entry; all previous history retained.

### User acceptance
- User tested the proposed v2.9.1 build and approved it as the official stable version on 2026-11-22.
- The user's device-level acceptance is recorded; the specific manual test cases performed were not itemized.

### Test results
- `node --check app.js` — passed (verified during package validation).
- Manifest JSON parsing, branding/version assertions, icon dimensions/color/padding checks, ZIP integrity, and package structure — passed (verified during package validation).
- Browser rendering, installed-PWA update, and physical Android/iOS launcher-mask behavior — not verified in this environment.

## 2.9.0 — 2026-11-21

### Changed
- Rebranded the application as **KERO PERFORMANCE** with the in-app tagline **STRENGTH · FITNESS · SCIENCE**.
- Set the installed home-screen app name to **Kero**.
- Replaced the original barbell icon with the K + performance-swoosh concept; sampled the exact background blue from the approved v2.8.0 icon (#1D4ED8). Existing workout functionality/data model preserved.
- Incremented the service-worker cache from `strength-log-v18` to `strength-log-v20` so installed apps can fetch the updated branding assets.

### Files
- `index.html` — browser title changed to KERO PERFORMANCE; footer updated to v2.9.0.
- `manifest.json` — application name, short name, and description updated.
- `app.js` — home-screen heading and tagline updated.
- `style.css` — minimal typography styling for the heading and tagline.
- `icon.svg`, `icon-192.png`, `icon-512.png` — updated K + swoosh app icon in original v2.8.0 blue (#1D4ED8).
- `sw.js` — cache identifier incremented to `strength-log-v20` for the updated branding and icon assets.
- `IDEAS.md` — recorded the completed branding decision.
- `CHANGELOG.md` — added this entry; all previous history retained.

### Test results
- `node --check app.js` — passed.
- Manifest JSON parse and branding assertions — passed.
- ZIP integrity, exact `my-strength-log/` root, 12-file inventory, version, cache, icon dimensions, and exact original blue (#1D4ED8) checks — passed.
- Browser rendering, installed-PWA update, and physical Android/iOS home-screen label behavior — not verified in this environment.

## 2.8.0 — 2026-11-18

### Changed
- Organized the existing seven per-set tags into three categories: Execution (Good / Form issue), Effort (Easy / Medium / Hard), and Velocity (Fast / Slow).
- Each category is optional and permits at most one newly selected tag. Selections across categories can be combined, such as Good + Hard + Slow.
- Kept RPE as whole numbers 6–10 and RIR as whole numbers 0–4, independently optional. No automatic conversion or validation relationship was added between them.
- Preserved the four-set grid, compact set summary, existing workout data model, and legacy performance compatibility.
- Standardized the ZIP structure to one top-level `my-strength-log/` folder and the release filename convention.

### Files
- `app.js` — grouped tag options and enforced one selection per category when a new choice is made; retained existing RPE/RIR validation and saved tag values.
- `style.css` — compact grouped tag layout in the set-effort modal.
- `index.html` — footer updated to v2.8.0.
- `sw.js` — cache identifier incremented from `strength-log-v17` to `strength-log-v18`.
- `IDEAS.md` — documented the finalized categorized-tag behavior and completion version.
- `CHANGELOG.md` — added this entry; previous history retained.

### Test results
- `node --check app.js` — passed.
- Targeted source assertions — passed for RPE 6–10, RIR 0–4, the three tag categories, category-exclusive selection handling, and retention of the four-set grid.
- Package checks — passed: ZIP integrity, exactly one top-level `my-strength-log/` folder, 12 expected project files, no nested or temporary directories, and matching footer/changelog/ZIP versions.
- Headless Chromium smoke test — attempted but timed out in this environment; modal rendering and interactive selection remain unverified in a browser and on physical devices.

## 2.7.3 — 2026-11-14

### Fixed
- Corrected the app footer to display v2.7.3, matching the delivered build and changelog. The previous v2.7.2 package incorrectly retained v2.7.1 in the footer.
- Incremented the service-worker cache identifier so installed PWAs fetch the corrected footer instead of reusing the prior cached HTML.

### Files
- `index.html` — footer version updated to v2.7.3.
- `sw.js` — cache identifier incremented from `strength-log-v16` to `strength-log-v17`.
- `IDEAS.md` — completion version for the RPE/RIR/tags and full-history-copy feature aligned with v2.7.2; latest update noted.
- `CHANGELOG.md` — documented this patch; all previous entries retained.

### Test results
- `node --check app.js` — passed.
- Targeted assertions for footer version, changelog version, and service-worker cache identifier — passed.
- ZIP integrity test — passed.
- Browser deployment and installed-PWA cache refresh — not verified in this environment; verify after uploading the ZIP.

## 2.7.2 — 2026-11-14

### Changed
- Generalized the successful copy confirmation on the History screen. It no longer names ChatGPT and instead tells the user the copied history can be pasted into any tool or app for review and analysis.

### Files
- `app.js` — replaced the ChatGPT-specific clipboard success message with platform-neutral wording.
- `IDEAS.md` — documented the completed wording refinement under #3.
- `CHANGELOG.md` — documented this patch; previous entries retained.

### Test results
- `node --check app.js` passed.
- Targeted assertion confirmed the old ChatGPT-specific message is absent and the general message is present.
- ZIP integrity check passed.
- Interactive clipboard behavior remains unverified on physical devices.

## 2.7.1 — 2026-11-14

### Changed
- Corrected the delivered RPE/RIR/tags and AI-history build version from v2.7.0 to v2.7.1, as requested. No workout-entry or history behavior was changed in this patch.
- Updated the service-worker cache identifier to `strength-log-v16` so browsers fetch the corrected build assets.

### Files
- `index.html` — footer now displays v2.7.1.
- `sw.js` — cache identifier incremented from `strength-log-v15` to `strength-log-v16`.
- `IDEAS.md` — #3 completion version aligned with the corrected delivered build.
- `CHANGELOG.md` — documented this patch; previous entries retained.

### Test results
- Pending validation for this patch build.

## 2.7.0 — 2026-11-14

### Added / updated
- Added per-set optional RPE (whole numbers 6–10), RIR (whole numbers 0–4), and independently selectable tags: Good, Easy, Medium, Hard, Fast, Slow, and Form issue. Either effort measure may be left blank; no automatic RPE/RIR conversion is performed.
- Kept the existing four-set workout grid and replaced long inline tag text with a compact per-set summary showing RPE, RIR, and tag count. Full details remain available in the per-set modal.
- Added **Copy Full Workout History for AI** to the History screen. It copies every workout, regardless of the active exercise filter, with dates, exercise names, each set's weight and reps/time, RPE, RIR, complete tag names, and workout comments.
- Preserved legacy `performance` values as readable tag details when older records do not contain the new `tags` array. JSON backup/import and CSV export retain the new fields.
- App footer remains v2.7.0; service-worker cache remains `strength-log-v15`.

### Files
- `app.js` — whole-number RPE validation, compact per-set summary, complete-history text generation and clipboard action, legacy compatibility.
- `style.css` — prevent long effort summaries from wrapping in the set grid.
- `IDEAS.md` — mark #3 complete and record the final design and accepted limitations.
- `CHANGELOG.md` — document this build.

### Test results
- `node --check app.js` passed.
- Targeted source assertions passed for whole-number RPE options and validation, RIR validation, compact tag-count summary, all-history export fields, legacy Performance fallback, and history-copy button wiring.
- ZIP integrity check passed.
- Interactive browser and physical Android/iPhone clipboard behavior remain unverified.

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

### #3 Per-set effort tracking (RIR and tags)
- **Status:** Idea
- **Suggested version type:** MINOR
- Track RIR (reps in reserve) for each set.
- Keep per-set feel tags: easy / medium / hard, fast / slow, form issues.
- **Notes for discussion:**
  - RIR and easy/medium/hard overlap. Keep both, or make RIR the main field with a label shortcut?
  - Add as new optional fields on each set. Old sets show them blank.
  - Use one-tap buttons so saving a set stays fast. All fields optional.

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

### #3 RPE, RIR, and multi-select set tags
- **Status:** Done in 2.7.0
- **Suggested version type:** MINOR
- Replaced the single-choice Performance input with per-set optional RPE, RIR, and independently selectable tags.
- RPE accepts 6–10 in 0.5 increments; RIR accepts 0–4 as whole numbers. Either measure may be left blank or entered independently. The app does not automatically derive one from the other.
- Tags: Good, Easy, Medium, Hard, Fast, Slow, and Form issue. Multiple tags may be selected for one set.
- The four-set grid remains in place; effort details open in a compact modal for the selected set.
- Existing workouts remain readable: legacy `performance` values are surfaced as tags when no tag array exists. New records retain a legacy performance field for compatibility, while JSON backup/import carries the new fields.
- Accepted limitations: RPE/RIR consistency is not automatically enforced; users may record both even if they do not numerically correspond. The current CSV export includes the new fields, but importing CSV is not supported.

