# Wix Rebuild Guide

This static site is the **design spec** for rebuilding decaok.org in Wix. Every
pattern used here maps to a native Wix element, so a non-technical maintainer can
keep editing the site after the rebuild. Work through this top-to-bottom.

## 1. Site theme (Wix: Site Design)

| Token | Value | Wix setting |
|-------|-------|-------------|
| Primary blue | `#0072CE` (official DECA blue) | Color A / links & buttons |
| Deep blue | `#00457E` | Gradient partner for heroes |
| Navy | `#0B2A4A` | Footer background, headings |
| Soft background | `#F2F6FA` | Alternate strip background |
| Blue tint | `#E8F2FC` | Card icons, hover states |
| Text | `#24313E` body / `#5B6B7B` muted | Paragraph colors |
| Headings font | **Montserrat** (700/800) | In Wix's font list |
| Body font | **Open Sans** (400/600) | In Wix's font list |

Buttons: pill-shaped (fully rounded), solid blue with white text; secondary =
white/outline. Cards: white, ~14px corner radius, soft shadow.

## 2. Header (Wix: Header section)

- Background: DECA blue `#0072CE`.
- Logo: the white "OKLAHOMA DECA" wordmark (`assets/img/okdeca-wordmark-white.png`),
  ~46px tall, links to Home.
- Menu (white text): Home · About · Membership · Conferences · Compete · Get Involved
  — each with the dropdown items you see on this site (Wix: horizontal menu with
  submenus). External links (Bylaws PDF, deca.org, DECA+, Shop) open in new tabs.
- Right side: white pill button "Join DECA" → https://www.deca.org/start
- Optional thin navy strip above with contact email/phone (Wix: a thin strip above
  the menu — desktop only).
- **Wix fixes the old-mobile problem automatically** once you keep the mobile menu
  to this single 6-item structure — the old site's 10 menus with duplicated pages
  were the root cause of the unusable mobile nav.

## 3. Page map (9 pages replace the old 29)

| New page | Replaces (old slugs) |
|----------|----------------------|
| Home | `/` |
| about.html → "About" | mission-and-vision-1, copy-of-mission-and-vision, state-advisor, copy-of-state-advisor (+ Contact) |
| leadership.html → "Executive Council" | oklahoma-deca-executive-council-1, copy-of-oklahoma-deca-executive-council |
| membership.html → "Membership" | divisions-and-cost, copy-of-divisions-and-cost, s-projects-side-by-side, copy-of-2025-2026-membership-campaign-1 |
| conferences.html → "Conferences" | cdc-career-development-conference, peak-conference, oklahoma-deca-days, statewide-advisor-training, deca-dress-code ×3 |
| flc.html → "Fall Leadership Conference" | flc-fall-leadership-conference |
| compete.html → "Compete" | deca-statesman (+ external compete links from old nav) |
| run-for-office.html → "Run for Executive Office" | run-for-executive-office, copy-of-run-for-executive-office-1 |
| get-involved.html → "Get Involved" | scholarships-and-awards ×2, chapter-diamond-program, s-projects-basic (+ Forms/Shop from old nav) |
| **Delete** | book-online (template demo), blank (scratch page) |

Set Wix 301 redirects from every old slug to its new page (Wix: SEO → URL Redirect
Manager) so old bookmarks and search results keep working.

## 4. Section patterns → Wix elements

- **Hero strips** (blue gradient, white heading, buttons): Wix "Strip" with a
  linear-gradient background `#0072CE → #00457E`, text + buttons on top.
- **Card grids** (3–4 columns): Wix repeater or a multi-column strip with boxes.
  Corner radius ~14px, shadow low, white fill.
- **Officer cards**: repeater — image (3:4 crop, top-aligned), uppercase blue role
  label, name, school. Photos in `assets/img/officer-*.jpg`.
- **Dues table**: Wix table element (or 3 columns with alternating row shading) —
  columns: Dues / High School / Collegiate.
- **Schedule list** (FLC, PEAK): single-column repeater, bold blue time + text.
- **Numbered steps** (Run for Office): 2×2 card grid, blue numbered circle badge.
- **Document lists** (Forms & Documents): repeater rows — icon box + title +
  subtitle, linking to the PDFs (re-upload all PDFs to this Wix site's file
  manager; the Statesman guide currently lives on a foreign Wix account).
- **CTA bands** (blue full-width closers): Strip with the same gradient + white
  and outline buttons.
- **Footer** (navy): 4 columns — brand/contact, Explore links, DECA Network links,
  Upcoming Dates. Bottom line: "© {year} Oklahoma DECA. All rights reserved."
  **This replaces the "©2035 Urban Nomad Adventures" template leftover.**

## 5. Mobile checklist (the old site's biggest weakness)

After rebuilding each page, open Wix's mobile editor and verify:

1. Hero text ≤ 3 lines, buttons full-width stacked.
2. Card grids collapse to a single column — no side-scroll anywhere.
3. Footer text wraps inside the screen (the old footer's ICDC line overflowed
   off-screen on phones).
4. The quick-link logo tiles from the old home page are gone — the new "DECA
   Network" cards with short text labels replace the five mismatched oval logos.
5. Font size ≥ 16px for body text.

## 6. Assets

Everything is in `assets/img/` — officer headshots, campaign logo, conference
photos, sports-team logos, and both logo versions (stacked blue diamond, white
wordmark). Upload the whole folder to the Wix Media Manager. PDFs are linked from
the live decaok.org file store; re-upload them if the Wix site is ever rebuilt
from scratch under a new account.
