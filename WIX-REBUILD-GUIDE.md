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

Cards: white, ~14px corner radius, soft shadow.

### Button designs (4 saved designs)

Shared by all four: corners 100px (full pill), text style Heading 6
(Montserrat Bold 15px — the theme's H6 slot is sized for buttons), no icon,
no shadow, centered layout.

| # | Design | Use on | Regular (fill / text / border) | Hover (fill / text / border) |
|---|--------|--------|-------------------------------|------------------------------|
| 1 | Primary | White/gray sections | `#0072CE` / `#FFFFFF` / 2px `#0072CE` | `#005AA5` / `#FFFFFF` / 2px `#005AA5` |
| 2 | Secondary outline | White/gray sections | transparent / `#0072CE` / 2px `#0072CE` | `#E8F2FC` / `#0072CE` / 2px `#0072CE` |
| 3 | White on blue | Blue strips (hero, CTA bands) | `#FFFFFF` / `#0072CE` / 2px `#FFFFFF` | `#E8F2FC` / `#0072CE` / 2px `#E8F2FC` |
| 4 | White outline on blue | Blue strips | transparent / `#FFFFFF` / 2px `#FFFFFF` @70% | `#FFFFFF` @12% / `#FFFFFF` / 2px `#FFFFFF` @100% |

Pairing rule: primary-style first, outline second; Designs 1+2 on light
sections, 3+4 on blue sections. Saved in the builder account's "My Designs"
(account-bound, not site-bound) AND as master copies on the hidden Style
Guide page (site-bound — survives site transfer). If My Designs is
unavailable, restyle from this table.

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

## 5. CMS collections (Wix: CMS → Create Collection)

Three collections cover nearly all of the content that changes every year. Connect
them to repeaters with **datasets** — new items then appear automatically, with no
layout editing. Set collection permissions to "Admin can add/update/delete" so the
maintainer edits content, not structure.

### Collection: Officers

| Field | Wix type | Example |
|-------|----------|---------|
| Name | Text | Bryan Ding |
| Role | Text | State President |
| School | Text | Edmond North High School |
| Photo | Image | (3:4 portrait, top-aligned crop) |
| Division | Dropdown: High School / Collegiate | High School |
| Sort Order | Number | 1 |

Connections:
- Executive Council page, "State Officers" repeater → dataset filtered
  `Division = High School`, sorted by Sort Order ascending.
- "Collegiate State Leadership" repeater → same collection, filtered
  `Division = Collegiate`.
- Annual update: delete outgoing officers, add the new ones, set Sort Order.
  Adding an 8th or 9th officer just adds cards to the grid — no layout work.

### Collection: Events

| Field | Wix type | Example |
|-------|----------|---------|
| Event Name | Text | Fall Leadership Conference |
| Start Date | Date | 2026-10-05 |
| End Date | Date (optional) | — |
| Date Display | Text | October 5, 2026 |
| Location | Text | Embassy Suites & Convention Center, Norman |
| Blurb | Text | Workshops, trading pin contest, and the MDA Miracle Minute. |
| Details Link | URL | /flc |
| Registration Link | URL (optional) | https://www.decaregistration.com/ok-flc |
| Registration Window | Text (optional) | Opens Sept 3 · closes Sept 17 |
| Category | Dropdown: Conference / DECA Days / Training | Conference |
| Show On Homepage | Boolean | Yes |

(`Date Display` exists because ranges like "February 3–4, 2027" don't format
cleanly from raw dates; `Start Date` is still needed for sorting.)

Connections:
- Homepage "Upcoming Conferences & Events" repeater → filtered
  `Show On Homepage = Yes`, sorted by Start Date, limit 4.
- Conferences page "Season at a Glance" repeater → all items, sorted by Start Date.
- Footer "Upcoming Dates" repeater → sorted by Start Date, limit 4.
- One record per event. Editing the FLC record updates the homepage,
  the conferences grid, and the footer at once — the old site's stale-date
  problem can't recur.

### Collection: Documents

| Field | Wix type | Example |
|-------|----------|---------|
| Title | Text | Important Dates 2026–27 |
| Subtitle | Text | PDF |
| Category | Dropdown: Governance / Conference / Officer / Scholarship / Form | Governance |
| File | Document (Media Manager) or URL | (uploaded PDF) |
| Last Updated | Date | 2026-07-01 |

Connections:
- Get Involved "Forms" repeater → filtered `Category = Form`.
- Get Involved "Documents" repeater → filtered `Category ≠ Form`.
- About page "Association Documents" repeater → filtered `Category = Governance`.
- FLC page doc list → filtered `Category = Conference`.
- Replacing a PDF = replace the File on one record; every list linking it updates.
  Adding a new document with a Category makes it appear in the matching list
  automatically.

Start with these three; add a News collection later only if someone will
actually post to it.

## 6. Mobile checklist (the old site's biggest weakness)

After rebuilding each page, open Wix's mobile editor and verify:

1. Hero text ≤ 3 lines, buttons full-width stacked.
2. Card grids collapse to a single column — no side-scroll anywhere.
3. Footer text wraps inside the screen (the old footer's ICDC line overflowed
   off-screen on phones).
4. The quick-link logo tiles from the old home page are gone — the new "DECA
   Network" cards with short text labels replace the five mismatched oval logos.
5. Font size ≥ 16px for body text.

## 7. Assets

Everything is in `assets/img/` — officer headshots, campaign logo, conference
photos, sports-team logos, and both logo versions (stacked blue diamond, white
wordmark). Upload the whole folder to the Wix Media Manager. PDFs are linked from
the live decaok.org file store; re-upload them if the Wix site is ever rebuilt
from scratch under a new account.
