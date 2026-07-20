# Oklahoma DECA — Website Redesign

A redesigned, mobile-first static version of [decaok.org](https://www.decaok.org),
built as the design spec for rebuilding the site in Wix.

## What's here

| File | Purpose |
|------|---------|
| `index.html` | Home — hero, audience quick-nav, event calendar, campaign, DECA network |
| `about.html` | Mission & vision, history, state advisor, governance docs, contact |
| `leadership.html` | State Executive Council (Team 84) + Collegiate leadership |
| `membership.html` | Divisions, dues table (HS + Collegiate), affiliation model, campaign |
| `conferences.html` | Conference hub — CDC, PEAK, DECA Days, advisor training, dress code |
| `flc.html` | Fall Leadership Conference — registration, schedule, hotel, contests |
| `compete.html` | Competition resources + Statesman Award |
| `run-for-office.html` | State officer candidacy — role description + 4-step process |
| `get-involved.html` | Scholarships, Chapter Diamond, advisor resources, forms, shop |
| `WIX-REBUILD-GUIDE.md` | How to reproduce every pattern in the Wix editor |
| `CONTENT-NOTES.md` | Content conflicts found on the old site — confirm before launch |
| `assets/` | CSS, shared header/footer script, and all downloaded imagery |

## Preview locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

(Opening the .html files directly also works.)

## Design notes

- **DECA blue `#0072CE`** everywhere the old site used it, now consistently:
  blue header with the white Oklahoma DECA wordmark, blue heroes, navy footer.
- **29 old pages → 9 pages.** The old site duplicated pages (`copy-of-*`) because
  classic Wix can't reuse a page across menus; those are merged, with the
  differences reconciled (see CONTENT-NOTES.md).
- **All original content is preserved** — every officer, price, date, PDF, and
  external link from the old site appears on the new pages.
- **Mobile-first**: single-column stacking, hamburger menu, no horizontal
  overflow (the old mobile site clipped text off-screen).
- Every layout pattern is deliberately Wix-implementable: strips, card grids,
  repeaters, tables, buttons — no custom interactions Wix can't reproduce.
