# Automated Accessibility Pre-Scan Summary (`before`)

> **IMPORTANT:** Automated Technical Pre-Scan Indicator (Not Legal Advice / Not a Certification). Automated DOM and keyboard-sweep checks typically detect ~30–40% of WCAG 2.1 Level AA issues and cannot prove conformance on their own — even a 0-violation automated scan requires manual screen-reader (NVDA/JAWS/VoiceOver), full interactive keyboard, semantic alt-text, and human review. Under US ADA Title II (28 CFR Part 35, Subpart H), the legally mandated technical standard is WCAG 2.1 Level AA (compliance deadlines: April 26, 2027 for entities >=50k population & public universities; April 26, 2028 for <50k). WCAG 2.2 Level AA items are reported separately as informational advisories only. VPAT 2.5Rev / ACR is a self-disclosure template (never a certification) with unverified criteria left as "Not Evaluated (Requires Manual Verification)".

- **Generated:** 2026-12-31T04:31:26.649Z
- **Viewport:** 1440×900 (Desktop)
- **Primary Rule Tags (ADA Title II Baseline):** `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`
- **Advisory Rule Tags (Informational Only):** `wcag22aa`
- **Browser:** Chromium 159.0.8154.6 (`/opt/ms-playwright/chromium-1255/chrome-linux64/chrome`)

## Aggregate Automated Pre-Scan Metrics

| Metric | Value |
| :--- | :--- |
| **Automated Technical Pre-Scan Indicator (WCAG 2.1 AA + Keyboard)** | **56/100** (DOM: 41/100, Keyboard: 100/100) — *Not Legal Advice / Not a Certification* |
| **`@zero-cap/audit-core` Pre-Scan Indicator (Cross-Check)** | WCAG: 35/100 · Overall (incl. procurement signals): 32/100 |
| **URLs Scanned** | 5 |
| **WCAG 2.1 A/AA Automated Violation Rules (Sum Across Pages)** | 18 (6 unique rule IDs) |
| **WCAG 2.1 A/AA Failing DOM Nodes** | 150 (critical: 69, serious: 81, moderate: 0, minor: 0) |
| **Keyboard Focus-Visible Pass Rate (Live Tab Sweep)** | 100% (125/125) |
| **Focus Outline Suppressed Without Replacement** | 0 elements |
| **Immediate Keyboard Tab Focus Traps** | 0 pages |
| **WCAG 2.2 AA Advisories (Informational Only)** | 0 rules, 0 nodes |
| **Axe Incomplete Checks (Manual Review Needed)** | 3 items |

## Per-Page Automated Overview

| Page URL | Screenshot | WCAG 2.1 Rules | Failing Nodes | Focus-Visible Pass | Tab Trap | WCAG 2.2 Advisories | Pre-Scan Indicator |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| http://localhost:4173/ | `home-before-desktop.png` | 3 | 20 | 100% (25/25) | No | 0 (0 nodes) | 63/100 |
| http://localhost:4173/pages/tables | `pages-tables-before-desktop.png` | 4 | 66 | 100% (25/25) | No | 0 (0 nodes) | 50/100 |
| http://localhost:4173/pages/form | `pages-form-before-desktop.png` | 4 | 13 | 100% (25/25) | No | 0 (0 nodes) | 54/100 |
| http://localhost:4173/apps/tickets | `apps-tickets-before-desktop.png` | 4 | 42 | 100% (25/25) | No | 0 (0 nodes) | 43/100 |
| http://localhost:4173/pages/user-profile | `pages-user-profile-before-desktop.png` | 3 | 9 | 100% (25/25) | No | 0 (0 nodes) | 69/100 |

---

## Section 1: Automated DOM Findings (WCAG 2.1 Level A / AA)

