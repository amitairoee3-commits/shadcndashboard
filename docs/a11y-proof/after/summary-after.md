# Automated Accessibility Pre-Scan Summary (`after`)

> **IMPORTANT:** Automated Technical Pre-Scan Indicator (Not Legal Advice / Not a Certification). Automated DOM and keyboard-sweep checks typically detect ~30–40% of WCAG 2.1 Level AA issues and cannot prove conformance on their own — even a 0-violation automated scan requires manual screen-reader (NVDA/JAWS/VoiceOver), full interactive keyboard, semantic alt-text, and human review. Under US ADA Title II (28 CFR Part 35, Subpart H), the legally mandated technical standard is WCAG 2.1 Level AA (compliance deadlines: April 26, 2027 for entities >=50k population & public universities; April 26, 2028 for <50k). WCAG 2.2 Level AA items are reported separately as informational advisories only. VPAT 2.5Rev / ACR is a self-disclosure template (never a certification) with unverified criteria left as "Not Evaluated (Requires Manual Verification)".

- **Generated:** 2026-12-31T04:54:24.221Z
- **Viewport:** 1440×900 (Desktop)
- **Primary Rule Tags (ADA Title II Baseline):** `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`
- **Advisory Rule Tags (Informational Only):** `wcag22aa`
- **Browser:** Chromium 159.0.8154.6 (`/opt/ms-playwright/chromium-1255/chrome-linux64/chrome`)

## Aggregate Automated Pre-Scan Metrics

| Metric | Value |
| :--- | :--- |
| **Automated Technical Pre-Scan Indicator (WCAG 2.1 AA + Keyboard)** | **100/100** (DOM: 100/100, Keyboard: 100/100) — *Not Legal Advice / Not a Certification* |
| **`@zero-cap/audit-core` Pre-Scan Indicator (Cross-Check)** | WCAG: 86/100 · Overall (incl. procurement signals): 58/100 |
| **URLs Scanned** | 5 |
| **WCAG 2.1 A/AA Automated Violation Rules (Sum Across Pages)** | 0 (0 unique rule IDs) |
| **WCAG 2.1 A/AA Failing DOM Nodes** | 0 (critical: 0, serious: 0, moderate: 0, minor: 0) |
| **Keyboard Focus-Visible Pass Rate (Live Tab Sweep)** | 100% (125/125) |
| **Focus Outline Suppressed Without Replacement** | 0 elements |
| **Immediate Keyboard Tab Focus Traps** | 0 pages |
| **WCAG 2.2 AA Advisories (Informational Only)** | 0 rules, 0 nodes |
| **Axe Incomplete Checks (Manual Review Needed)** | 2 items |

## Per-Page Automated Overview

| Page URL | Screenshot | WCAG 2.1 Rules | Failing Nodes | Focus-Visible Pass | Tab Trap | WCAG 2.2 Advisories | Pre-Scan Indicator |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| http://localhost:4173/ | `home-after-desktop.png` | 0 | 0 | 100% (25/25) | No | 0 (0 nodes) | 100/100 |
| http://localhost:4173/pages/tables | `pages-tables-after-desktop.png` | 0 | 0 | 100% (25/25) | No | 0 (0 nodes) | 100/100 |
| http://localhost:4173/pages/form | `pages-form-after-desktop.png` | 0 | 0 | 100% (25/25) | No | 0 (0 nodes) | 100/100 |
| http://localhost:4173/apps/tickets | `apps-tickets-after-desktop.png` | 0 | 0 | 100% (25/25) | No | 0 (0 nodes) | 100/100 |
| http://localhost:4173/pages/user-profile | `pages-user-profile-after-desktop.png` | 0 | 0 | 100% (25/25) | No | 0 (0 nodes) | 100/100 |

---

## Section 1: Automated DOM Findings (WCAG 2.1 Level A / AA)

No automated WCAG 2.1 Level A/AA DOM violations were detected by `@axe-core/playwright` on the scanned URLs. Manual verification (Section 2) is still mandatory before claiming conformance.

### WCAG 2.2 Level AA Advisories (Informational — Not Mandated by ADA Title II)

None detected.

### Automated Keyboard `Tab` Sweep & Focus-Visible Findings

#### http://localhost:4173/
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 165)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

#### http://localhost:4173/pages/tables
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 199)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

#### http://localhost:4173/pages/form
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 180)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

#### http://localhost:4173/apps/tickets
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 161)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

#### http://localhost:4173/pages/user-profile
- **Tab Presses:** 25 (max 25; full cycle completed: No)
- **Unique Interactive Stops Reached:** 25 (visible focusable controls detected in DOM: 153)
- **Visible Focus Indicator Pass Rate:** 100% (25 passed, 0 failed; 0 with suppressed outline & no visible replacement)
- **Immediate Tab Focus Trap Detected:** None detected in initial Tab sweep

### `@zero-cap/audit-core` Cross-Check

- **http://localhost:4173/:** engine=`playwright-axe`, WCAG pre-scan=76/100, keyboard=100/100, overlays=none detected.
  - Static/probe note (`static-dom`, `label`, critical): 2 form control(s) lack programmatic labels at `input#base-ui-_r_8_-hidden-input`
  - Static/probe note (`static-dom`, `target-size`, moderate): 2 interactive target(s) smaller than 24×24 CSS px (WCAG 2.2) at `input#base-ui-_r_8_-hidden-input`
- **http://localhost:4173/pages/tables:** engine=`playwright-axe`, WCAG pre-scan=76/100, keyboard=100/100, overlays=none detected.
  - Static/probe note (`static-dom`, `label`, critical): 6 form control(s) lack programmatic labels at `input#base-ui-_r_1a_-hidden-input`
  - Static/probe note (`static-dom`, `target-size`, moderate): 6 interactive target(s) smaller than 24×24 CSS px (WCAG 2.2) at `input#base-ui-_r_1a_-hidden-input`
- **http://localhost:4173/pages/form:** engine=`playwright-axe`, WCAG pre-scan=76/100, keyboard=100/100, overlays=none detected.
  - Static/probe note (`static-dom`, `label`, critical): 2 form control(s) lack programmatic labels at `input#base-ui-_r_i_-hidden-input`
  - Static/probe note (`static-dom`, `target-size`, moderate): 12 interactive target(s) smaller than 24×24 CSS px (WCAG 2.2) at `input#base-ui-_r_i_-hidden-input`
- **http://localhost:4173/apps/tickets:** engine=`playwright-axe`, WCAG pre-scan=100/100, keyboard=100/100, overlays=none detected.
- **http://localhost:4173/pages/user-profile:** engine=`playwright-axe`, WCAG pre-scan=100/100, keyboard=100/100, overlays=none detected.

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
| http://localhost:4173/apps/tickets | `color-contrast` | 1.4.3 | 1 | `#base-ui-_r_g_` |
