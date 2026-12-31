# Before vs. After WCAG 2.1 AA Automated Verification Comparison

> **IMPORTANT — Automated Technical Pre-Scan Indicator (Not Legal Advice / Not a Certification):**
> This comparison measures automated `@axe-core/playwright` (WCAG 2.1 Level A/AA), live headless Chromium keyboard `Tab` sweep, and `@zero-cap/audit-core` pre-scan indicators before and after source remediation.
> **Zero automated violations does NOT prove WCAG 2.1 AA conformance.** Automated tooling detects only ~30–40% of WCAG criteria; manual screen-reader (NVDA/JAWS/VoiceOver), full interactive keyboard, semantic alt-text, and human verification are still required.
> Under US ADA Title II (`28 CFR Part 35, Subpart H`), the legally mandated standard is **WCAG 2.1 Level AA** (Apr 26, 2027 ≥50k & public universities / Apr 26, 2028 <50k). WCAG 2.2 AA items are shown separately as informational advisories only.

- **Before Artifact:** `docs/a11y-proof/before/scan-before.json` (label: `before`, scanned: 2026-12-31T04:31:26.649Z)
- **After Artifact:** `docs/a11y-proof/after/scan-after.json` (label: `after`, scanned: 2026-12-31T04:54:24.221Z)

## Summary Delta (Automated DOM + Keyboard Pre-Scan)

| Metric | Before | After | Delta |
| :--- | :---: | :---: | :--- |
| **Automated WCAG 2.1 A/AA Violation Rules (Sum Across Pages)** | 18 | 0 | -18 (improved) |
| **Failing DOM Nodes (WCAG 2.1 A/AA)** | 150 | 0 | -150 (improved) |
| **Critical Failing Nodes** | 69 | 0 | -69 (improved) |
| **Serious Failing Nodes** | 81 | 0 | -81 (improved) |
| **Moderate / Minor Failing Nodes** | 0 | 0 | 0 (unchanged) |
| **Live Keyboard Focus-Visible Pass Rate** | 100% (125/125) | 100% (125/125) | 0% (unchanged) |
| **Suppressed Focus Outlines (No Replacement)** | 0 | 0 | 0 (unchanged) |
| **Immediate Tab Focus Traps (Pages)** | 0 | 0 | 0 (unchanged) |
| **Automated Technical Pre-Scan Indicator (0–100)** | 56/100 | 100/100 | +44 pts (improved) |
| **`@zero-cap/audit-core` WCAG Pre-Scan Indicator (0–100)** | 35/100 | 86/100 | +51 pts (improved) |
| **WCAG 2.2 AA Advisories (Informational Only — Nodes)** | 0 (0 rules) | 0 (0 rules) | 0 (unchanged) |

## Per-Page Comparison

| Page (Slug / URL) | Rules (Before → After) | Failing Nodes (Before → After) | Focus-Visible (Before → After) | Tab Trap (Before → After) | Screenshots |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `home` (http://localhost:4173/) | 3 → 0 | 20 → 0 | 100% → 100% | No → No | `home-before-desktop.png` / `home-after-desktop.png` |
| `pages-tables` (http://localhost:4173/pages/tables) | 4 → 0 | 66 → 0 | 100% → 100% | No → No | `pages-tables-before-desktop.png` / `pages-tables-after-desktop.png` |
| `pages-form` (http://localhost:4173/pages/form) | 4 → 0 | 13 → 0 | 100% → 100% | No → No | `pages-form-before-desktop.png` / `pages-form-after-desktop.png` |
| `apps-tickets` (http://localhost:4173/apps/tickets) | 4 → 0 | 42 → 0 | 100% → 100% | No → No | `apps-tickets-before-desktop.png` / `apps-tickets-after-desktop.png` |
| `pages-user-profile` (http://localhost:4173/pages/user-profile) | 3 → 0 | 9 → 0 | 100% → 100% | No → No | `pages-user-profile-before-desktop.png` / `pages-user-profile-after-desktop.png` |

## Per-Rule Breakdown (WCAG 2.1 Level A / AA)

| Rule ID | WCAG Criteria | Impact | Nodes Before | Nodes After | Delta | Status | Sample Selectors |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `aria-toggle-field-name` | 4.1.2 (Level A) | serious | 10 | 0 | -10 | **Resolved** | `#base-ui-_r_2v_`, `#base-ui-_r_37_`, `#base-ui-_r_1m_` |
| `button-name` | 4.1.2 (Level A) | critical | 67 | 0 | -67 | **Resolved** | `.cn-button-size-icon`, `.px-2\.5.h-10.w-10`, `.sm\:gap-1 > div:nth-child(1) > .hover\:bg-primary\/5.cn-button-variant-ghost.hover\:text-foreground` |
| `color-contrast` | 1.4.3 (Level AA) | serious | 48 | 0 | -48 | **Resolved** | `.text-emerald-600`, `.text-chart-2`, `.col-span-12:nth-child(1) > .cn-card.group\/card.rounded-xl > .cn-card-content.group-data-\[size\=sm\]\/card\:px-3[data-slot="card-content"] > .border-ld.flex-col.border > .-m-1\.5.overflow-x-auto > .p-1\.5.inline-block.min-w-full > .overflow-x-auto > .cn-table-container.overflow-x-auto[data-slot="table-container"] > table > tbody > .hover\:bg-muted\/50:nth-child(2) > td:nth-child(3) > .bg-chart-4\/10\!.text-chart-4\!.py-1` |
| `label` | 4.1.2 (Level A) | critical | 2 | 0 | -2 | **Resolved** | `#base-ui-_r_12_`, `#base-ui-_r_g_` |
| `link-name` | 2.4.4, 4.1.2 (Level A) | serious | 4 | 0 | -4 | **Resolved** | `.h-11.w-11.hover\:bg-gray-50:nth-child(1)`, `a[href$="shadcndashboard"]:nth-child(2)` |
| `nested-interactive` | 4.1.2 (Level A) | serious | 19 | 0 | -19 | **Resolved** | `li:nth-child(1) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `li:nth-child(2) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring`, `.group\/menu-item[data-slot="sidebar-menu-item"][data-sidebar="menu-item"]:nth-child(1) > .peer\/menu-button.group\/menu-button.ring-sidebar-ring` |

---

## Required Manual Verification (Cannot Be Replaced by Automated Zero-Violation Scans)

Even when automated WCAG 2.1 Level A/AA checks drop to **0 violations / 0 failing nodes** and keyboard focus-visible reaches **100%**, full conformance still requires manual verification:

- [ ] Screen-reader testing (NVDA on Windows, VoiceOver on macOS, or JAWS) across all modified user flows.
- [ ] Complete keyboard interaction review (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, arrow keys) including modals, drawers, and custom widgets.
- [ ] Human review of `alt` text meaningfulness, heading hierarchy clarity, and error-message usefulness.
- [ ] 200% zoom and 320px viewport reflow testing plus non-text contrast / hover-state visual inspection.
- [ ] Any VPAT 2.5Rev / ACR entry without manual evaluation must remain `Not Evaluated (Requires Manual Verification)`.
