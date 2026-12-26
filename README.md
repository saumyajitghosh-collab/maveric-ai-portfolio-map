# Maveric AI Portfolio Compass

An interactive, single-page web app that maps Maveric's AI platforms and solutions to banking business areas and processes, and analyses where each offering can fit and why.

Built as an independent concept prototype for platform go-to-market and solution consulting — capital markets as the beachhead, NS Solutions as the scale multiplier, and a portfolio-wide view across all ten AI offerings (four platforms and six solutions).

**Version 1.5** replaces the personal discussion-prep view with a generic discussion guide — working-session steps, ten questions, a 90-day engagement plan and a follow-up note template. Every analysis view is unchanged. Version 1.4 added 134 researched institutions to the universe: the top 50 US credit unions, 22 UK banks and building societies, 19 Swiss banks, 13 Nordic banks, 19 India NBFC-ULs and 11 Indian urban cooperative banks. They merge into the Universe view with new tier filters and an “Added” badge. Version 1.3 added the 1,170-institution prospect universe — every FDIC bank from $1B to $50B, 38 ECB-supervised banks and all 132 Indian banks, exchanges and depositories — with filters, search, 50-row pagination, a lead-offering heatmap, an institution drawer and pack-to-play prefill. Version 1.2 added the curated 59-account research layer, regulatory catalysts, executive battlecard and account-linked plays. Version 1.1 added the editable opportunity brief, reconciliation lab and offering boundaries.

**Live app:** https://saumyajitghosh-collab.github.io/maveric-ai-portfolio-map/

---

## What the app does

| View | What you get |
| --- | --- |
| **Overview** | The portfolio in one sentence, three theses, five starter plays, and how to use the app with a bank. |
| **Offerings** | Ten deep-dive cards: problem, capabilities, vendor-stated outcomes, where it fits, why it fits, competitive frame, gaps, buying centre and a conversation starter. Filter by platform/solution or search by process. |
| **Business areas** | Six areas (Retail, Corporate, Wealth, Capital Markets, Risk & Compliance, Technology & Operations): sub-segments, why now, offerings ranked by fit, processes and whitespace. |
| **Fit matrix** | A heat map of offerings × business areas and offerings × 18 processes. Select a cell to see the rationale and the other offerings that fit the same need. |
| **Market fit** | Four segments — Capital markets (beachhead), Japan & APAC via NS Solutions (scale multiplier), Tier-1/Tier-2 banks (volume), Middle East & India (reference-led growth) — each with market signals, best-fit offerings, entry plays, objections and watch-outs. Also carries the research battlecard and six C-suite objections. |
| **Prospects** | Three views. **Universe:** 1,304 institutions — 1,170 from the prospect pack plus 134 researched additions (US credit unions, UK, Swiss and Nordic banks, India NBFC-UL and urban cooperative banks). Region / tier / segment / trigger / stage / lead-offering / score filters, search, 50-row pagination, a lead-offering heatmap, and an institution drawer with facts, sources, needs, entry play, PoC hypothesis and size-band value hypothesis. **Curated research:** the 59 researched accounts with triggers, PoCs, Big SI failure modes, wedges and account-linked plays. **Regulatory catalysts:** 10 dated catalysts, four countdowns and a region filter. |
| **Play builder** | Choose a business area and process → get a recommended bundle, a PoC scope, success metrics, stakeholders and opening questions. Then turn the play into an editable opportunity brief with a qualification checklist, a value hypothesis, Markdown/JSON download, and (for data and risk plays) a small reconciliation lab. |
| **Discussion guide** | A working-session guide: how to use the app, ten questions to ask a prospect or partner, a 90-day engagement plan, and an editable follow-up note template with copy/open-in-email buttons. |
| **Sources** | Every source link, the scoring method and the caveats. |

Global search (top bar) finds offerings, business areas and processes and jumps straight to them.

---

## Why this exists

Platform go-to-market in banking comes down to four jobs: create demand with solution-led plays, drive platform adoption without bespoke duplication, turn requirements into validated prototypes, and hand over cleanly to engineering. This app is a working artefact for those jobs: a portfolio-wide map, a market-fit view and a repeatable way to build a play. The **Discussion guide** turns the portfolio, the market view and the plays into a working session: questions to ask, a 90-day engagement plan and a follow-up note template.

---

## How the analysis works

There is no model API and no key. The analysis is a transparent scoring model that runs in the browser:

1. **18 banking processes** are defined across onboarding, servicing, lending, payments, fraud, AML, trade finance, wealth advisory, trading, risk and reporting, post-trade, fund and custody, audit and evidence, data and lineage, SDLC and QA, application modernisation, IT operations and documents.
2. Each of the **10 offerings** is tagged against those processes with a fit score:
   - **3 = core** — the offering is purpose-built for the process.
   - **2 = strong** — a direct, substantial fit.
   - **1 = adjacent** — useful, but not the centre of the offering.
3. An **area score** is the highest process score in that area, adjusted for relevance (0–3).
4. The **Play Builder** ranks offerings by process fit, takes the top offering as the lead, adds offerings with a strong fit as support, and then adds a trust layer (platforms and Context.OS with a strong area fit and at least an adjacent process fit) so the play is executable in a regulated bank.
5. PoC scopes, durations and success metrics are stored per process in `data.js`.
6. Every offering also carries a **boundary statement** — what it is not — so a play never implies more than the public capability description supports.
7. The **Prospects** view maps each of the 59 researched accounts to a recommended play using the account trigger and the platforms named in the research. The **Universe** view uses the pack's own `entry_play` (template or researched) to choose the area and process; the Play Builder then re-runs the fit model and pre-fills the opportunity brief with the institution and its first dated fact.
8. The Universe view reads `prospects.js` (`window.PROSPECT_PACK`). The pack's `templates`, `value_by_band`, `sources` and `stages` are resolved in the browser; the raw file stays in the repository.