| Page URL | Rule ID | WCAG Criteria | Impact | Nodes | Exact CSS Selector(s) | HTML Snippet (First Failing Node) |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| http://localhost:4173/ | `button-name` | 4.1.2 (Level A) | critical | 6 | `.cn-button-size-icon`, `.px-2\.5.h-10.w-10`, `#base-ui-_r_4_` (+3 more) | `<button type="button" tabindex="0" data-slot="button" class="cn-button group/butt...">` |
| http://localhost:4173/ | `color-contrast` | 1.4.3 (Level AA) | serious | 12 | `.text-emerald-600`, `.text-chart-2`, `.lg\:col-span-4.col-span-12:nth-child(6) > .py-6.cn-card.group\/card > .px-6.flex-row.cn-card-content > .items-start.gap-4.flex-col > .justify-between.w-full > .flex-col.gap-1 > .gap-2 > .bg-chart-2\/10\!.text-chart-2\!.rounded-4xl` (+9 more) | `<span class="text-emerald-600">40%</span>` |
| http://localhost:4173/ | `nested-interactive` | 4.1.2 (Level A) | serious | 2 | `li:nth-child(1) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `li:nth-child(2) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring` | `<button type="button" data-slot="sidebar-menu-button" data-sidebar="menu-button" data-size="lg" class="peer/menu-butt...` |
| http://localhost:4173/pages/tables | `aria-toggle-field-name` | 4.1.2 (Level A) | serious | 5 | `#base-ui-_r_2v_`, `#base-ui-_r_37_`, `#base-ui-_r_3f_` (+2 more) | `<span data-unchecked="" role="checkbox" tabindex="0" id="base-ui-_r_2v_" aria-checked="false" data-slot="checkbox" cl...` |
| http://localhost:4173/pages/tables | `button-name` | 4.1.2 (Level A) | critical | 35 | `.cn-button-size-icon`, `.sm\:gap-1 > div:nth-child(1) > .hover\:bg-primary\/5.cn-button-variant-ghost.hover\:text-foreground`, `#base-ui-_r_c_` (+32 more) | `<button type="button" tabindex="0" data-slot="button" class="cn-button group/butt...">` |
| http://localhost:4173/pages/tables | `color-contrast` | 1.4.3 (Level AA) | serious | 24 | `.col-span-12:nth-child(1) > .cn-card.group\/card.rounded-xl > .cn-card-content.group-data-\[size\=sm\]\/card\:px-3[data-slot="card-content"] > .border-ld.flex-col.border > .-m-1\.5.overflow-x-auto > .p-1\.5.inline-block.min-w-full > .overflow-x-auto > .cn-table-container.overflow-x-auto[data-slot="table-container"] > table > tbody > .hover\:bg-muted\/50:nth-child(2) > td:nth-child(3) > .bg-chart-4\/10\!.text-chart-4\!.py-1`, `.col-span-12:nth-child(1) > .cn-card.group\/card.rounded-xl > .cn-card-content.group-data-\[size\=sm\]\/card\:px-3[data-slot="card-content"] > .border-ld.flex-col.border > .-m-1\.5.overflow-x-auto > .p-1\.5.inline-block.min-w-full > .overflow-x-auto > .cn-table-container.overflow-x-auto[data-slot="table-container"] > table > tbody > .hover\:bg-muted\/50:nth-child(3) > td:nth-child(3) > .bg-chart-1\/10\!.text-chart-1\!.py-1`, `.col-span-12:nth-child(1) > .cn-card.group\/card.rounded-xl > .cn-card-content.group-data-\[size\=sm\]\/card\:px-3[data-slot="card-content"] > .border-ld.flex-col.border > .-m-1\.5.overflow-x-auto > .p-1\.5.inline-block.min-w-full > .overflow-x-auto > .cn-table-container.overflow-x-auto[data-slot="table-container"] > table > tbody > .hover\:bg-muted\/50:nth-child(4) > td:nth-child(3) > .bg-chart-2\/10\!.text-chart-2\!.py-1` (+21 more) | `<span data-slot="badge" data-variant="default" class="cn-badge group/badge...">` |
| http://localhost:4173/pages/tables | `nested-interactive` | 4.1.2 (Level A) | serious | 2 | `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(1) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(2) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring` | `<button type="button" data-slot="sidebar-menu-button" data-sidebar="menu-button" data-size="lg" class="peer/menu-butt...` |
| http://localhost:4173/pages/form | `aria-toggle-field-name` | 4.1.2 (Level A) | serious | 5 | `#base-ui-_r_1m_`, `#base-ui-_r_1p_`, `#base-ui-_r_1s_` (+2 more) | `<span data-unchecked="" role="switch" tabindex="0" id="base-ui-_r_1m_" aria-checked="false" data-slot="switch" data-s...` |
| http://localhost:4173/pages/form | `button-name` | 4.1.2 (Level A) | critical | 4 | `.cn-button-size-icon`, `.cn-button-variant-ghost.dark\:hover\:bg-muted\/50.cn-button-size-default`, `#base-ui-_r_c_` (+1 more) | `<button type="button" tabindex="0" data-slot="button" class="cn-button group/butt...">` |
| http://localhost:4173/pages/form | `label` | 4.1.2 (Level A) | critical | 1 | `#base-ui-_r_12_` | `<input id="base-ui-_r_12_" data-slot="input" class="cn-input h-8 w-full ..." type="file" style="">` |
| http://localhost:4173/pages/form | `nested-interactive` | 4.1.2 (Level A) | serious | 3 | `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(1) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(2) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `#base-ui-_r_n_` | `<button type="button" data-slot="sidebar-menu-button" data-sidebar="menu-button" data-size="lg" class="peer/menu-butt...` |
| http://localhost:4173/apps/tickets | `button-name` | 4.1.2 (Level A) | critical | 19 | `.gap-2 > .cn-button-variant-ghost.hover\:text-foreground.aria-expanded\:bg-muted`, `.sm\:gap-1 > div:nth-child(1) > .cn-button-variant-ghost.hover\:text-foreground.aria-expanded\:bg-muted`, `#base-ui-_r_c_` (+16 more) | `<button type="button" tabindex="0" data-slot="button" class="cn-button group/butt...">` |
| http://localhost:4173/apps/tickets | `color-contrast` | 1.4.3 (Level AA) | serious | 12 | `tr:nth-child(1) > td:nth-child(4) > .bg-destructive\/12\!.text-destructive\!.rounded-4xl`, `tr:nth-child(2) > td:nth-child(4) > .bg-chart-4\/12\!.text-chart-4\!.rounded-4xl`, `tr:nth-child(3) > td:nth-child(4) > .bg-chart-2\/12\!.text-chart-2\!.rounded-4xl` (+9 more) | `<span data-slot="badge" data-variant="default" class="cn-badge group/badge...">` |
| http://localhost:4173/apps/tickets | `label` | 4.1.2 (Level A) | critical | 1 | `#base-ui-_r_g_` | `<input id="base-ui-_r_g_" data-slot="input" class="cn-input h-8 min-w-0..." type="text" value="" style="">` |
| http://localhost:4173/apps/tickets | `nested-interactive` | 4.1.2 (Level A) | serious | 10 | `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(1) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(2) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `#base-ui-_r_k_` (+7 more) | `<button type="button" data-slot="sidebar-menu-button" data-sidebar="menu-button" data-size="lg" class="peer/menu-butt...` |
| http://localhost:4173/pages/user-profile | `button-name` | 4.1.2 (Level A) | critical | 3 | `.cn-button-size-icon`, `.sm\:gap-1 > div:nth-child(1) > .cn-button-variant-ghost.hover\:text-foreground.aria-expanded\:bg-muted`, `#base-ui-_r_c_` | `<button type="button" tabindex="0" data-slot="button" class="cn-button group/butt...">` |
| http://localhost:4173/pages/user-profile | `link-name` | 2.4.4, 4.1.2 (Level A) | serious | 4 | `.h-11.w-11.hover\:bg-gray-50:nth-child(1)`, `a[href$="shadcndashboard"]:nth-child(2)`, `.h-11.w-11.hover\:bg-gray-50:nth-child(3)` (+1 more) | `<a class="flex h-11 w-11 items-center justify-center gap-2 rounded-full shadow-md border border-border hover:bg-gray-...` |
| http://localhost:4173/pages/user-profile | `nested-interactive` | 4.1.2 (Level A) | serious | 2 | `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(1) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(2) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring` | `<button type="button" data-slot="sidebar-menu-button" data-sidebar="menu-button" data-size="lg" class="peer/menu-butt...` |

