# CLAUDE.md : ai-for-all-of-us (public)

Website of the workshop "AI for All of Us", ETH Zürich for CSCS, Monday 22 February 2027:
https://eth-cscs-fs27.github.io/ai-for-all-of-us/ . Set up on 2026-12-26 from the code of `eth-bmai-fs27/BMAI-PAGE` (look,
colours of the chips) and of the Foundations of AI page (one day, one page).

This repository is public: no credentials, no names of participants or of CSCS staff, no internal e-mails, no address of
the master spreadsheet, no text of documents marked INTERNAL.

| File | What |
|---|---|
| `src/data/workshop.ts` | Everything the page shows: title, date, time, place, blocks, links |
| `src/App.tsx` | The page: header, title, Programme, Optional blocks, Materials, footer |
| `src/components/` | `Programme.tsx` (rows and chips), `Materials.tsx`, `EthLogo.tsx` |
| `src/lib/` | `calendar.ts` (the `.ics` file and the Google Calendar link), `links.ts` |
| `src/index.css` | The ETH look of the sibling sites, with their class names |

## New material

1. It is built in the private repository `ai-for-all-of-us-lecture-material`, the clone beside this one, and copied here from a
   commit: slides to `public/slides/`, pages to `public/viz/<name>/`, notebooks to `public/exercises/`. Solutions stay out.
2. One entry in the `links` of its block in `src/data/workshop.ts`, made with `deck()`, `viz()` or `colab()`. It gives the
   chip on the row and the entry under Materials. The "Soon" entry goes.
3. `npm run build`, commit, push. The page is online after one or two minutes.

With more than a few copies, `scripts/copy-materials.sh` of `eth-bmai-fs27/BMAI-PAGE` is the model: it copies and compares
the live files with the originals.

## State

- **OPEN:** time and place. They go into `WORKSHOP`; the calendar event is an all-day one until then (`src/lib/calendar.ts`).
- **DRAFT:** the titles and lines of the blocks, after Carlos's list of 2026-12-26.
- No material of the workshop yet. Block 2 links three official ETH pages.

## Deployment

A push to `main` runs `.github/workflows/deploy.yml`. GitHub Pages is set to "GitHub Actions". A renamed repository gets a
new address and the old one stops working. The address tells upper from lower case, so the
repository is in lower case.

<!-- BEGIN CLAUDE.MD MAINTENANCE PROTOCOL (keep verbatim in every CLAUDE.md) -->
## CLAUDE.md maintenance protocol

**1. Keep this file current.** After any *major* change, update the CLAUDE.md of every
folder it touches, in the same session, before reporting the task done. A change is
major if it alters any of:
- dates, deadlines, or the block/day structure of the course;
- syllabus content, the topic list, or which exercises run on which platform;
- who is involved (trainers, TAs, admins, CSCS contacts) or what their role is;
- money, participant numbers, venue, or anything CSCS has to book;
- the file layout of the folder, or how a generated artefact is regenerated;
- a decision that supersedes something already written here — strike the superseded
  statement, never leave it standing silently.

Do not log routine edits (typos, wording passes). Prefer rewriting an existing line over
appending a new one: this file describes the present state, it is not a changelog.

**2. Every working subfolder gets one.** Any subfolder that holds real work — not
`.git`, not caches, not generated output — must carry its own `CLAUDE.md` with this
protocol reproduced verbatim between the BEGIN/END markers, plus whatever is specific to
that folder. Create it in the same step as the folder. If you edit the protocol,
propagate the edit to every CLAUDE.md in the tree.

**3. Status honesty.** Anything unresolved carries a marker: **SETTLED** (agreed with
the other party) · **DRAFT** (written, awaiting Carlos's review) · **OPEN** (needs a
decision or external input). Never promote a marker without a real confirmation to point
at, and say who confirmed it and when.
<!-- END CLAUDE.MD MAINTENANCE PROTOCOL -->