The opportunity brief is a hypothesis tool: a qualified opportunity needs all six evidence fields (sponsor, budget, timeline, owner, next action, discovery evidence). The value hypothesis is illustrative and explicitly not guaranteed cash savings.

All scores and rules are editable in [`data.js`](data.js). The app contains no hidden logic.

---

## Project structure

```
.
├── index.html      # page shell, tabs and view containers
├── styles.css      # Maveric-inspired design system (blue #1F4E8C, magenta #D12078)
├── data.js         # all content: areas, processes, offerings, markets, guide, sources
├── app.js          # rendering, routing, fit scoring, play builder, drawer, search
├── prospects.js    # the 1,170-institution prospect pack (window.PROSPECT_PACK)
├── prospects-additions.js  # 134 researched additions merged into the universe (window.PROSPECT_ADDITIONS)
├── publish.sh      # pushes main and the gh-pages branch
├── README.md
└── LICENSE
```

No frameworks, no build step, no external fonts or CDNs. It works from `file://` and from GitHub Pages.

---

## Run locally

```bash
git clone https://github.com/saumyajitghosh-collab/maveric-ai-portfolio-map.git
cd maveric-ai-portfolio-map
python3 -m http.server 8000
# open http://localhost:8000
```

You can also open `index.html` directly in a browser.

---

## Deploy on GitHub Pages

The site is published from the **`gh-pages`** branch. GitHub Pages enables itself automatically the first time a `gh-pages` branch is pushed to a public repository, so no settings change is needed.

```bash
./publish.sh
```

`publish.sh` pushes `main` and then pushes a clean `gh-pages` branch containing `index.html`, `styles.css`, `data.js` and `app.js`. The site appears at:

```
https://<user>.github.io/<repo>/
```

If you prefer to configure it by hand: **Settings → Pages → Deploy from a branch → `gh-pages` → `/ (root)` → Save**.

No GitHub Actions or build step is needed.

---

## Editing the content

Everything lives in `data.js` under `window.MAVERIC`:

- `areas` — business areas, sub-segments, why-now bullets, process list, opening play, whitespace.
- `processes` — name, description, areas, and PoC scope/weeks/metrics.
- `offerings` — type, category, tagline, problem, what it does, capabilities, outcomes, `processFit`, `areaFit`, why-it-fits, market fit, competitive frame, gaps, buying centre, conversation starter, source.
- `markets` — signals, why, best-fit offerings, entry plays, objections, watch-outs.
- `guide` — working-session steps, questions, 90-day engagement plan and the follow-up note template (uses `{slot1}`, `{slot2}`, `{slot3}`).
- `sources` — grouped source links.

To add an offering: copy an object in `offerings`, give it a unique `id`, set `processFit` and `areaFit` for all six areas, and add a source link. The matrix, ranking, search and Play Builder pick it up automatically.

To add a process: add it to `processes`, add it to the relevant `areas[].processes`, and add it to `PROCESS_ORDER` in `app.js` so it appears as a matrix column.

---

## Sources and caveats

- **Prospect research:** the 59 accounts, triggers, ACV estimates, regulatory catalysts, battlecard and executive objections come from a private prospect research file (25 December 2026). Treat them as hypotheses to verify before outreach. ACV figures are research estimates, not commitments.
- **Prospect universe:** the 1,170 institutions, scores, facts, templates and size-band value hypotheses come from a private prospect pack (generated 25 December 2026; format `pfs-prospect-pack/2`). Its sources are FDIC BankFind, ECB supervised entities, RBI Banks in India, SEBI, ESMA, the Federal Reserve SR 26-2 and SEBI CSCRF. Needs, plays, PoC and value are hypotheses for discovery; value figures are size-band estimates, not institution-specific.
- **Researched additions (v1.4):** 134 institutions from NCUA Q3 2026 call reports (top 50 US credit unions), UK annual/interim reports and the Listopedia ranking (22), Swiss FY2025 reports and the FinanzMonitor ranking (19), Nordic FY2025 reports and the DSGV Norway report (13), RBI's NBFC-UL 2026-27 list (19) and the Banking Things urban cooperative bank ranking (11). Scores use the same 40/20/40 model; no dated trigger means 48. These are samples, not the full missing segments: the roughly 2,000 smaller euro-area banks, all US credit unions and the full Indian cooperative and NBFC universe remain out of scope.
- **Maveric offering details and outcome figures are vendor-stated**, taken from Maveric Systems public pages (accessed 25 December 2026). They have not been independently audited.
- **Market forecasts come from third-party research** with different definitions and should be read as directional. The app shows ranges where estimates differ.
- **Fit scores, bundles, PoC suggestions and play recommendations are this app's analysis**, not Maveric's own ratings.
- The NS Solutions relationship details draw on public sources: a Financial Platform Division leadership profile (self-reported), NSSOL's 2025–2027 mid-term plan materials, the Teciem/OHACO APAC partnership announcement, and NSSOL's financial solutions careers page.
- This is an independent concept prototype. It is not a Maveric Systems product and is not endorsed by Maveric Systems.

Full source links are in the app's **Sources** view and at the top of `data.js`.

---

## Accessibility and performance

- Semantic landmarks, skip link, focus styles, `aria-current` on tabs, dialog semantics on the offering drawer, `aria-live` toast.
- No external requests; total payload is roughly 190 KB uncompressed (about 40 KB gzipped).
- Responsive from 360 px to wide desktop; matrix scrolls horizontally on small screens.
- Respects `prefers-reduced-motion`.

---

## License

MIT — see [LICENSE](LICENSE).