### WCAG 2.2 Level AA Advisories (Informational — Not Mandated by ADA Title II)

None detected.

### Automated Keyboard `Tab` Sweep & Focus-Visible Findings

#### http://localhost:4173/
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 167)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

#### http://localhost:4173/pages/tables
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 200)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

#### http://localhost:4173/pages/form
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 182)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

#### http://localhost:4173/apps/tickets
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 166)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

#### http://localhost:4173/pages/user-profile
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 154)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

### `@zero-cap/audit-core` Cross-Check

- **http://localhost:4173/:** engine=`playwright-axe`, WCAG pre-scan=35/100, keyboard=82/100, overlays=none detected.
  - Static/probe note (`static-dom`, `label`, critical): 3 form control(s) lack programmatic labels at `input#base-ui-_r_0_`
  - Static/probe note (`static-dom`, `heading-order`, moderate): Skipped heading level(s) detected (h2 → h6) at `h6.text-2xl.font-semibold`
  - Static/probe note (`keyboard-probe`, `bypass`, moderate): Missing "Skip to main content" bypass link at `body`
  - Static/probe note (`static-dom`, `target-size`, moderate): 2 interactive target(s) smaller than 24×24 CSS px (WCAG 2.2) at `input#base-ui-_r_8_-hidden-input`
