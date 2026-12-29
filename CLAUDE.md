# CLAUDE.md : ai-for-all-of-us (public)

Website of the workshop "AI for All of Us", ETH Zürich for CSCS, Monday 22 February 2027:
https://eth-cscs-fs27.github.io/ai-for-all-of-us/ . Set up on 2026-12-26 from the code of `eth-bmai-fs27/BMAI-PAGE` (look,
colours of the chips) and of the Foundations of AI page (one day, one page).

This repository is public: no credentials, no names of participants or of CSCS staff, no internal e-mails, no address of
the master spreadsheet, no text of documents marked INTERNAL.

| File | What |
|---|---|
| `src/data/workshop.ts` | Everything the page shows: title, date, time, place, blocks, links |
| `src/App.tsx` | The page: header, title, Programme, Materials, footer |
| `src/components/` | `Programme.tsx` (rows and chips), `Materials.tsx`, `EthLogo.tsx` |
| `src/lib/` | `calendar.ts` (the `.ics` file and the Google Calendar link), `links.ts` |
| `scripts/copy-materials.sh` | Copies the material from the private repository, and compares what is online with it |
| `src/index.css` | The ETH look of the sibling sites, with their class names |

## New material

What is ready to review goes online at once, sketches included, and again after every change; nobody asks first (Carlos,
29 December 2026). The conversation that builds a piece puts it online itself:

1. Commit and push it in the private repository `ai-for-all-of-us-lecture-material`, the clone beside this one. Notes with
   open questions and solutions stay there.
2. A new piece gets a line in the table of `scripts/copy-materials.sh`: slides go to `public/slides/`, pages to
   `public/viz/<topic>/`, notebooks to `public/exercises/`. The address carries the topic and stays when the title changes
   or a sketch becomes the finished page.
3. `git pull --rebase`, then `bash scripts/copy-materials.sh copy <name>` with the name of your own piece only.
4. A new piece gets one entry in the `links` of its block in `src/data/workshop.ts`, made with `deck()`, `viz()` or `colab()`:
   the chip on the row and the entry under Materials. The "Soon" entry goes. One topic has one chip.
5. `npm run build`, commit your own files by name, push. After one or two minutes `bash scripts/copy-materials.sh live <name>`
   compares the online file with the original.

## State

- **OPEN:** time and place. They go into `WORKSHOP`; the calendar event is an all-day one until then (`src/lib/calendar.ts`).
- **SETTLED:** five blocks, their order and titles, no optional blocks (Carlos, 30 December 2026). "My cat likes me" is the official
  introduction to LLMs, block 2 (the same day).
- **DRAFT:** the lines under the titles.
- In review since 29 December 2026: the sketch on gradient descent, "Cats sleep quietly", and the slides on the survey of AI
  researchers.
- In review since 30 December 2026: the sketch on the sketching loop, block 4.
- No material yet: block 3. It links three official ETH pages.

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