- **http://localhost:4173/pages/tables:** engine=`playwright-axe`, WCAG pre-scan=46/100, keyboard=82/100, overlays=none detected.
  - Static/probe note (`static-dom`, `button-name`, critical): 34 button(s) have no accessible name at `button.cn-button.group/button`
  - Static/probe note (`static-dom`, `label`, critical): 8 form control(s) lack programmatic labels at `input#base-ui-_r_8_`
  - Static/probe note (`static-dom`, `heading-order`, moderate): Skipped heading level(s) detected (h1 → h4) at `h4.font-semibold.text-xl`
  - Static/probe note (`keyboard-probe`, `bypass`, moderate): Missing "Skip to main content" bypass link at `body`
  - Static/probe note (`static-dom`, `target-size`, moderate): 6 interactive target(s) smaller than 24×24 CSS px (WCAG 2.2) at `input#base-ui-_r_1a_-hidden-input`
- **http://localhost:4173/pages/form:** engine=`playwright-axe`, WCAG pre-scan=24/100, keyboard=82/100, overlays=none detected.
  - Static/probe note (`static-dom`, `heading-order`, moderate): Skipped heading level(s) detected (h1 → h4) at `h4.font-semibold.text-xl`
  - Static/probe note (`keyboard-probe`, `bypass`, moderate): Missing "Skip to main content" bypass link at `body`
  - Static/probe note (`static-dom`, `target-size`, moderate): 12 interactive target(s) smaller than 24×24 CSS px (WCAG 2.2) at `input#base-ui-_r_s_-hidden-input`
- **http://localhost:4173/apps/tickets:** engine=`playwright-axe`, WCAG pre-scan=41/100, keyboard=82/100, overlays=none detected.
  - Static/probe note (`static-dom`, `heading-order`, moderate): Skipped heading level(s) detected (h1 → h4) at `h4.font-semibold.text-xl`
  - Static/probe note (`keyboard-probe`, `bypass`, moderate): Missing "Skip to main content" bypass link at `body`
- **http://localhost:4173/pages/user-profile:** engine=`playwright-axe`, WCAG pre-scan=30/100, keyboard=82/100, overlays=none detected.
  - Static/probe note (`static-dom`, `label`, critical): 1 form control(s) lack programmatic labels at `input#base-ui-_r_8_`
  - Static/probe note (`static-dom`, `heading-order`, moderate): Skipped heading level(s) detected (h1 → h4) at `h4.font-semibold.text-xl`
  - Static/probe note (`keyboard-probe`, `bypass`, moderate): Missing "Skip to main content" bypass link at `body`

---

## Section 2: Requires Manual Verification

Automated scans cannot prove WCAG 2.1 Level AA conformance. The following items **must** be verified manually by a human tester (unverified criteria remain `Not Evaluated (Requires Manual Verification)` in any Draft VPAT 2.5Rev self-disclosure):

- [ ] **Screen Reader Walkthrough (NVDA / JAWS / VoiceOver):** Verify announcements, reading order, ARIA live regions, form error associations, and dynamic state changes (`aria-expanded`, `aria-selected`, dialogs).
- [ ] **Full Interactive Keyboard Flows (WCAG 2.1.1 / 2.1.2 / 2.4.3):** Test `Shift+Tab`, `Enter`, `Space`, `Escape`, and arrow-key navigation across modals, menus, tabs, comboboxes, and popovers (beyond the initial 25-step Tab sweep).
- [ ] **Semantic Quality of Alternative Text & Headings (WCAG 1.1.1 / 2.4.6):** Confirm `alt` text accurately describes informative images/icons (not generic filenames) and headings describe section hierarchy.
- [ ] **Zoom, Reflow & Text Spacing (WCAG 1.4.4 / 1.4.10 / 1.4.12):** Verify layout at 200% zoom and 320 CSS px width without horizontal scrolling or clipped controls.
- [ ] **Visual Contrast Over Complex Backgrounds & Interactive States (WCAG 1.4.3 / 1.4.11):** Check contrast over gradients/images, hover/active/focus-ring ≥3:1 non-text contrast, and error messages.
- [ ] **Multimedia & Motion (WCAG 1.2.2 / 2.2.2):** Verify captions/transcripts for audio/video and `prefers-reduced-motion` handling if applicable.

### Axe `incomplete` Checks Requiring Human Inspection

| Page URL | Rule ID | WCAG Criteria | Affected Nodes | Sample Selector |
| :--- | :--- | :--- | :---: | :--- |
| http://localhost:4173/ | `color-contrast` | 1.4.3 | 13 | `tspan[x="50"][dy="0.71em"]` |
| http://localhost:4173/pages/form | `duplicate-id-aria` | 4.1.2 | 4 | `.md\:p-6.p-4.bg-background:nth-child(3) > .gap-6.mt-6 > .gap-2:nth-child(1) > input[type="checkbox"]` |
| http://localhost:4173/apps/tickets | `color-contrast` | 1.4.3 | 2 | `#base-ui-_r_g_` |
