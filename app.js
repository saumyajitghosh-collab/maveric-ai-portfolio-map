/* Maveric AI Portfolio Compass — application logic
 * Vanilla JS, no dependencies, no build step. Data lives in data.js (window.MAVERIC).
 */
(function () {
  "use strict";

  const D = window.MAVERIC;
  if (!D) {
    console.error("data.js did not load");
    return;
  }

  const VIEWS = ["overview", "offerings", "areas", "matrix", "markets", "prospects", "play", "guide", "sources"];
  const AREAS = D.areas;
  const OFFERINGS = D.offerings;
  const PROCESSES = D.processes;
  const PROCESS_ORDER = [
    "onboarding", "servicing", "lending", "payments", "fraud", "aml", "trade", "advisory",
    "trading", "risk", "posttrade", "fund", "regaudit", "data", "sdlc", "appmod", "itops", "docs"
  ];
  const areaById = {};
  AREAS.forEach(function (a) { areaById[a.id] = a; });
  const offeringById = {};
  OFFERINGS.forEach(function (o) { offeringById[o.id] = o; });
  const ACCOUNTS = D.accounts || [];
  const REGULATORY = D.regulatory || [];
  const COUNTDOWNS = D.catalystCountdowns || [];
  const BATTLECARD = D.battlecard || [];
  const EXEC_OBJECTIONS = D.executiveObjections || [];
  const HANDOVER_CHECKLIST = D.handoverChecklist || [];
  const accountById = {};
  ACCOUNTS.forEach(function (a) { accountById[a.id] = a; });
  const BASE_PACK = window.PROSPECT_PACK || null;
  const EXTRA_PACK = window.PROSPECT_ADDITIONS || null;
  const PACK = mergePacks(BASE_PACK, EXTRA_PACK);
  const PACK_ROWS = PACK && Array.isArray(PACK.prospects) ? PACK.prospects.map(normalizePackRow) : [];
  const PACK_BY_ID = {};
  PACK_ROWS.forEach(function (r) { PACK_BY_ID[r.id] = r; });
  const PACK_PAGE_SIZE = 50;
  const TRIGGER_LABEL = {
    regulatory_deadline: "Regulatory deadline",
    merger_conversion: "Conversion under way",
    merger_recent: "Recent merger",
    integration_final: "Integration final phase",
    post_conversion: "After a conversion",
    regulatory_ongoing: "Ongoing regulation",
    none: "No trigger found"
  };
  const areaIdByName = {};
  AREAS.forEach(function (a) { areaIdByName[a.name] = a.id; });
  const processIdByName = {};
  Object.keys(PROCESSES).forEach(function (pid) { processIdByName[PROCESSES[pid].name] = pid; });
  const RESEARCH_PLATFORM_MAP = {
    "PULSE AI": "pulse",
    "PRISM AI": "prism",
    "Context.OS AI": "contextos",
    "EDGE OPS.AI": "edgeops",
    "INSIGHT HUB.AI": "insighthub"
  };
  const PLAY_RULES = [
    { re: /T\+1|post-trade|settlement|PSET|PSAF|SFT|clearing|depository|pledge|SWIFT|GLOSS/i, area: "cm", process: "posttrade" },
    { re: /AML|KYC|financial crime|sanction|Fenergo|CCD II/i, area: "risk", process: "aml" },
    { re: /IFRS\s?9|ALM|Basel|liquidity|regulatory reporting|SR 26-2/i, area: "risk", process: "risk" },
    { re: /DPDP|consent|lineage|reconciliation|recon|ledger|MRA|audit|CSCRF|data/i, area: "risk", process: "data" },
    { re: /DORA|resilience|cyber|incident|operational/i, area: "tech", process: "itops" },
    { re: /regression|QA|test|release|SDLC|agentic|CoreAdvance|conversion|integration|moderniz|legacy|application/i, area: "tech", process: "sdlc" },
    { re: /wealth|personaliz|INSIGHT|customer|retail|onboarding/i, area: "retail", process: "data" }
  ];
  const PLATFORM_FALLBACK = { pulse: ["tech", "sdlc"], prism: ["risk", "data"], contextos: ["tech", "sdlc"], edgeops: ["tech", "itops"], insighthub: ["retail", "data"] };

  const state = {
    view: "overview",
    offeringType: "all",
    offeringQuery: "",
    areaId: "retail",
    matrixMode: "area",
    matrixCell: null,
    marketId: "cm",
    playArea: "cm",
    playProcess: "risk",
    drawer: null,
    currentBrief: "",
    followUpSlots: [
      "Tuesday, 6 January 2027, 4:00–4:30 pm IST",
      "Wednesday, 7 January 2027, 11:00–11:30 am IST",
      "Friday, 8 January 2027, 5:00–5:30 pm IST"
    ],
    currentFollowUp: "",
    prospectsTab: PACK_ROWS.length ? "universe" : "accounts",
    prospectsRegion: "all",
    prospectsSegment: "all",
    prospectsPriority: "all",
    prospectsPlatform: "all",
    prospectsQuery: "",
    packRegion: "all",
    packTier: "all",
    packSegment: "all",
    packTrigger: "all",
    packStage: "all",
    packLead: "all",
    packScore: "all",
    packQuery: "",
    packPage: 0,
    regFilter: "all",
    accountContext: null
  };
  let lastFocus = null;
  let toastTimer = null;

  /* ---------------- helpers ---------------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function fitLabel(n) {
    if (n >= 3) return "Core";
    if (n === 2) return "Strong";
    if (n === 1) return "Adjacent";
    return "No direct fit";
  }

  function fitBadgeClass(n) {
    if (n >= 3) return "badge-core";
    if (n === 2) return "badge-strong";
    if (n === 1) return "badge-adj";
    return "badge-none";
  }

  function typeBadge(o) {
    return '<span class="badge ' + (o.type === "Platform" ? "badge-platform" : "badge-solution") + '">' + esc(o.type) + "</span>";
  }

  function areaMatches(o, areaId) {
    const area = areaById[areaId];
    if (!area) return [];
    return area.processes
      .map(function (pid) { return { pid: pid, fit: o.processFit[pid] || 0 }; })
      .filter(function (x) { return x.fit > 0; })
      .sort(function (a, b) { return b.fit - a.fit; });
  }

  function rankedForArea(areaId) {
    return OFFERINGS.map(function (o) {
      return { o: o, fit: o.areaFit[areaId] || 0, m: areaMatches(o, areaId) };
    }).sort(function (a, b) {
      return b.fit - a.fit || b.m.length - a.m.length || a.o.name.localeCompare(b.o.name);
    });
  }

  function topAreas(o, n) {
    return AREAS.map(function (a) { return { a: a, fit: o.areaFit[a.id] || 0 }; })
      .sort(function (x, y) { return y.fit - x.fit; })
      .slice(0, n || 3);
  }

  function bundleFor(areaId, processId) {
    const ranked = OFFERINGS.map(function (o) {
      return { o: o, fit: o.processFit[processId] || 0, area: o.areaFit[areaId] || 0 };
    }).filter(function (x) { return x.fit > 0; }).sort(function (a, b) {
      return b.fit - a.fit || b.area - a.area || (a.o.type === "Platform" ? -1 : 1) || a.o.name.localeCompare(b.o.name);
    });

    if (!ranked.length) return { lead: null, support: [] };

    const lead = ranked[0];
    const support = ranked.slice(1).filter(function (x) { return x.fit >= 2; }).slice(0, 2);

    if (support.length < 2) {
      const used = {};
      used[lead.o.id] = true;
      support.forEach(function (s) { used[s.o.id] = true; });
      const extra = OFFERINGS
        .filter(function (o) {
          return !used[o.id] && (o.type === "Platform" || o.id === "contextos") && (o.areaFit[areaId] || 0) >= 2 && (o.processFit[processId] || 0) >= 1;
        })
        .sort(function (a, b) { return (b.areaFit[areaId] || 0) - (a.areaFit[areaId] || 0); })
        .slice(0, 2 - support.length)
        .map(function (o) { return { o: o, fit: o.processFit[processId] || 0, area: o.areaFit[areaId] || 0 }; });
      extra.forEach(function (x) { support.push(x); });
    }

    return { lead: lead, support: support };
  }

  function whyText(lead, support, proc, area) {
    let text = lead.o.name + " is the closest fit for " + proc.name + " in " + area.name + " (" + lead.fit + "/3). " + lead.o.whyFit[0];
    if (support.length) {
      text += " " + support.map(function (s) { return s.o.name + " (" + s.o.category + ")"; }).join(" and ") +
        (support.length > 1 ? " sit" : " sits") + " around it to make the proposition executable in a regulated bank.";
    }
    text += " Start with a " + proc.poc.weeks + "-week PoC and measure " + proc.poc.metrics.slice(0, 3).join(", ") + ".";
    return text;
  }

  function showToast(message) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = message;
    t.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Copied to clipboard");
      }).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied to clipboard");
    } catch (err) {
      showToast("Copy failed — select the text and copy manually");
    }
    ta.remove();
  }

  /* ---------------- overview ---------------- */

  function renderOverview(el) {
    const platformCount = OFFERINGS.filter(function (o) { return o.type === "Platform"; }).length;
    const solutionCount = OFFERINGS.filter(function (o) { return o.type === "Solution"; }).length;
    const linkCount = OFFERINGS.reduce(function (n, o) {
      return n + Object.keys(o.processFit).filter(function (k) { return o.processFit[k] > 0; }).length;
    }, 0);
    const regionCounts = {};
    ACCOUNTS.forEach(function (a) { regionCounts[a.region] = (regionCounts[a.region] || 0) + 1; });

    const plays = [
      { area: "cm", process: "trading", title: "Capital markets release confidence", why: "Pulse + Context.OS on a live trading or risk release train: test coverage, release cycle time and an audit trail for every change." },
      { area: "risk", process: "risk", title: "Risk-data and regulatory-reporting confidence", why: "Prism + Context.OS on one risk-to-report chain — with Pulse for the release-quality layer. The same play fits NSSOL's OHACO and Summit reporting estate." },
      { area: "risk", process: "aml", title: "AML investigation capacity", why: "T-Rex + Prism on one alert queue: alerts closed per analyst, investigation time and decision traceability." },
      { area: "retail", process: "servicing", title: "Contact-centre first-call resolution", why: "Agent Assist + InsightHub on one queue: FCR, handling time and CSAT against a measured baseline." },
      { area: "tech", process: "sdlc", title: "AI-native SDLC governance", why: "Context.OS + Pulse + Modernize on one release train and application portfolio: faster delivery with an evidence trail." }
    ];

    el.innerHTML =
      '<div class="hero">' +
        '<div class="container">' +
          '<div class="hero-kicker">Portfolio companion · 25 December 2026</div>' +
          '<h1>Where Maveric’s AI portfolio fits — <em>and why</em></h1>' +
          '<p class="lede">A working map of ten AI platforms and solutions, the banking business areas and processes they serve, and the markets where each play can land. Built to turn a portfolio into plays a bank can test.</p>' +
          '<div class="hero-actions">' +
            '<button class="btn btn-magenta" data-goto="play">Build a play</button>' +
            '<button class="btn btn-ghost" data-goto="matrix">Explore the fit matrix</button>' +
            '<button class="btn btn-ghost" data-goto="markets">See the market fit</button>' +
            '<button class="btn btn-ghost" data-goto="guide">Discussion guide</button>' +
          '</div>' +
          '<div class="hero-stats">' +
            '<div class="hero-stat"><div class="num">' + OFFERINGS.length + '</div><div class="lbl">AI offerings — ' + platformCount + ' platforms and ' + solutionCount + ' solutions</div></div>' +
            '<div class="hero-stat"><div class="num">' + PROCESS_ORDER.length + '</div><div class="lbl">banking processes mapped across four domains and two horizontal functions</div></div>' +
            '<div class="hero-stat"><div class="num">' + linkCount + '</div><div class="lbl">offering-to-process links scored in the fit matrix</div></div>' +
            '<div class="hero-stat"><div class="num">' + ACCOUNTS.length + '</div><div class="lbl">researched accounts across six segments and four regions — see Prospects</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="container">' +
        '<div class="section">' +
          '<div class="callout"><h3>The portfolio in one sentence</h3><p>Maveric sells <strong>trust infrastructure for AI-first banking</strong>: four AI platforms that make data, quality, delivery and operations provable, plus six AI solutions that apply AI to a named banking process. The play is not “we do AI” — it is “we make AI provable where a regulator, auditor or customer is watching”.</p></div>' +
        '</div>' +

        '<div class="section">' +
          '<div class="callout"><h3>Real prospects, real triggers</h3><p>The research file names <strong>' + ACCOUNTS.length + ' accounts</strong> — ' + (regionCounts.US || 0) + ' US, ' + (regionCounts.India || 0) + ' India, ' + (regionCounts["Europe/UK"] || 0) + ' Europe/UK and ' + (regionCounts["Japan/APAC"] || 0) + ' Japan/APAC — with a trigger, a suggested 90-day PoC, the Big SI failure mode and a wedge. Open <a href="#prospects">Prospects</a> to filter by segment, priority or platform and turn any account into a play.</p><div class="btn-row" style="margin-top:10px"><button class="btn btn-sm" data-goto="prospects">Open Prospects</button></div></div>' +
        '</div>' +

        '<div class="section">' +
          '<div class="section-head"><div class="kicker">The argument</div><h2>Three theses behind the map</h2></div>' +
          '<div class="grid g3">' +
            '<div class="card thesis"><div class="num">01</div><h3>Trust is the wedge</h3><p>Bank AI adoption is no longer the constraint — industrialisation is. In EY’s 2025 survey, 47% of banks had rolled out GenAI and 90% were at beta-testing stage or further, yet only 16% had fully deployed agentic AI. Maveric’s platforms sit exactly where that gap is: provable data, quality, delivery and operations.</p></div>' +
            '<div class="card thesis"><div class="num">02</div><h3>Capital markets is the beachhead; Japan via NS Solutions is the multiplier</h3><p>More than 15 years with global investment banks, and a partner whose Financial Platform Division runs 15+ products across treasury, capital markets, ALM and IFRS — with Maveric named among its AI partners. Land in capital markets; scale through NSSOL’s installed base.</p></div>' +
            '<div class="card thesis"><div class="num">03</div><h3>Sell plays, not products</h3><p>Bundle a process-specific solution (Context.OS, T-Rex, Fraud Sight, Agent Assist, DSprawl, Modernize) with a trust platform (Prism, Pulse, EdgeOps, InsightHub). Every conversation starts with a business outcome and ends with a measurable PoC.</p></div>' +
          '</div>' +
        '</div>' +

        '<div class="section">' +
          '<div class="section-head"><div class="kicker">Starter plays</div><h2>Five plays to bring to the table</h2><p>Each play is generated from the same fit model as the rest of the app. Open one in the Play Builder to see the bundle, PoC scope and success metrics.</p></div>' +
          '<div class="grid g3" id="overviewPlays">' + plays.map(overviewPlayHtml).join("") + '</div>' +
        '</div>' +

        '<div class="section">' +
          '<div class="section-head"><div class="kicker">In the room</div><h2>How to use this with a bank</h2></div>' +
          '<div class="card"><div class="steps">' +
            '<div class="step"><div><h4>Start with market fit</h4><p>Pick the segment that matters most — capital markets, Japan via NS Solutions, or Tier-1 banks. Each segment has its market signals, entry plays and likely objections.</p></div></div>' +
            '<div class="step"><div><h4>Open the Play Builder</h4><p>Choose the business area and process. Show the bundle, the PoC scope and the success metrics — that is the “art of the possible” in one screen.</p></div></div>' +
            '<div class="step"><div><h4>Pick a real prospect</h4><p>Open Prospects, filter by region, segment or platform, and open an account. “Build this play” pre-fills the opportunity brief with the account and its research trigger.</p></div></div>' +
            '<div class="step"><div><h4>Use the fit matrix to prove it is portfolio-wide</h4><p>Switch between business-area and process views to show that the recommendation is not a single-product pitch — and to name the gaps honestly.</p></div></div>' +
            '<div class="step"><div><h4>Close with the discussion guide</h4><p>Use the guide for the questions to ask, a 90-day engagement plan and a follow-up note template you can edit and send.</p></div></div>' +
          '</div></div>' +
        '</div>' +

        '<div class="section">' +
          '<p class="note"><strong>What this is — and is not.</strong> This is an independent analysis built from Maveric’s public pages and third-party market research (see <a href="#sources">Sources</a>). It is not a Maveric Systems product or an official rating. Offering outcome figures are vendor-stated; fit scores, bundles and play recommendations are this app’s analysis.</p>' +
        '</div>' +
      '</div>';
  }

  function overviewPlayHtml(p) {
    const area = areaById[p.area];
    const proc = PROCESSES[p.process];
    const bundle = bundleFor(p.area, p.process);
    const items = [bundle.lead].concat(bundle.support).filter(Boolean);
    return '<div class="card play-card">' +
      '<div class="chips"><span class="badge badge-soft">' + esc(area.short) + '</span><span class="badge badge-soft">' + esc(proc.short) + '</span></div>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<p class="why">' + esc(p.why) + '</p>' +
      '<div class="chips">' + items.map(function (x) { return '<span class="chip">' + esc(x.o.name) + '</span>'; }).join("") + '</div>' +
      '<div class="foot"><span class="note">' + proc.poc.weeks + '-week PoC</span><button class="btn btn-sm" data-play-area="' + p.area + '" data-play-process="' + p.process + '">Open in Play Builder</button></div>' +
    '</div>';
  }

  /* ---------------- offerings ---------------- */

  function renderOfferings(el) {
    el.innerHTML =
      '<div class="container">' +
        '<div class="page-head">' +
          '<div class="kicker">The portfolio</div>' +
          '<h1>Ten AI offerings, one portfolio view</h1>' +
          '<p class="lede">Four platforms that make data, quality, delivery and operations provable; six solutions that apply AI to a named banking process. Open any card for the full analysis: problem, capabilities, outcomes, where it fits and why.</p>' +
        '</div>' +
        '<div class="toolbar">' +
          '<div class="pill-tabs" role="group" aria-label="Filter by offering type">' +
            '<button class="pill' + (state.offeringType === "all" ? " active" : "") + '" data-type="all">All</button>' +
            '<button class="pill' + (state.offeringType === "platform" ? " active" : "") + '" data-type="platform">Platforms</button>' +
            '<button class="pill' + (state.offeringType === "solution" ? " active" : "") + '" data-type="solution">Solutions</button>' +
          '</div>' +
          '<label class="sr-only" for="offeringSearch">Filter offerings</label>' +
          '<input id="offeringSearch" class="filter-input" type="search" placeholder="Filter by name, process or category…" value="' + esc(state.offeringQuery) + '">' +
          '<span class="count" id="offeringCount"></span>' +
        '</div>' +
        '<div id="offeringGrid" class="grid g3"></div>' +
        '<p class="note" style="margin-top:18px">Outcome figures are vendor-stated (Maveric public pages, accessed 25 Dec 2026). Fit ratings and the analysis around them are this app’s own. Each card links to the source page.</p>' +
      '</div>';

    const search = document.getElementById("offeringSearch");
    if (search) {
      search.addEventListener("input", function () {
        state.offeringQuery = search.value;
        renderOfferingGrid();
      });
    }
    renderOfferingGrid();
  }

  function renderOfferingGrid() {
    const grid = document.getElementById("offeringGrid");
    if (!grid) return;
    const q = state.offeringQuery.trim().toLowerCase();
    const list = OFFERINGS.filter(function (o) {
      const typeOk = state.offeringType === "all" || o.type.toLowerCase() === state.offeringType;
      if (!typeOk) return false;
      if (!q) return true;
      const hay = [o.name, o.category, o.tagline, o.what, o.problem]
        .concat(Object.keys(o.processFit).map(function (pid) { return PROCESSES[pid] ? PROCESSES[pid].name : ""; }))
        .join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    grid.innerHTML = list.length
      ? list.map(offeringCardHtml).join("")
      : '<p class="note">No offerings match that filter. Try “AML”, “capital markets”, “Prism” or “risk”.</p>';
    const count = document.getElementById("offeringCount");
    if (count) count.textContent = list.length + " of " + OFFERINGS.length + " offerings";
  }

  function offeringCardHtml(o) {
    const areas = topAreas(o, 3);
    const outs = o.outcomes.slice(0, 2);
    return '<article class="card offering-card" data-offering="' + o.id + '" tabindex="0" role="button" aria-label="Open analysis for ' + esc(o.name) + '">' +
      '<div class="card-top">' + typeBadge(o) + '<span class="badge badge-soft">' + esc(o.category) + '</span></div>' +
      '<h3>' + esc(o.name) + '</h3>' +
      '<p class="tagline">' + esc(o.tagline) + '</p>' +
      '<div class="stat-row">' + outs.map(function (x) {
        return '<div class="mini-stat"><div class="v">' + esc(x.value) + '</div><div class="l">' + esc(x.label) + '</div></div>';
      }).join("") + '</div>' +
      '<div class="chips">' + areas.map(function (x) {
        return '<span class="fit-chip f' + x.fit + '"><i></i>' + esc(x.a.short) + ' · ' + fitLabel(x.fit) + '</span>';
      }).join("") + '</div>' +
      '<span class="open">Open analysis →</span>' +
    '</article>';
  }

  /* ---------------- business areas ---------------- */

  function renderAreas(el) {
    el.innerHTML =
      '<div class="container">' +
        '<div class="page-head">' +
          '<div class="kicker">Demand map</div>' +
          '<h1>Business areas, processes and the offerings that fit</h1>' +
          '<p class="lede">Four focus domains and two horizontal functions. Pick an area to see its processes, why the timing matters, the offerings ranked by fit, and the play to open with.</p>' +
        '</div>' +
        '<div class="area-layout">' +
          '<div class="area-nav" id="areaNav" role="tablist" aria-label="Business areas"></div>' +
          '<div id="areaDetail"></div>' +
        '</div>' +
      '</div>';
    renderAreaNav();
    renderAreaDetail();
  }

  function renderAreaNav() {
    const nav = document.getElementById("areaNav");
    if (!nav) return;
    nav.innerHTML = AREAS.map(function (a) {
      const on = a.id === state.areaId;
      return '<button class="' + (on ? "active" : "") + '" data-area-btn="' + a.id + '" role="tab" aria-selected="' + (on ? "true" : "false") + '">' +
        '<span class="an-name">' + esc(a.name) + '</span><span class="an-kind">' + (a.kind === "domain" ? "Focus domain" : "Horizontal function") + '</span></button>';
    }).join("");
  }

  function renderAreaDetail() {
    const box = document.getElementById("areaDetail");
    if (!box) return;
    const area = areaById[state.areaId] || AREAS[0];
    const ranked = rankedForArea(area.id).filter(function (x) { return x.fit > 0; });
    const top3 = ranked.slice(0, 3);

    let html = '<div class="area-head">' +
      '<div><div class="chips" style="margin-bottom:8px"><span class="badge ' + (area.kind === "domain" ? "badge-platform" : "badge-teal") + '">' + (area.kind === "domain" ? "Focus domain" : "Horizontal function") + '</span></div>' +
      '<h2>' + esc(area.name) + '</h2><p class="tagline">' + esc(area.tagline) + '</p></div>' +
      '</div>' +
      '<p style="margin-top:12px;font-size:15px;color:#2C3F57">' + esc(area.description) + '</p>' +
      '<div class="chips" style="margin-top:12px">' + area.subsegments.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join("") + '</div>';

    html += '<div class="section"><div class="callout"><h3>Opening play</h3><p>' + esc(area.openingPlay) + '</p></div></div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Why now</div><h2>What is changing in this area</h2></div><div class="card"><ul style="list-style:none;display:grid;gap:8px">' +
      area.whyNow.map(function (w) { return '<li style="font-size:14px;color:#2C3F57;padding-left:16px;position:relative"><span style="position:absolute;left:0;top:8px;width:6px;height:6px;border-radius:50%;background:var(--magenta);display:inline-block"></span>' + esc(w) + '</li>'; }).join("") +
      '</ul></div></div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Portfolio fit</div><h2>Offerings ranked for ' + esc(area.name) + '</h2><p>Fit is the highest score across the area’s processes (3 = core, 2 = strong, 1 = adjacent). The rationale lists the processes that drive it.</p></div><div class="rank-list">' +
      ranked.map(function (x) {
        const meta = x.m.length
          ? "Via " + x.m.slice(0, 4).map(function (m) { return esc(PROCESSES[m.pid].short) + " (" + m.fit + ")"; }).join(", ") + (x.m.length > 4 ? " +" + (x.m.length - 4) + " more" : "")
          : "Area-level relevance";
        return '<div class="rank-row">' +
          '<button class="rname" data-offering="' + x.o.id + '">' + esc(x.o.name) + '</button>' +
          '<div class="rbar"><div class="bar' + (x.fit === 3 ? " b3" : "") + '"><i style="width:' + Math.round(x.fit / 3 * 100) + '%"></i></div><div class="rmeta">' + meta + '</div></div>' +
          '<span class="badge ' + fitBadgeClass(x.fit) + '">' + fitLabel(x.fit) + '</span>' +
        '</div>';
      }).join("") +
      '</div></div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Processes</div><h2>' + area.processes.length + ' processes in this area</h2><p>Each process links to the offerings that fit it. “Build a play” opens the Play Builder with this area and process pre-selected.</p></div><div class="proc-grid">' +
      area.processes.map(function (pid) {
        const proc = PROCESSES[pid];
        const fits = OFFERINGS.map(function (o) { return { o: o, fit: o.processFit[pid] || 0 }; })
          .filter(function (x) { return x.fit > 0; })
          .sort(function (a, b) { return b.fit - a.fit || a.o.name.localeCompare(b.o.name); })
          .slice(0, 3);
        return '<div class="proc-card">' +
          '<h4>' + esc(proc.name) + '</h4>' +
          '<p>' + esc(proc.description) + '</p>' +
          '<div class="chips">' + fits.map(function (x) { return '<span class="fit-chip f' + x.fit + '"><i></i>' + esc(x.o.shortName) + ' · ' + x.fit + '</span>'; }).join("") + '</div>' +
          '<div class="pfoot"><span class="note">' + proc.poc.weeks + '-week PoC</span><button class="link-btn" data-play-area="' + area.id + '" data-play-process="' + pid + '">Build a play →</button></div>' +
        '</div>';
      }).join("") +
      '</div></div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Whitespace</div><h2>Where the portfolio does not yet play</h2></div><div class="chips">' +
      area.whitespace.map(function (w) { return '<span class="chip">' + esc(w) + '</span>'; }).join("") +
      '</div><p class="note" style="margin-top:10px">Whitespace is where a customer need has no strong offering match. These are the candidates for reusable extensions or partner plays — useful to name openly in a solution consulting conversation.</p></div>';

    html += '<div class="section"><div class="btn-row"><button class="btn" data-play-area="' + area.id + '" data-play-process="' + (top3[0] ? top3[0].m[0].pid : area.processes[0]) + '">Build the lead play</button><button class="btn btn-outline" data-goto="matrix">See this area in the matrix</button></div></div>';

    box.innerHTML = html;
  }

  /* ---------------- fit matrix ---------------- */

  function renderMatrix(el) {
    el.innerHTML =
      '<div class="container">' +
        '<div class="page-head">' +
          '<div class="kicker">The map</div>' +
          '<h1>Fit matrix: offerings × business areas × processes</h1>' +
          '<p class="lede">Two views of the same scoring. The area view shows where each offering matters at a business level; the process view shows the exact process that drives the score. Select a cell for the rationale.</p>' +
        '</div>' +
        '<div class="toolbar">' +
          '<div class="segmented" role="tablist" aria-label="Matrix view">' +
            '<button class="seg' + (state.matrixMode === "area" ? " active" : "") + '" data-matrix="area" role="tab" aria-selected="' + (state.matrixMode === "area" ? "true" : "false") + '">By business area</button>' +
            '<button class="seg' + (state.matrixMode === "process" ? " active" : "") + '" data-matrix="process" role="tab" aria-selected="' + (state.matrixMode === "process" ? "true" : "false") + '">By process</button>' +
          '</div>' +
          '<div class="legend">' +
            '<span class="legend-item"><span class="swatch" style="background:#1F4E8C"></span>3 · Core</span>' +
            '<span class="legend-item"><span class="swatch" style="background:#C6DCF5"></span>2 · Strong</span>' +
            '<span class="legend-item"><span class="swatch" style="background:#EDF3F9"></span>1 · Adjacent</span>' +
            '<span class="legend-item"><span class="swatch" style="background:#FBFCFE"></span>No direct fit</span>' +
          '</div>' +
        '</div>' +
        '<div id="matrixWrap" class="matrix-wrap"></div>' +
        '<div id="matrixDetail" class="matrix-detail"></div>' +
        '<p class="note" style="margin-top:14px">Process scores are this app’s analysis of how directly an offering addresses a process (3 = core, 2 = strong, 1 = adjacent). Area scores are the highest score across the area’s processes, adjusted for relevance. They are a starting point for a conversation, not a Maveric rating.</p>' +
      '</div>';
    renderMatrixTable();
  }

  function matrixRowsHtml(mode) {
    const platforms = OFFERINGS.filter(function (o) { return o.type === "Platform"; });
    const solutions = OFFERINGS.filter(function (o) { return o.type === "Solution"; });
    const colCount = (mode === "area" ? AREAS.length : PROCESS_ORDER.length) + 1;
    let html = "";
    html += '<tr class="group-row"><th colspan="' + colCount + '">AI platforms</th></tr>';
    html += platforms.map(function (o) { return matrixRowHtml(o, mode); }).join("");
    html += '<tr class="group-row"><th colspan="' + colCount + '">AI solutions</th></tr>';
    html += solutions.map(function (o) { return matrixRowHtml(o, mode); }).join("");
    return html;
  }

  function matrixRowHtml(o, mode) {
    let cells = "";
    if (mode === "area") {
      cells = AREAS.map(function (a) {
        const fit = o.areaFit[a.id] || 0;
        const sel = state.matrixCell && state.matrixCell.offeringId === o.id && state.matrixCell.areaId === a.id;
        return '<td><button class="cell fit-' + fit + (sel ? " selected" : "") + '" data-offering="' + o.id + '" data-area="' + a.id + '"' +
          (fit === 0 ? ' tabindex="-1"' : "") +
          ' aria-label="' + esc(o.name) + ' in ' + esc(a.name) + ': ' + fitLabel(fit) + ' fit">' +
          '<span class="score">' + (fit || "·") + '</span><span class="cell-label">' + (fit ? fitLabel(fit) : "") + '</span></button></td>';
      }).join("");
    } else {
      cells = PROCESS_ORDER.map(function (pid) {
        const fit = o.processFit[pid] || 0;
        const sel = state.matrixCell && state.matrixCell.offeringId === o.id && state.matrixCell.processId === pid;
        return '<td><button class="cell fit-' + fit + (sel ? " selected" : "") + '" data-offering="' + o.id + '" data-process="' + pid + '"' +
          (fit === 0 ? ' tabindex="-1"' : "") +
          ' aria-label="' + esc(o.name) + ' in ' + esc(PROCESSES[pid].name) + ': ' + fitLabel(fit) + ' fit">' +
          '<span class="score">' + (fit || "·") + '</span></button></td>';
      }).join("");
    }
    return '<tr><th class="rowhead" scope="row"><button class="rh-name" data-offering="' + o.id + '">' + esc(o.name) + '</button><span class="rh-type">' + esc(o.type) + '</span></th>' + cells + '</tr>';
  }

  function renderMatrixTable() {
    const wrap = document.getElementById("matrixWrap");
    if (!wrap) return;
    const mode = state.matrixMode;
    let html;
    if (mode === "area") {
      html = '<table class="matrix"><thead><tr><th class="rowhead" scope="col">Offering</th>' +
        AREAS.map(function (a) { return '<th scope="col">' + esc(a.short) + '</th>'; }).join("") +
        '</tr></thead><tbody>' + matrixRowsHtml("area") + '</tbody></table>';
    } else {
      html = '<table class="matrix process"><thead><tr><th class="rowhead" scope="col">Offering</th>' +
        PROCESS_ORDER.map(function (pid) { return '<th class="colhead" scope="col"><span>' + esc(PROCESSES[pid].matrixShort) + '</span></th>'; }).join("") +
        '</tr></thead><tbody>' + matrixRowsHtml("process") + '</tbody></table>';
    }
    wrap.innerHTML = html;
    renderMatrixDetail();
  }

  function renderMatrixDetail() {
    const box = document.getElementById("matrixDetail");
    if (!box) return;
    const cell = state.matrixCell;
    if (!cell) {
      box.innerHTML = '<p class="note">Select a coloured cell to see why it scores the way it does, which processes drive the score, and the other offerings that fit the same need.</p>';
      return;
    }
    const o = offeringById[cell.offeringId];
    if (!o) return;

    if (cell.areaId) {
      const a = areaById[cell.areaId];
      const fit = o.areaFit[a.id] || 0;
      const matches = areaMatches(o, a.id);
      box.innerHTML =
        '<div class="card-top">' + typeBadge(o) + '<span class="badge ' + fitBadgeClass(fit) + '">' + fitLabel(fit) + ' fit</span></div>' +
        '<h3>' + esc(o.name) + ' × ' + esc(a.name) + '</h3>' +
        '<p class="md-sub">Area fit ' + fit + '/3. ' + (matches.length
          ? "Driven by: " + matches.map(function (m) { return esc(PROCESSES[m.pid].name) + " (" + m.fit + ")"; }).join(", ") + "."
          : "No direct process match in this area.") + '</p>' +
        '<p style="font-size:14.5px;color:#2C3F57">' + esc(o.whyFit[0]) + '</p>' +
        '<div class="btn-row" style="margin-top:12px">' +
          '<button class="btn btn-sm" data-offering="' + o.id + '">Open full analysis</button>' +
          '<button class="btn btn-sm btn-outline" data-play-area="' + a.id + '" data-play-process="' + (matches[0] ? matches[0].pid : a.processes[0]) + '">Build a play here</button>' +
        '</div>';
      return;
    }

    const pid = cell.processId;
    const proc = PROCESSES[pid];
    const fit = o.processFit[pid] || 0;
    const others = OFFERINGS.map(function (x) { return { o: x, fit: x.processFit[pid] || 0 }; })
      .filter(function (x) { return x.fit > 0 && x.o.id !== o.id; })
      .sort(function (a, b) { return b.fit - a.fit || a.o.name.localeCompare(b.o.name); })
      .slice(0, 5);

    box.innerHTML =
      '<div class="card-top">' + typeBadge(o) + '<span class="badge ' + fitBadgeClass(fit) + '">' + fitLabel(fit) + ' fit · ' + fit + '/3</span></div>' +
      '<h3>' + esc(o.name) + ' × ' + esc(proc.name) + '</h3>' +
      '<p class="md-sub">' + esc(proc.description) + '</p>' +
      '<p style="font-size:14.5px;color:#2C3F57">' + esc(o.whyFit[0]) + '</p>' +
      (others.length ? '<div class="detail-block"><h3 style="font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--blue-600);margin:14px 0 8px">Other offerings that fit this process</h3><ul>' +
        others.map(function (x) { return '<li><button class="link-btn" data-offering="' + x.o.id + '">' + esc(x.o.name) + '</button><span class="badge ' + fitBadgeClass(x.fit) + '">' + x.fit + ' · ' + fitLabel(x.fit) + '</span></li>'; }).join("") + '</ul></div>' : "") +
      '<div class="btn-row" style="margin-top:12px">' +
        '<button class="btn btn-sm" data-offering="' + o.id + '">Open full analysis</button>' +
        '<button class="btn btn-sm btn-outline" data-play-area="' + proc.areas[0] + '" data-play-process="' + pid + '">Build a play here</button>' +
      '</div>';
  }

  function onCellClick(cell) {
    const offeringId = cell.dataset.offering;
    const o = offeringById[offeringId];
    if (!o) return;
    if (cell.dataset.area) {
      if ((o.areaFit[cell.dataset.area] || 0) === 0) return;
      state.matrixCell = { offeringId: offeringId, areaId: cell.dataset.area };
    } else if (cell.dataset.process) {
      if ((o.processFit[cell.dataset.process] || 0) === 0) return;
      state.matrixCell = { offeringId: offeringId, processId: cell.dataset.process };
    } else {
      return;
    }
    renderMatrixTable();
  }

  /* ---------------- market fit ---------------- */

  function renderMarkets(el) {
    const market = D.markets.filter(function (m) { return m.id === state.marketId; })[0] || D.markets[0];
    const regionCounts = {};
    ACCOUNTS.forEach(function (a) { regionCounts[a.region] = (regionCounts[a.region] || 0) + 1; });
    el.innerHTML =
      '<div class="container">' +
        '<div class="page-head">' +
          '<div class="kicker">Where it fits and why</div>' +
          '<h1>Market fit: four places this portfolio can land</h1>' +
          '<p class="lede">A beachhead, a scale multiplier, a volume market and a reference-led growth market. Each view carries the market signal, the best-fit offerings, the entry plays and the objections you should expect.</p>' +
        '</div>' +
        '<div class="callout" style="margin-bottom:14px"><h3>' + ACCOUNTS.length + ' researched accounts behind these segments</h3><p>' + (regionCounts.US || 0) + ' US · ' + (regionCounts.India || 0) + ' India · ' + (regionCounts["Europe/UK"] || 0) + ' Europe/UK · ' + (regionCounts["Japan/APAC"] || 0) + ' Japan/APAC. Filter them in <a href="#prospects">Prospects</a>, or open an account to pre-fill a play.</p><div class="btn-row" style="margin-top:10px"><button class="btn btn-sm" data-goto="prospects">Open Prospects</button></div></div>' +
        '<div class="market-tabs" role="tablist" aria-label="Market segments">' +
          D.markets.map(function (m) {
            const on = m.id === market.id;
            return '<button class="market-tab' + (on ? " active" : "") + '" data-market="' + m.id + '" role="tab" aria-selected="' + (on ? "true" : "false") + '">' +
              '<span class="mt-k">' + esc(m.kicker) + '</span><span class="mt-n">' + esc(m.name) + '</span></button>';
          }).join("") +
        '</div>' +
        '<div id="marketDetail">' + marketDetailHtml(market) + '</div>' +
        battlecardHtml() + executiveObjectionsHtml() +
      '</div>';
  }

  function marketDetailHtml(m) {
    const fits = m.bestFit.map(function (id) { return offeringById[id]; }).filter(Boolean);

    let html = '<div class="card" style="margin-bottom:14px">' +
      '<div class="card-top"><span class="badge badge-solution">' + esc(m.kicker) + '</span></div>' +
      '<h2 style="font-size:clamp(24px,2.6vw,32px);margin-bottom:4px">' + esc(m.name) + '</h2>' +
      '<p class="muted" style="font-size:14.5px;margin-bottom:10px">' + esc(m.who) + '</p>' +
      '<p style="font-size:15px;color:#2C3F57">' + esc(m.why) + '</p>' +
    '</div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Signals</div><h2>What the market is telling us</h2><p>Third-party estimates and Maveric references. Forecasts differ by definition — read them as directional.</p></div><div class="signal-grid">' +
      m.signals.map(function (s) {
        return '<div class="signal"><div class="s-stat">' + esc(s.stat) + '</div><div class="s-text">' + esc(s.text) + '</div><div class="s-src">Source: <a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.source) + '</a></div></div>';
      }).join("") +
    '</div></div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Portfolio fit</div><h2>Best-fit offerings for this segment</h2></div><div class="chips">' +
      fits.map(function (o) { return '<button class="chip" data-offering="' + o.id + '" style="cursor:pointer">' + esc(o.name) + '</button>'; }).join("") +
    '</div></div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Entry plays</div><h2>How to open the conversation</h2></div><div class="grid g2">' +
      m.entryPlays.map(function (p, i) {
        return '<div class="entry-play"><div class="ep-num">' + (i + 1) + '</div><div><h4>' + esc(p.title) + '</h4><p>' + esc(p.detail) + '</p><div class="chips">' +
          p.offerings.map(function (id) { const o = offeringById[id]; return o ? '<button class="chip" data-offering="' + o.id + '" style="cursor:pointer">' + esc(o.name) + '</button>' : ''; }).join("") +
        '</div></div></div>';
      }).join("") +
    '</div></div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Objections</div><h2>What you will hear — and a way to answer</h2></div><div class="qa">' +
      m.objections.map(function (x) {
        return '<div class="qa-item"><div class="q">“' + esc(x.objection) + '”</div><div class="a">' + esc(x.response) + '</div></div>';
      }).join("") +
    '</div></div>';

    html += '<div class="section"><div class="section-head"><div class="kicker">Watch-outs</div><h2>What to get right</h2></div><div class="card"><ul style="list-style:none;display:grid;gap:8px">' +
      m.watchouts.map(function (w) { return '<li style="font-size:14px;color:#2C3F57;padding-left:16px;position:relative"><span style="position:absolute;left:0;top:8px;width:6px;height:6px;border-radius:50%;background:var(--magenta);display:inline-block"></span>' + esc(w) + '</li>'; }).join("") +
    '</ul></div></div>';

    return html;
  }


  /* ---------------- prospects (real research accounts) ---------------- */

  function fmtAcv(n) {
    return "$" + (Number(n) || 0).toFixed(1) + "M";
  }

  function segmentShort(seg) {
    const map = {
      "US Tier 3 ($10B–$50B)": "US Tier 3",
      "US Tier 4 ($1B–$10B)": "US Tier 4",
      "US Super-Regional M&A": "US Super-Regional",
      "India Banking & NBFC-UL": "India Banking & NBFC-UL",
      "Europe & UK Post-Trade/Core": "Europe & UK",
      "Japan/APAC NSSOL": "Japan/APAC NSSOL"
    };
    return map[seg] || seg;
  }

  function accountPlatformIds(a) {
    return (a.platforms || []).map(function (p) { return RESEARCH_PLATFORM_MAP[p]; }).filter(Boolean);
  }

  function accountPlay(a) {
    const text = [a.trigger, a.poc, a.core, a.scale].join(" ");
    for (let i = 0; i < PLAY_RULES.length; i++) {
      if (PLAY_RULES[i].re.test(text)) return { areaId: PLAY_RULES[i].area, processId: PLAY_RULES[i].process };
    }
    const ids = accountPlatformIds(a);
    for (let i = 0; i < ids.length; i++) {
      const fb = PLATFORM_FALLBACK[ids[i]];
      if (fb) return { areaId: fb[0], processId: fb[1] };
    }
    return { areaId: "tech", processId: "sdlc" };
  }

  function daysUntil(dateStr) {
    const target = new Date(dateStr + "T00:00:00");
    const now = new Date();
    return Math.ceil((target.getTime() - now.getTime()) / 86400000);
  }

  function kpiTile(value, label) {
    return '<div class="stat-tile"><div class="v">' + esc(value) + '</div><div class="l">' + esc(label) + '</div></div>';
  }

  function filteredAccounts() {
    const q = state.prospectsQuery.trim().toLowerCase();
    return ACCOUNTS.filter(function (a) {
      if (state.prospectsRegion !== "all" && a.region !== state.prospectsRegion) return false;
      if (state.prospectsSegment !== "all" && a.segment !== state.prospectsSegment) return false;
      if (state.prospectsPriority !== "all" && a.priority !== state.prospectsPriority) return false;
      if (state.prospectsPlatform !== "all" && (a.platforms || []).indexOf(state.prospectsPlatform) === -1) return false;
      if (q) {
        const hay = [a.name, a.segment, a.scale, a.core, a.trigger, a.poc, a.wedge, a.siFail, (a.platforms || []).join(" ")].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderProspects(el) {
    if (state.prospectsTab === "universe" && !PACK_ROWS.length) state.prospectsTab = "accounts";
    const tab = state.prospectsTab;
    const isUniverse = tab === "universe";
    const isCatalysts = tab === "catalysts";
    const head = isUniverse
      ? {
          kicker: "Prospect universe",
          h1: PACK_ROWS.length.toLocaleString("en-US") + " institutions, ranked and mapped to the portfolio",
          lede: "Every FDIC bank from $1B to $50B, 38 ECB-supervised banks and all 132 Indian banks, exchanges and depositories — plus researched additions: the top 50 US credit unions, UK, Swiss and Nordic banks, India NBFC-UL and urban cooperative banks. " + PACK_ROWS.length.toLocaleString("en-US") + " in all. Filter by region, tier, trigger or score; open a row for its facts, needs, entry play, PoC hypothesis and value hypothesis."
        }
      : isCatalysts
        ? {
            kicker: "Regulatory catalysts",
            h1: "What changes, when — and who it affects",
            lede: "Ten dated catalysts across the US, India, Europe/UK and Japan/APAC, with countdowns and the offerings they pull through."
          }
        : {
            kicker: "Curated research",
            h1: ACCOUNTS.length + " researched accounts, mapped to the portfolio",
            lede: "Six segments across the US, India, Europe/UK and Japan/APAC. Each account carries a trigger, a suggested 90-day PoC, the Big SI failure mode and a wedge. Filter by region, segment, priority or platform — then open an account and turn it into a play."
          };

    el.innerHTML =
      '<div class="container">' +
        '<div class="page-head">' +
          '<div class="kicker">' + esc(head.kicker) + '</div>' +
          '<h1>' + esc(head.h1) + '</h1>' +
          '<p class="lede">' + esc(head.lede) + '</p>' +
        '</div>' +
        '<div class="pill-tabs" style="margin:4px 0 18px" role="group" aria-label="Prospect views">' +
          (PACK_ROWS.length ? '<button class="pill' + (tab === "universe" ? " active" : "") + '" data-prospects-tab="universe">Universe · ' + PACK_ROWS.length.toLocaleString("en-US") + '</button>' : '') +
          '<button class="pill' + (tab === "accounts" ? " active" : "") + '" data-prospects-tab="accounts">Curated research · ' + ACCOUNTS.length + '</button>' +
          '<button class="pill' + (tab === "catalysts" ? " active" : "") + '" data-prospects-tab="catalysts">Regulatory catalysts · ' + REGULATORY.length + '</button>' +
        '</div>' +
        '<div id="prospectsBody"></div>' +
        '<p class="note" style="margin-top:16px">' + esc(isUniverse ? ((PACK.notice || "") + " Generated " + (PACK.generated || "") + ".") : (D.meta.prospectsNote || "")) + '</p>' +
      '</div>';
    renderProspectsBody();
  }

  function renderProspectsBody() {
    const body = document.getElementById("prospectsBody");
    if (!body) return;

    if (state.prospectsTab === "catalysts") {
      body.innerHTML = countdownHtml() + catalystsHtml();
      return;
    }

    if (state.prospectsTab === "universe") {
      renderUniverseBody();
      return;
    }

    const list = filteredAccounts();
    const totalAcv = ACCOUNTS.reduce(function (n, a) { return n + (Number(a.acv) || 0); }, 0);
    const high = ACCOUNTS.filter(function (a) { return a.priority === "High"; }).length;
    const regions = {};
    ACCOUNTS.forEach(function (a) { regions[a.region] = true; });
    const segments = {};
    ACCOUNTS.forEach(function (a) { segments[a.segment] = true; });

    body.innerHTML =
      '<div class="grid g4" style="margin-bottom:16px">' +
        kpiTile(ACCOUNTS.length, "accounts in the research") +
        kpiTile(high, "High priority") +
        kpiTile("$" + totalAcv.toFixed(1) + "M", "total ACV potential (research estimate)") +
        kpiTile(Object.keys(segments).length + " · " + Object.keys(regions).length, "segments · regions") +
      '</div>' +
      filtersHtml() +
      '<div id="heatmapWrap">' + heatmapHtml(list) + '</div>' +
      '<div id="accountResults"></div>';

    bindProspectFilters();
    renderAccountResults();
  }

  /* ---------------- prospect universe (1,170-institution pack) ---------------- */

  function mergePacks(base, extra) {
    if (!base) return extra || null;
    if (!extra) return base;
    const out = Object.assign({}, base);
    const extraRows = (extra.prospects || []).slice().sort(function (a, b) {
      return (b.score || 0) - (a.score || 0) || (b.size || 0) - (a.size || 0);
    }).map(function (r) { return Object.assign({}, r, { addition: true }); });
    out.prospects = (base.prospects || []).concat(extraRows);
    out.templates = Object.assign({}, base.templates || {}, extra.templates || {});
    out.sources = Object.assign({}, base.sources || {}, extra.sources || {});
    out.coverage = (base.coverage || []).concat(extra.coverage || []);
    out.notice = (base.notice || "") + " " + (extra.notice || "");
    out.generated = (base.generated || "") + " + additions " + (extra.generated || "");
    out.stages = base.stages || extra.stages || {};
    out.value_by_band = base.value_by_band || extra.value_by_band || {};
    const regionCounts = {};
    (base.prospects || []).forEach(function (r) { regionCounts[r.region] = (regionCounts[r.region] || 0) + 1; });
    const nextRank = (base.prospects || []).length;
    extraRows.forEach(function (r, i) {
      r.rank = nextRank + i + 1;
      regionCounts[r.region] = (regionCounts[r.region] || 0) + 1;
      r.rank_in_region = regionCounts[r.region];
    });
    return out;
  }

  function normalizePackRow(r) {
    const t = (PACK.templates || {})[r.tpl] || {};
    const ep = r.entry_play || t.entry_play || {};
    const val = r.value || (PACK.value_by_band || {})[r.band] || null;
    const src = PACK.sources || {};
    function fact(f) {
      const s = src[f.src] || {};
      return { text: f.text, source: f.source || s.source || "", date: f.date || s.date || "", url: f.url || s.url || "" };
    }
    return Object.assign({}, t, r, {
      segment: r.segment || t.segment || "",
      entry_play: ep,
      needs: r.needs || t.needs || [],
      hypothesis: r.hypothesis || t.hypothesis || "",
      poc_hypothesis: r.poc_hypothesis || t.poc_hypothesis || "",
      buyer_roles: r.buyer_roles || t.buyer_roles || [],
      value: val,
      facts: (r.facts || []).map(fact),
      listing: r.listing ? fact(r.listing) : null,
      trigger_type: r.trigger_type || "none"
    });
  }

  function packValue(r) { return r.value ? (Number(r.value.annual_value_usd) || 0) : 0; }
  function packWeight(r) { return Number((PACK.stages || {})[r.stage]) || 0; }

  function packFiltered() {
    const q = state.packQuery.trim().toLowerCase();
    return PACK_ROWS.filter(function (r) {
      if (state.packRegion !== "all" && r.region !== state.packRegion) return false;
      if (state.packTier !== "all" && r.tier !== state.packTier) return false;
      if (state.packSegment !== "all" && r.segment !== state.packSegment) return false;
      if (state.packTrigger !== "all" && r.trigger_type !== state.packTrigger) return false;
      if (state.packStage !== "all" && r.stage !== state.packStage) return false;
      if (state.packLead !== "all" && ((r.entry_play && r.entry_play.lead) || "") !== state.packLead) return false;
      if (state.packScore !== "all" && r.score < Number(state.packScore)) return false;
      if (q) {
        const hay = [r.account, r.country, r.segment, r.tier, r.region].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderUniverseBody() {
    const body = document.getElementById("prospectsBody");
    if (!body) return;
    const list = packFiltered();
    const totalValue = list.reduce(function (n, r) { return n + packValue(r); }, 0);
    const weighted = list.reduce(function (n, r) { return n + packValue(r) * packWeight(r); }, 0);
    const triggered = list.filter(function (r) { return r.trigger_type !== "none"; }).length;
    const stageSummary = Object.keys(PACK.stages || {}).map(function (k) { return k + " " + Math.round((PACK.stages[k] || 0) * 100) + "%"; }).join(" · ");
    const shown = list.length === PACK_ROWS.length
      ? PACK_ROWS.length.toLocaleString("en-US")
      : list.length.toLocaleString("en-US") + " of " + PACK_ROWS.length.toLocaleString("en-US");

    body.innerHTML =
      '<div class="grid g4" style="margin-bottom:16px">' +
        kpiTile(shown, "institutions") +
        kpiTile(triggered.toLocaleString("en-US"), "with a dated public trigger") +
        kpiTile(fmtMoney(totalValue), "value hypothesis · size-band estimates") +
        kpiTile(fmtMoney(weighted), "weighted by stage · " + stageSummary) +
      '</div>' +
      packFiltersHtml() +
      '<div id="packHeatWrap">' + packHeatmapHtml(list) + '</div>' +
      '<div id="packResults"></div>' +
      packCoverageHtml();

    bindPackFilters();
    renderPackResults();
  }

  function packFiltersHtml() {
    function uniq(fn) {
      const out = [];
      PACK_ROWS.forEach(function (r) { const v = fn(r); if (v && out.indexOf(v) === -1) out.push(v); });
      return out.sort();
    }
    const regions = uniq(function (r) { return r.region; });
    const tiers = uniq(function (r) { return r.tier; });
    const segments = uniq(function (r) { return r.segment; });
    const triggers = uniq(function (r) { return r.trigger_type; });
    const stages = Object.keys(PACK.stages || {});
    const leads = uniq(function (r) { return r.entry_play && r.entry_play.lead; });
    function opts(values, current, allLabel, labelFn) {
      return '<option value="all"' + (current === "all" ? " selected" : "") + '>' + esc(allLabel) + '</option>' +
        values.map(function (v) { return '<option value="' + esc(v) + '"' + (v === current ? " selected" : "") + '>' + esc(labelFn ? labelFn(v) : v) + '</option>'; }).join("");
    }
    return '<div class="toolbar">' +
      '<select id="packRegion" class="filter-input filter-select" aria-label="Filter by region">' + opts(regions, state.packRegion, "All regions") + '</select>' +
      '<select id="packTier" class="filter-input filter-select" aria-label="Filter by tier">' + opts(tiers, state.packTier, "All tiers") + '</select>' +
      '<select id="packSegment" class="filter-input filter-select" aria-label="Filter by segment">' + opts(segments, state.packSegment, "All segments") + '</select>' +
      '<select id="packTrigger" class="filter-input filter-select" aria-label="Filter by trigger">' + opts(triggers, state.packTrigger, "Any trigger", function (v) { return TRIGGER_LABEL[v] || v; }) + '</select>' +
      '<select id="packStage" class="filter-input filter-select" aria-label="Filter by stage">' + opts(stages, state.packStage, "All stages") + '</select>' +
      '<select id="packLead" class="filter-input filter-select" aria-label="Filter by lead offering">' + opts(leads, state.packLead, "All lead offerings") + '</select>' +
      '<select id="packScore" class="filter-input filter-select" aria-label="Filter by minimum score">' + opts(["80", "60", "40"], state.packScore, "Any score", function (v) { return v + " and above"; }) + '</select>' +
      '<input id="packSearch" class="filter-input" type="search" placeholder="Search name, country or segment…" value="' + esc(state.packQuery) + '" aria-label="Search institutions">' +
      '<button class="btn btn-sm btn-outline" id="packReset">Reset</button>' +
      '<span class="count" id="packCount"></span>' +
    '</div>';
  }

  function bindPackFilters() {
    [["packRegion", "packRegion"], ["packTier", "packTier"], ["packSegment", "packSegment"], ["packTrigger", "packTrigger"], ["packStage", "packStage"], ["packLead", "packLead"], ["packScore", "packScore"]].forEach(function (pair) {
      const el = document.getElementById(pair[0]);
      if (el) el.addEventListener("change", function () { state[pair[1]] = el.value; state.packPage = 0; updatePackResults(); });
    });
    const search = document.getElementById("packSearch");
    if (search) search.addEventListener("input", function () { state.packQuery = search.value; state.packPage = 0; updatePackResults(); });
    const reset = document.getElementById("packReset");
    if (reset) reset.addEventListener("click", function () {
      state.packRegion = "all"; state.packTier = "all"; state.packSegment = "all"; state.packTrigger = "all"; state.packStage = "all"; state.packLead = "all"; state.packScore = "all"; state.packQuery = ""; state.packPage = 0;
      renderUniverseBody();
    });
  }

  function updatePackResults() {
    const heat = document.getElementById("packHeatWrap");
    if (heat) heat.innerHTML = packHeatmapHtml(packFiltered());
    renderPackResults();
  }

  function packRowHtml(r) {
    const ep = r.entry_play || {};
    const val = packValue(r);
    const firstDate = r.facts && r.facts[0] && r.facts[0].date ? r.facts[0].date : "";
    return '<tr class="pack-row" data-pack-id="' + r.id + '" tabindex="0" aria-label="Open ' + esc(r.account) + '">' +
      '<td>' + esc(r.rank) + '<div class="small muted">' + esc(r.region) + ' #' + esc(r.rank_in_region) + '</div></td>' +
      '<td><strong>' + esc(r.account) + '</strong>' + (r.researched ? ' <span class="badge badge-solution">Researched</span>' : '') + (r.addition ? ' <span class="badge badge-amber">Added</span>' : '') + '<div class="small muted">' + esc([r.country, r.segment].filter(Boolean).join(" · ")) + '</div></td>' +
      '<td>' + esc(r.tier) + (r.assets ? '<div class="small muted">' + esc(r.assets) + '</div>' : '') + '</td>' +
      '<td><strong>' + esc(r.score) + '</strong></td>' +
      '<td>' + esc(TRIGGER_LABEL[r.trigger_type] || r.trigger_type) + (firstDate ? '<div class="small muted">' + esc(firstDate) + '</div>' : '') + '</td>' +
      '<td>' + esc(ep.lead || "—") + '<div class="small muted">' + esc(ep.process || "") + '</div></td>' +
      '<td>' + fmtMoney(val) + '<div class="small muted">weighted ' + fmtMoney(val * packWeight(r)) + '</div></td>' +
      '<td><span class="badge badge-soft">' + esc(r.stage) + '</span></td>' +
    '</tr>';
  }

  function renderPackResults() {
    const box = document.getElementById("packResults");
    if (!box) return;
    const list = packFiltered();
    const pages = Math.max(1, Math.ceil(list.length / PACK_PAGE_SIZE));
    if (state.packPage > pages - 1) state.packPage = pages - 1;
    if (state.packPage < 0) state.packPage = 0;
    const start = state.packPage * PACK_PAGE_SIZE;
    const slice = list.slice(start, start + PACK_PAGE_SIZE);
    const count = document.getElementById("packCount");
    if (count) count.textContent = list.length.toLocaleString("en-US") + " of " + PACK_ROWS.length.toLocaleString("en-US") + " institutions";

    let html = '<div class="tablewrap"><table class="demo-table pack-table"><thead><tr><th>#</th><th>Institution</th><th>Tier</th><th>Score</th><th>Trigger</th><th>Lead offering</th><th>Value hypothesis</th><th>Stage</th></tr></thead><tbody>';
    html += slice.length ? slice.map(packRowHtml).join("") : '<tr><td colspan="8" class="note">No institutions match these filters.</td></tr>';
    html += '</tbody></table></div>';
    if (list.length > PACK_PAGE_SIZE) {
      html += '<div class="pager"><button class="btn btn-sm btn-outline" data-pack-page="-1"' + (state.packPage === 0 ? " disabled" : "") + '>Previous</button><span class="note">Page ' + (state.packPage + 1) + ' of ' + pages + ' · ' + (start + 1) + '–' + Math.min(list.length, start + PACK_PAGE_SIZE) + ' of ' + list.length.toLocaleString("en-US") + '</span><button class="btn btn-sm btn-outline" data-pack-page="1"' + (state.packPage >= pages - 1 ? " disabled" : "") + '>Next</button></div>';
    }
    box.innerHTML = html;
  }

  function packHeatmapHtml(list) {
    const leads = [];
    PACK_ROWS.forEach(function (r) { const l = r.entry_play && r.entry_play.lead; if (l && leads.indexOf(l) === -1) leads.push(l); });
    leads.sort(function (a, b) {
      return PACK_ROWS.filter(function (r) { return r.entry_play && r.entry_play.lead === b; }).length - PACK_ROWS.filter(function (r) { return r.entry_play && r.entry_play.lead === a; }).length;
    });
    const regions = [];
    PACK_ROWS.forEach(function (r) { if (regions.indexOf(r.region) === -1) regions.push(r.region); });
    const counts = {};
    let max = 1;
    regions.forEach(function (reg) {
      leads.forEach(function (l) {
        const n = list.filter(function (r) { return r.region === reg && r.entry_play && r.entry_play.lead === l; }).length;
        counts[reg + "|" + l] = n;
        if (n > max) max = n;
      });
    });
    let html = '<div class="card" style="margin:14px 0"><div class="card-top"><h3 style="margin:0;font-size:17px">Lead offering by region</h3><span class="note">Institutions in the current filter · click a cell to filter</span></div><div class="tablewrap"><table class="demo-table heat-table"><thead><tr><th>Region</th>' +
      leads.map(function (l) { return '<th>' + esc(l) + '</th>'; }).join("") + '<th>Total</th></tr></thead><tbody>';
    regions.forEach(function (reg) {
      const total = list.filter(function (r) { return r.region === reg; }).length;
      html += '<tr><td>' + esc(reg) + '</td>' + leads.map(function (l) {
        const n = counts[reg + "|" + l];
        const alpha = 0.06 + 0.18 * (n / max);
        return '<td><button class="heat-cell" data-pack-heat-region="' + esc(reg) + '" data-pack-heat-lead="' + esc(l) + '" style="background:rgba(31,78,140,' + alpha.toFixed(2) + ')" aria-label="' + esc(reg) + ' institutions with lead ' + esc(l) + ': ' + n + '">' + n + '</button></td>';
      }).join("") + '<td><strong>' + total + '</strong></td></tr>';
    });
    html += '</tbody></table></div></div>';
    return html;
  }

  function packCoverageHtml() {
    if (!PACK.coverage || !PACK.coverage.length) return "";
    return '<details class="card" style="margin-top:14px"><summary style="cursor:pointer;font-weight:700;font-size:14px">Coverage: what the pack includes and leaves out</summary><ul style="margin-top:8px">' +
      PACK.coverage.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") + '</ul></details>';
  }

  function packDrawerHtml(r) {
    const ep = r.entry_play || {};
    const val = r.value;
    const scoreParts = r.score_parts || {};
    const facts = (r.facts || []).map(function (f) {
      return '<li>' + esc(f.text) + (f.url ? ' <a href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">' + esc(f.source || "source") + '</a>' : (f.source ? ' <span class="note">' + esc(f.source) + '</span>' : '')) + (f.date ? ', ' + esc(f.date) : '') + '</li>';
    }).join("");
    const needs = (r.needs || []).map(function (n) {
      return '<li><strong>' + esc(n.title) + '</strong> — ' + esc(n.decision || '') + (n.platforms && n.platforms.length ? ' on ' + esc(n.platforms.join(', ')) : '') + (n.gaps && n.gaps.length ? ' (gap: ' + esc(n.gaps.join(', ')) + ')' : '') + '</li>';
    }).join("");
    const valueHtml = val
      ? '<div class="stat-grid" style="margin-top:10px">' +
          '<div class="stat-tile"><div class="v">' + fmtMoney(val.annual_value_usd) + '</div><div class="l">annual value hypothesis (size band ' + esc(val.band) + ')</div></div>' +
          '<div class="stat-tile"><div class="v">' + fmtMoney(val.year_one_net_usd) + '</div><div class="l">year-one net</div></div>' +
          '<div class="stat-tile"><div class="v">' + (val.payback_months == null ? '—' : esc(val.payback_months) + ' mo') + '</div><div class="l">simple payback</div></div>' +
          '<div class="stat-tile"><div class="v">' + esc(val.inputs.volume_per_day) + '</div><div class="l">cases/day assumption</div></div>' +
        '</div><p class="note" style="margin-top:8px">' + esc(val.note || '') + '</p>'
      : '<p class="note">No value hypothesis for this band.</p>';

    return '<div class="drawer-backdrop"></div>' +
      '<aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="packTitle">' +
        '<div class="drawer-top"><span class="dt-label">Prospect analysis</span><button class="drawer-close" aria-label="Close institution">×</button></div>' +
        '<div class="drawer-head">' +
          '<div class="chips"><span class="badge badge-soft">' + esc(r.region) + '</span><span class="badge badge-soft">' + esc(r.tier) + '</span><span class="badge badge-soft">' + esc(r.segment) + '</span><span class="badge badge-solution">Score ' + esc(r.score) + '</span>' + (r.addition ? '<span class="badge badge-amber">Researched addition</span>' : '') + '</div>' +
          '<h2 id="packTitle">' + esc(r.account) + '</h2>' +
          '<p class="tagline">' + esc([r.country, r.assets, 'Rank ' + r.rank, r.region + ' #' + r.rank_in_region].filter(Boolean).join(' · ')) + '</p>' +
        '</div>' +
        '<div class="detail-block"><h3>Score</h3><p>' + esc(r.score) + ' — trigger ' + esc(scoreParts.trigger) + ', recency ' + esc(scoreParts.recency) + ', fit ' + esc(scoreParts.fit) + ' (40/20/40).</p></div>' +
        '<div class="detail-block"><h3>Trigger and sources</h3>' + (facts ? '<ul>' + facts + '</ul>' : '<p class="note">No dated trigger found in the sources used.</p>') + (r.listing ? '<p class="note" style="margin-top:6px">Register listing: ' + esc(r.listing.text) + (r.listing.url ? ' — <a href="' + esc(r.listing.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.listing.source) + '</a>' : '') + '</p>' : '') + '</div>' +
        '<div class="detail-block"><h3>Hypothesis</h3><p>' + esc(r.hypothesis) + '</p></div>' +
        '<div class="detail-block"><h3>Buyer roles</h3><div class="chips">' + (r.buyer_roles || []).map(function (b) { return '<span class="chip">' + esc(b) + '</span>'; }).join('') + '</div></div>' +
        '<div class="detail-block"><h3>Needs and platform decisions</h3><ul>' + needs + '</ul></div>' +
        '<div class="detail-block"><h3>Entry play</h3><div class="chips"><span class="chip">Lead: ' + esc(ep.lead || '—') + '</span>' + (ep.support || []).map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('') + '<span class="badge badge-soft">' + esc(ep.process || '') + '</span></div><p style="margin-top:8px"><strong>' + esc(ep.area || '') + '</strong></p><p class="note">' + esc(ep.poc_scope || '') + ' · ' + esc(ep.poc_weeks || '') + ' weeks</p><div class="btn-row" style="margin-top:10px"><button class="btn btn-sm" data-pack-play="' + r.id + '">Build this play for ' + esc(r.account) + '</button></div></div>' +
        '<div class="detail-block"><h3>Value hypothesis <span class="badge badge-amber">Size-band estimate</span></h3>' + valueHtml + '</div>' +
        '<div class="detail-block"><h3>Opening questions</h3><ul>' + (ep.questions || []).map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="drawer-foot"><span class="src">Prospect pack generated ' + esc(PACK.generated || '') + ' · ' + esc(PACK.notice || '') + '</span></div>' +
      '</aside>';
  }

  function openPackDrawer(id) {
    const r = PACK_BY_ID[id];
    if (!r) return;
    lastFocus = document.activeElement;
    state.drawer = "pack:" + id;
    const drawer = document.getElementById("drawer");
    drawer.innerHTML = packDrawerHtml(r);
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    const close = drawer.querySelector(".drawer-close");
    if (close) close.focus();
  }

  function playForPackRow(id) {
    const r = PACK_BY_ID[id];
    if (!r) return;
    const ep = r.entry_play || {};
    let areaId = areaIdByName[ep.area] || null;
    let processId = processIdByName[ep.process] || null;
    if (!areaId || !processId) {
      const rec = accountPlay({ trigger: [r.hypothesis, (r.facts || []).map(function (f) { return f.text; }).join(" ")].join(" "), poc: r.poc_hypothesis, core: r.segment, scale: r.assets || "" });
      areaId = rec.areaId;
      processId = rec.processId;
    }
    const factText = r.facts && r.facts.length ? r.facts[0].text : r.hypothesis;
    state.accountContext = {
      name: r.account,
      segment: r.tier + " · " + r.segment,
      priority: r.score >= 80 ? "High" : r.score >= 60 ? "Medium" : "Opportunity",
      timeline: r.stage,
      trigger: factText,
      poc: r.poc_hypothesis || ep.poc_scope || ""
    };
    state.playArea = areaId;
    state.playProcess = processId;
    state.playKey = areaId + "|" + processId;
    state.brief = defaultBrief(areaById[areaId], PROCESSES[processId]);
    closeDrawer();
    setView("play");
  }

  function filtersHtml() {
    const regions = [];
    const segments = [];
    ACCOUNTS.forEach(function (a) { if (regions.indexOf(a.region) === -1) regions.push(a.region); if (segments.indexOf(a.segment) === -1) segments.push(a.segment); });
    const platforms = Object.keys(RESEARCH_PLATFORM_MAP);
    function opts(values, current, allLabel, labelFn) {
      return '<option value="all"' + (current === "all" ? " selected" : "") + '>' + esc(allLabel) + '</option>' +
        values.map(function (v) {
          return '<option value="' + esc(v) + '"' + (v === current ? " selected" : "") + '>' + esc(labelFn ? labelFn(v) : v) + '</option>';
        }).join("");
    }
    return '<div class="toolbar">' +
      '<select id="prosRegion" class="filter-input filter-select" aria-label="Filter by region">' + opts(regions, state.prospectsRegion, "All regions") + '</select>' +
      '<select id="prosSegment" class="filter-input filter-select" aria-label="Filter by segment">' + opts(segments, state.prospectsSegment, "All segments", segmentShort) + '</select>' +
      '<select id="prosPriority" class="filter-input filter-select" aria-label="Filter by priority">' + opts(["High", "Medium", "Opportunistic"], state.prospectsPriority, "All priorities") + '</select>' +
      '<select id="prosPlatform" class="filter-input filter-select" aria-label="Filter by platform">' + opts(platforms, state.prospectsPlatform, "All platforms") + '</select>' +
      '<input id="prosSearch" class="filter-input" type="search" placeholder="Search account, trigger or core…" value="' + esc(state.prospectsQuery) + '" aria-label="Search accounts">' +
      '<button class="btn btn-sm btn-outline" id="prosReset">Reset</button>' +
      '<span class="count" id="prosCount"></span>' +
    '</div>';
  }

  function heatmapHtml(list) {
    const platforms = Object.keys(RESEARCH_PLATFORM_MAP);
    const segments = [];
    ACCOUNTS.forEach(function (a) { if (segments.indexOf(a.segment) === -1) segments.push(a.segment); });
    const counts = {};
    let max = 1;
    segments.forEach(function (seg) {
      platforms.forEach(function (p) {
        const n = list.filter(function (a) { return a.segment === seg && (a.platforms || []).indexOf(p) !== -1; }).length;
        counts[seg + "|" + p] = n;
        if (n > max) max = n;
      });
    });
    let html = '<div class="card" style="margin:14px 0"><div class="card-top"><h3 style="margin:0;font-size:17px">Platform demand heatmap</h3><span class="note">Accounts in the current filter · click a cell to filter. Platform labels follow the research file; Portfolio Compass lists Context.OS as a CIO solution.</span></div><div class="tablewrap"><table class="demo-table heat-table"><thead><tr><th>Segment</th>' +
      platforms.map(function (p) { return '<th>' + esc(p) + '</th>'; }).join("") + '<th>Total</th></tr></thead><tbody>';
    segments.forEach(function (seg) {
      const total = list.filter(function (a) { return a.segment === seg; }).length;
      html += '<tr><td>' + esc(segmentShort(seg)) + '</td>' + platforms.map(function (p) {
        const n = counts[seg + "|" + p];
        const alpha = 0.06 + 0.18 * (n / max);
        return '<td><button class="heat-cell" data-heat-seg="' + esc(seg) + '" data-heat-plat="' + esc(p) + '" style="background:rgba(31,78,140,' + alpha.toFixed(2) + ')" aria-label="' + esc(seg) + ' accounts using ' + esc(p) + ': ' + n + '">' + n + '</button></td>';
      }).join("") + '<td><strong>' + total + '</strong></td></tr>';
    });
    html += '</tbody></table></div></div>';
    return html;
  }

  function accountCardHtml(a) {
    const pri = a.priority === "High" ? "badge-solution" : a.priority === "Medium" ? "badge-strong" : "badge-adj";
    return '<article class="card account-card" data-account="' + a.id + '" tabindex="0" role="button" aria-label="Open account ' + esc(a.name) + '">' +
      '<div class="card-top"><span class="badge ' + pri + '">' + esc(a.priority) + '</span><span class="badge badge-soft">' + esc(segmentShort(a.segment)) + '</span></div>' +
      '<h3>' + esc(a.name) + '</h3>' +
      '<p class="account-meta">' + esc(a.scale) + ' · ' + esc(a.core) + '</p>' +
      '<p class="account-trigger">' + esc(a.trigger) + '</p>' +
      '<div class="chips">' + (a.platforms || []).map(function (p) { return '<span class="chip">' + esc(p) + '</span>'; }).join("") + '</div>' +
      '<div class="account-foot"><span><strong>' + fmtAcv(a.acv) + '</strong> ACV potential · ' + esc(a.timeline) + '</span><span class="open">Open account →</span></div>' +
    '</article>';
  }

  function renderAccountResults() {
    const box = document.getElementById("accountResults");
    if (!box) return;
    const list = filteredAccounts();
    const count = document.getElementById("prosCount");
    if (count) count.textContent = list.length + " of " + ACCOUNTS.length + " accounts";
    box.innerHTML = list.length
      ? '<div class="grid g2">' + list.map(accountCardHtml).join("") + '</div>'
      : '<p class="note">No accounts match those filters. Reset and try another segment.</p>';
  }

  function updateProspectsResults() {
    const heat = document.getElementById("heatmapWrap");
    if (heat) heat.innerHTML = heatmapHtml(filteredAccounts());
    renderAccountResults();
  }

  function bindProspectFilters() {
    [["prosRegion", "prospectsRegion"], ["prosSegment", "prospectsSegment"], ["prosPriority", "prospectsPriority"], ["prosPlatform", "prospectsPlatform"]].forEach(function (pair) {
      const el = document.getElementById(pair[0]);
      if (el) el.addEventListener("change", function () { state[pair[1]] = el.value; updateProspectsResults(); });
    });
    const search = document.getElementById("prosSearch");
    if (search) search.addEventListener("input", function () { state.prospectsQuery = search.value; updateProspectsResults(); });
    const reset = document.getElementById("prosReset");
    if (reset) reset.addEventListener("click", function () {
      state.prospectsRegion = "all"; state.prospectsSegment = "all"; state.prospectsPriority = "all"; state.prospectsPlatform = "all"; state.prospectsQuery = "";
      renderProspectsBody();
    });
  }

  function countdownHtml() {
    if (!COUNTDOWNS.length) return "";
    return '<div class="grid g4" style="margin-bottom:16px">' + COUNTDOWNS.map(function (c) {
      const d = daysUntil(c.date);
      return '<div class="stat-tile"><div class="v">' + (d >= 0 ? d + " days" : "Passed") + '</div><div class="l">' + esc(c.label) + '</div></div>';
    }).join("") + '</div>';
  }

  function catalystsHtml() {
    const regions = ["all"];
    REGULATORY.forEach(function (r) { if (regions.indexOf(r.region) === -1) regions.push(r.region); });
    const list = REGULATORY.filter(function (r) { return state.regFilter === "all" || r.region === state.regFilter; });
    let html = '<div class="toolbar"><div class="pill-tabs" role="group" aria-label="Filter catalysts by region">' +
      regions.map(function (r) { return '<button class="pill' + (state.regFilter === r ? " active" : "") + '" data-reg-filter="' + esc(r) + '">' + (r === "all" ? "All regions" : esc(r)) + '</button>'; }).join("") +
      '</div><span class="count">' + list.length + ' of ' + REGULATORY.length + ' catalysts</span></div>';
    html += '<div class="grid g2">' + list.map(function (r) {
      return '<div class="card"><div class="card-top"><span class="badge badge-soft">' + esc(r.region) + '</span><span class="badge badge-amber">' + esc(r.date) + '</span></div><h3>' + esc(r.title) + '</h3><p>' + esc(r.desc) + '</p><div class="chips">' +
        (r.plats || []).map(function (p) {
          const id = RESEARCH_PLATFORM_MAP[p];
          return id ? '<button class="chip" data-offering="' + id + '">' + esc(p) + '</button>' : '<span class="chip">' + esc(p) + '</span>';
        }).join("") + '</div></div>';
    }).join("") + '</div>';
    return html;
  }

  function battlecardHtml() {
    if (!BATTLECARD.length) return "";
    return '<div class="section"><div class="section-head"><div class="kicker">Executive battlecard</div><h2>Why Maveric wins — from the research</h2><p>Five dimensions from the attached research file. Validate the claims before using them in a live conversation.</p></div><div class="card"><div class="tablewrap"><table class="demo-table"><thead><tr><th>Dimension</th><th>Big SI / T&amp;M</th><th>Core vendor / captive</th><th>Maveric wedge</th></tr></thead><tbody>' +
      BATTLECARD.map(function (row) { return '<tr>' + row.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join("") + '</tr>'; }).join("") +
      '</tbody></table></div></div></div>';
  }

  function executiveObjectionsHtml() {
    if (!EXEC_OBJECTIONS.length) return "";
    return '<div class="section"><div class="section-head"><div class="kicker">C-suite objections</div><h2>What they will ask — and a way to answer</h2><p>Role-specific talk tracks from the research file. Use them as prompts, not scripts.</p></div><div class="qa">' +
      EXEC_OBJECTIONS.map(function (o) {
        return '<div class="qa-item"><span class="badge badge-soft">' + esc(o.role) + '</span><div class="q" style="margin-top:6px">' + esc(o.q) + '</div><div class="a">' + esc(o.a) + '</div></div>';
      }).join("") + '</div></div>';
  }

  function accountDrawerHtml(a) {
    const rec = accountPlay(a);
    const area = areaById[rec.areaId];
    const proc = PROCESSES[rec.processId];
    const bundle = bundleFor(rec.areaId, rec.processId);
    const items = [bundle.lead].concat(bundle.support).filter(Boolean);
    const regs = REGULATORY.filter(function (r) { return r.region === a.region; });
    const pri = a.priority === "High" ? "badge-solution" : a.priority === "Medium" ? "badge-strong" : "badge-adj";

    return '<div class="drawer-backdrop"></div>' +
      '<aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="accountTitle">' +
        '<div class="drawer-top"><span class="dt-label">Prospect analysis</span><button class="drawer-close" aria-label="Close account">×</button></div>' +
        '<div class="drawer-head">' +
          '<div class="chips"><span class="badge badge-soft">' + esc(a.region) + '</span><span class="badge badge-soft">' + esc(a.segment) + '</span><span class="badge ' + pri + '">' + esc(a.priority) + ' priority</span></div>' +
          '<h2 id="accountTitle">' + esc(a.name) + '</h2>' +
          '<p class="tagline">' + esc(a.scale) + ' · ' + esc(a.core) + ' · ' + esc(a.timeline) + '</p>' +
        '</div>' +
        '<div class="stat-grid" style="margin-top:14px">' +
          '<div class="stat-tile"><div class="v">' + fmtAcv(a.acv) + '</div><div class="l">ACV potential (research estimate)</div></div>' +
          '<div class="stat-tile"><div class="v">' + esc(a.timeline) + '</div><div class="l">Timeline</div></div>' +
        '</div>' +
        '<div class="detail-block"><h3>Why now — trigger</h3><p>' + esc(a.trigger) + '</p></div>' +
        '<div class="detail-block"><h3>Suggested 90-day PoC</h3><p>' + esc(a.poc) + '</p></div>' +
        '<div class="detail-block"><h3>Where the Big SI fails</h3><p>' + esc(a.siFail) + '</p></div>' +
        '<div class="detail-block"><h3>Maveric wedge</h3><p>' + esc(a.wedge) + '</p></div>' +
        '<div class="detail-block"><h3>Platforms named in the research</h3><div class="chips">' +
          (a.platforms || []).map(function (p) {
            const id = RESEARCH_PLATFORM_MAP[p];
            return id ? '<button class="chip" data-offering="' + id + '">' + esc(p) + '</button>' : '<span class="chip">' + esc(p) + '</span>';
          }).join("") +
        '</div></div>' +
        '<div class="detail-block"><h3>Suggested play in Portfolio Compass</h3><p><strong>' + esc(proc.name) + '</strong> in ' + esc(area.name) + '</p><div class="chips">' +
          items.map(function (b) { return '<span class="chip">' + esc(b.o.name) + '</span>'; }).join("") +
        '</div><div class="btn-row" style="margin-top:10px"><button class="btn btn-sm" data-account-play="' + a.id + '">Build this play for ' + esc(a.name) + '</button></div></div>' +
        '<div class="detail-block"><h3>Regulatory catalysts — ' + esc(a.region) + '</h3>' +
          (regs.length
            ? '<ul>' + regs.map(function (r) { return '<li><strong>' + esc(r.date) + ' · ' + esc(r.title) + '</strong> — ' + esc(r.desc) + '</li>'; }).join("") + '</ul>'
            : '<p class="note">No region-specific catalyst in the research file.</p>') +
        '</div>' +
        '<div class="drawer-foot"><span class="src">Source: attached research file, 25 Dec 2026 · hypothesis to verify before outreach</span></div>' +
      '</aside>';
  }

  function openAccountDrawer(id) {
    const a = accountById[id];
    if (!a) return;
    lastFocus = document.activeElement;
    state.drawer = "acct:" + id;
    const drawer = document.getElementById("drawer");
    drawer.innerHTML = accountDrawerHtml(a);
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    const close = drawer.querySelector(".drawer-close");
    if (close) close.focus();
  }

  function accountContextHtml() {
    const a = state.accountContext;
    if (!a) return "";
    return '<div class="callout" style="margin-bottom:14px">' +
      '<div class="card-top"><span class="badge badge-solution">Prospect context</span><span class="badge badge-amber">Verify before outreach</span></div>' +
      '<h3>' + esc(a.name) + '</h3>' +
      '<p>' + esc(a.segment) + ' · ' + esc(a.priority) + ' priority · ' + esc(a.timeline) + '</p>' +
      '<p class="note" style="margin-top:6px">Trigger: ' + esc(a.trigger) + '</p>' +
      '<p class="note">Suggested PoC from the research: ' + esc(a.poc) + '</p>' +
      '<button class="link-btn" data-clear-account style="margin-top:8px">Clear account context</button>' +
    '</div>';
  }

  function playForAccount(id) {
    const a = accountById[id];
    if (!a) return;
    const rec = accountPlay(a);
    state.accountContext = a;
    state.playArea = rec.areaId;
    state.playProcess = rec.processId;
    state.playKey = rec.areaId + "|" + rec.processId;
    state.brief = defaultBrief(areaById[rec.areaId], PROCESSES[rec.processId]);
    closeDrawer();
    setView("play");
  }

  /* ---------------- play builder ---------------- */

  function renderPlay(el) {
    let area = areaById[state.playArea] || areaById.cm;
    if (area.processes.indexOf(state.playProcess) === -1) {
      state.playProcess = area.processes[0];
    }
    state.playArea = area.id;

    const playKey = area.id + "|" + state.playProcess;
    if (state.playKey !== playKey) {
      state.playKey = playKey;
      state.brief = defaultBrief(area, PROCESSES[state.playProcess]);
    }

    el.innerHTML =
      '<div class="container">' +
        '<div class="page-head">' +
          '<div class="kicker">Solution consulting</div>' +
          '<h1>Play builder: from a process to a PoC in one step</h1>' +
          '<p class="lede">Choose a business area and a process. The builder ranks all ten offerings by process fit, adds the trust layer that makes the play credible in a regulated bank, and drafts the PoC scope and success metrics. It then turns the play into an editable opportunity brief with a qualification checklist and a value hypothesis.</p>' +
        '</div>' +
        '<div class="play-layout">' +
          '<div class="card form-card">' +
            '<div class="field"><label for="playArea">Business area</label><select id="playArea">' +
              AREAS.map(function (a) { return '<option value="' + a.id + '"' + (a.id === area.id ? " selected" : "") + '>' + esc(a.name) + '</option>'; }).join("") +
            '</select></div>' +
            '<div class="field"><label for="playProcess">Business process</label><select id="playProcess">' +
              area.processes.map(function (pid) { return '<option value="' + pid + '"' + (pid === state.playProcess ? " selected" : "") + '>' + esc(PROCESSES[pid].name) + '</option>'; }).join("") +
            '</select></div>' +
            '<div class="field"><label>Typical PoC length</label><div class="chips"><span class="badge badge-core">' + PROCESSES[state.playProcess].poc.weeks + ' weeks</span></div></div>' +
            '<p class="note">The ranking uses the offering-to-process fit scores in the data model. The trust layer is added from platforms and Context.OS with a strong area fit and at least an adjacent process fit. Nothing is generated by a model — the logic is transparent and editable in <code>data.js</code>.</p>' +
          '</div>' +
          '<div id="playResult"></div>' +
        '</div>' +
      '</div>';

    const areaSelect = document.getElementById("playArea");
    const processSelect = document.getElementById("playProcess");
    if (areaSelect) {
      areaSelect.addEventListener("change", function () {
        state.playArea = areaSelect.value;
        const nextArea = areaById[state.playArea];
        state.playProcess = nextArea.processes[0];
        renderPlay(el);
      });
    }
    if (processSelect) {
      processSelect.addEventListener("change", function () {
        state.playProcess = processSelect.value;
        state.playKey = null;
        renderPlay(el);
      });
    }
    renderPlayResult();
  }

  function bundleCardHtml(b, isLead) {
    const fit = b.fit || 0;
    return '<div class="bundle-card' + (isLead ? " lead" : "") + '">' +
      '<div class="b-role">' + (isLead ? "Lead" : "Support") + '</div>' +
      '<div><div class="b-name">' + esc(b.o.name) + '</div><div class="b-tag">' + esc(b.o.tagline) + '</div></div>' +
      '<div class="b-fit">' + (fit ? fit + '/3 process fit' : "Area fit " + (b.area || 0) + '/3') + '</div>' +
    '</div>';
  }

  function renderPlayResult() {
    const box = document.getElementById("playResult");
    if (!box) return;
    const area = areaById[state.playArea];
    const proc = PROCESSES[state.playProcess];
    if (!area || !proc) return;

    const bundle = bundleFor(area.id, state.playProcess);
    if (!bundle.lead) {
      box.innerHTML = '<div class="card"><p class="note">No offering has a direct fit for this process yet. That is a whitespace signal — a candidate for a reusable extension or a partner play.</p></div>';
      return;
    }
    const items = [bundle.lead].concat(bundle.support);
    const stakeholders = [];
    items.forEach(function (b) {
      b.o.buyingCentre.forEach(function (s) { if (stakeholders.indexOf(s) === -1) stakeholders.push(s); });
    });
    const questions = items.map(function (b) { return b.o.conversationStarter; }).slice(0, 3);
    const brief = playBrief(area, proc, items, stakeholders.slice(0, 6));
    state.currentBrief = brief;
    const opp = state.brief || defaultBrief(area, proc);
    state.brief = opp;

    box.innerHTML =
      accountContextHtml() +
      '<div class="card" style="margin-bottom:14px">' +
        '<div class="card-top"><span class="badge badge-soft">' + esc(area.short) + ' · ' + esc(proc.short) + '</span><span class="badge badge-core">' + proc.poc.weeks + '-week PoC</span></div>' +
        '<h2 style="font-size:26px;margin-bottom:6px">' + esc(proc.name) + ' in ' + esc(area.name) + '</h2>' +
        '<p class="muted" style="font-size:14.5px">' + esc(proc.description) + '</p>' +

        '<div class="detail-block"><h3>Recommended bundle</h3><div class="bundle">' +
          items.map(function (b, i) { return bundleCardHtml(b, i === 0); }).join("") +
        '</div></div>' +

        '<div class="detail-block"><h3>Why this bundle</h3><p>' + esc(whyText(bundle.lead, bundle.support, proc, area)) + '</p></div>' +

        '<div class="detail-block"><h3>Suggested PoC</h3><div class="poc-grid">' +
          '<div class="poc-tile"><div class="k">Scope</div><div class="v">' + esc(proc.poc.scope) + '</div></div>' +
          '<div class="poc-tile"><div class="k">Duration</div><div class="v">' + proc.poc.weeks + ' weeks</div></div>' +
          '<div class="poc-tile"><div class="k">Success metrics</div><div class="v">' + esc(proc.poc.metrics.join(" · ")) + '</div></div>' +
        '</div></div>' +

        '<div class="detail-block"><h3>Stakeholders to invite</h3><div class="chips">' +
          stakeholders.slice(0, 6).map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join("") +
        '</div></div>' +

        '<div class="detail-block"><h3>Questions to open with</h3><ul>' +
          questions.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join("") +
        '</ul></div>' +

        '<div class="detail-block"><h3>Handover artefacts</h3><p style="font-size:14px">Scope · process map · assumptions and dependencies · success metrics · acceptance criteria · named owners. The same structure works from discovery workshop to engineering handover.</p></div>' +
        '<details class="detail-block"><summary style="cursor:pointer;font-weight:700;font-size:14px">Handover checklist (8 items)</summary><ul style="margin-top:8px">' + HANDOVER_CHECKLIST.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></details>' +

        '<div class="btn-row" style="margin-top:18px">' +
          '<button class="btn" id="copyBrief">Copy play brief</button>' +
          '<button class="btn btn-outline" data-offering="' + bundle.lead.o.id + '">Open lead offering</button>' +
        '</div>' +
      '</div>' +
      opportunityBriefCardHtml(area, proc, items, opp) +
      demoLabHtml(proc) +
      '<details class="card"><summary style="cursor:pointer;font-weight:700;font-size:14px">View the play brief text</summary><pre class="brief-box" style="margin-top:12px">' + esc(brief) + '</pre></details>';

    $$("#playResult [data-brief]").forEach(function (input) {
      input.addEventListener("input", function () {
        const key = input.dataset.brief;
        const numeric = ["volume", "minutes", "rate", "improvement", "days", "cost"].indexOf(key) !== -1;
        state.brief[key] = numeric ? Math.max(0, parseFloat(input.value) || 0) : input.value;
        updateOpportunityUI(area, proc, items, stakeholders.slice(0, 6));
      });
    });
    updateOpportunityUI(area, proc, items, stakeholders.slice(0, 6));
  }

  function playBrief(area, proc, items, stakeholders) {
    const lead = items[0];
    const support = items.slice(1);
    const lines = [];
    lines.push("PLAY BRIEF — " + area.name + " / " + proc.name);
    lines.push("Generated by Maveric AI Portfolio Compass, 25 December 2026");
    lines.push("");
    lines.push("THE PROCESS");
    lines.push(proc.description);
    lines.push("");
    lines.push("RECOMMENDED BUNDLE");
    items.forEach(function (b, i) {
      lines.push((i + 1) + ". " + b.o.name + " (" + b.o.type + ", " + b.fit + "/3 process fit) — " + b.o.tagline);
    });
    lines.push("");
    lines.push("WHY");
    lines.push(whyText(lead, support, proc, area));
    lines.push("");
    lines.push("PoC");
    lines.push("Scope: " + proc.poc.scope);
    lines.push("Duration: " + proc.poc.weeks + " weeks");
    lines.push("Success metrics: " + proc.poc.metrics.join(", "));
    lines.push("");
    lines.push("STAKEHOLDERS");
    lines.push(stakeholders.join(", "));
    lines.push("");
    lines.push("QUESTIONS TO OPEN WITH");
    items.slice(0, 3).forEach(function (b) { lines.push("- " + b.o.conversationStarter); });
    lines.push("");
    lines.push("HANDOVER");
    lines.push("Scope, process map, assumptions, dependencies, success metrics, acceptance criteria, named owners.");
    lines.push("");
    lines.push("BOUNDARIES — WHAT IT IS NOT");
    items.forEach(function (b) { lines.push("- " + b.o.name + ": " + b.o.boundary); });
    lines.push("");
    lines.push("SOURCES");
    items.forEach(function (b) { lines.push(b.o.name + ": " + b.o.source); });
    return lines.join("\n");
  }

  const DEMO_ROWS = [
    { ref: "TR-1001", ccy: "USD", book: 250000, feed: 250000 },
    { ref: "TR-1002", ccy: "EUR", book: 125000, feed: 124500 },
    { ref: "TR-1003", ccy: "JPY", book: 18000000, feed: 18000000 },
    { ref: "TR-1004", ccy: "GBP", book: 90000, feed: null },
    { ref: "TR-1005", ccy: "USD", book: 40000, feed: 40000 },
    { ref: "TR-1005", ccy: "USD", book: 40000, feed: 40000 },
    { ref: "TR-1006", ccy: "SGD", book: 75000, feed: 75000 }
  ];

  function defaultBrief(area, proc) {
    const acct = state.accountContext;
    return {
      account: acct ? acct.name : "",
      title: acct ? acct.name + " — " + proc.name : proc.name + " in " + area.name,
      sponsor: "",
      budget: "",
      timeline: "",
      owner: "",
      next: "",
      evidence: acct ? "Research hypothesis: " + acct.trigger : "",
      volume: 500,
      minutes: 12,
      rate: 35,
      improvement: 30,
      days: 250,
      cost: 80000
    };
  }

  function qualification(opp) {
    const fields = [
      ["sponsor", "Named sponsor"],
      ["budget", "Budget evidence"],
      ["timeline", "Decision timeline"],
      ["owner", "Named owner"],
      ["next", "Next action"],
      ["evidence", "Discovery evidence"]
    ];
    const items = fields.map(function (f) {
      return { key: f[0], label: f[1], value: String(opp[f[0]] || "").trim() };
    });
    return { items: items, complete: items.filter(function (x) { return x.value; }).length, total: items.length };
  }

  function valueCalc(opp) {
    const n = function (v) { return Math.max(0, Number(v) || 0); };
    const annual = n(opp.volume) * n(opp.minutes) / 60 * n(opp.rate) * n(opp.days) * Math.min(100, n(opp.improvement)) / 100;
    const cost = n(opp.cost);
    return { annual: annual, net: annual - cost, payback: annual ? cost / annual * 12 : null };
  }

  function fmtMoney(n) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(n) || 0);
  }

  function fmtNum(n) {
    return new Intl.NumberFormat("en-US").format(Number(n) || 0);
  }

  function opportunityBriefText(area, proc, items, stakeholders, opp) {
    const q = qualification(opp);
    const v = valueCalc(opp);
    const lines = [];
    lines.push("OPPORTUNITY BRIEF — " + (opp.title || (proc.name + " in " + area.name)));
    lines.push("Account / partner: " + (opp.account || "TBD"));
    lines.push("Generated by Maveric AI Portfolio Compass, 25 December 2026");
    lines.push("");
    lines.push("THE PLAY");
    lines.push(proc.name + " in " + area.name);
    lines.push("Bundle: " + items.map(function (b) { return b.o.name; }).join(" + "));
    lines.push("PoC: " + proc.poc.scope + " (" + proc.poc.weeks + " weeks)");
    lines.push("Success metrics: " + proc.poc.metrics.join(", "));
    lines.push("Stakeholders: " + stakeholders.join(", "));
    lines.push("");
    lines.push("QUALIFICATION (" + q.complete + "/" + q.total + ")");
    q.items.forEach(function (x) { lines.push("- " + x.label + ": " + (x.value || "TBD")); });
    lines.push("Status: " + (q.complete === q.total ? "Qualified — all evidence fields complete" : "Hypothesis — qualification evidence incomplete"));
    lines.push("");
    lines.push("VALUE HYPOTHESIS (illustrative, USD)");
    lines.push("Cases per day: " + opp.volume + " | Minutes per case: " + opp.minutes + " | Loaded cost per hour: $" + opp.rate + " | Improvement: " + opp.improvement + "% | Working days: " + opp.days + " | Year-one cost: $" + opp.cost);
    lines.push("Annual capacity value: " + fmtMoney(v.annual) + " | Year-one net: " + fmtMoney(v.net) + " | Simple payback: " + (v.payback === null ? "n/a" : v.payback.toFixed(1) + " months"));
    lines.push("Caveat: released capacity is not guaranteed cash savings; validate the baseline and the benefit case with the customer.");
    lines.push("");
    lines.push("BOUNDARIES — WHAT IT IS NOT");
    items.forEach(function (b) { lines.push("- " + b.o.name + ": " + b.o.boundary); });
    lines.push("");
    lines.push("SOURCES");
    items.forEach(function (b) { lines.push(b.o.name + ": " + b.o.source); });
    return lines.join("\n");
  }

  function updateOpportunityUI(area, proc, items, stakeholders) {
    const opp = state.brief;
    if (!opp) return;
    const q = qualification(opp);
    const v = valueCalc(opp);
    const qualList = document.getElementById("qualList");
    if (qualList) {
      qualList.innerHTML = q.items.map(function (x) {
        return '<div class="qual-row"><span>' + esc(x.label) + '</span><span class="badge ' + (x.value ? "badge-teal" : "badge-amber") + '">' + (x.value ? "Captured" : "Missing") + '</span></div>';
      }).join("");
    }
    const qualBar = document.getElementById("qualBar");
    if (qualBar) qualBar.style.width = Math.round(q.complete / q.total * 100) + "%";
    const qualNote = document.getElementById("qualNote");
    if (qualNote) qualNote.textContent = q.complete + "/" + q.total + " evidence fields complete. " + (q.complete === q.total ? "Qualified — ready for a gate review." : "Hypothesis — not yet qualified.");
    const out = document.getElementById("valueOut");
    if (out) {
      out.innerHTML = '<div class="stat-row">' +
        '<div class="mini-stat"><div class="v">' + fmtMoney(v.annual) + '</div><div class="l">annual capacity value (illustrative)</div></div>' +
        '<div class="mini-stat"><div class="v">' + fmtMoney(v.net) + '</div><div class="l">year-one net after ' + fmtMoney(opp.cost) + ' cost</div></div>' +
        '<div class="mini-stat"><div class="v">' + (v.payback === null ? "—" : v.payback.toFixed(1) + " mo") + '</div><div class="l">simple payback</div></div>' +
      '</div>';
    }
    const text = opportunityBriefText(area, proc, items, stakeholders, opp);
    state.currentOpportunityBrief = text;
    state.currentBriefJson = {
      generated: "2026-12-25",
      play: { area: area.id, process: state.playProcess, bundle: items.map(function (b) { return b.o.id; }) },
      opportunity: opp,
      qualification: q,
      value: v,
      brief: text
    };
    const preview = document.getElementById("oppBriefPreview");
    if (preview) preview.textContent = text;
  }

  function opportunityBriefCardHtml(area, proc, items, opp) {
    function field(key, label) {
      return '<div class="field"><label for="ob-' + key + '">' + esc(label) + '</label><input id="ob-' + key + '" data-brief="' + key + '" type="text" value="' + esc(opp[key]) + '"></div>';
    }
    function numField(key, label) {
      return '<div class="field"><label for="ob-' + key + '">' + esc(label) + '</label><input id="ob-' + key + '" data-brief="' + key + '" type="number" min="0" step="any" value="' + esc(opp[key]) + '"></div>';
    }
    return '<div class="card" style="margin-bottom:14px" id="oppBriefCard">' +
      '<div class="card-top"><span class="badge badge-solution">Opportunity brief</span><span class="badge badge-amber">Editable · hypothesis</span></div>' +
      '<h2 style="font-size:24px;margin-bottom:6px">Turn this play into an opportunity brief</h2>' +
      '<p class="note">Fill in what you know. The qualification checklist and value hypothesis update as you type. A qualified opportunity needs all six evidence fields; until then this is a hypothesis, not a pipeline commitment.</p>' +
      '<div class="brief-form" style="margin-top:12px">' +
        field("account", "Account / partner") +
        field("title", "Opportunity title") +
        field("sponsor", "Named sponsor") +
        field("budget", "Budget evidence") +
        field("timeline", "Decision timeline") +
        field("owner", "Named owner") +
        field("next", "Next action") +
        field("evidence", "Discovery evidence (not assumptions)") +
      '</div>' +
      '<div class="brief-cols">' +
        '<div><h4>Qualification evidence</h4><div class="qual-list" id="qualList"></div><div class="bar" style="margin-top:8px"><i id="qualBar" style="width:0%"></i></div><p class="note" id="qualNote"></p></div>' +
        '<div><h4>Value hypothesis <span class="badge badge-amber">Illustrative</span></h4>' +
          '<div class="value-grid">' +
            numField("volume", "Cases per day") +
            numField("minutes", "Minutes per case") +
            numField("rate", "Loaded cost / hour (USD)") +
            numField("improvement", "Improvement %") +
            numField("days", "Working days / year") +
            numField("cost", "Year-one cost (USD)") +
          '</div>' +
          '<div id="valueOut"></div>' +
          '<p class="note">Formula: cases per day × minutes per case ÷ 60 × loaded cost per hour × working days × improvement %. Released capacity is not guaranteed cash savings.</p>' +
        '</div>' +
      '</div>' +
      '<div class="btn-row" style="margin-top:16px">' +
        '<button class="btn" id="copyOppBrief">Copy opportunity brief</button>' +
        '<button class="btn btn-outline" id="downloadBriefMd">Download .md</button>' +
        '<button class="btn btn-outline" id="downloadBriefJson">Download .json</button>' +
      '</div>' +
      '<details class="card" style="margin-top:12px;box-shadow:none"><summary style="cursor:pointer;font-weight:700;font-size:14px">Preview opportunity brief</summary><pre class="brief-box" id="oppBriefPreview" style="margin-top:12px"></pre></details>' +
    '</div>';
  }

  function demoLabHtml(proc) {
    if (["data", "risk", "posttrade", "fund"].indexOf(state.playProcess) === -1) return "";
    return '<div class="card" style="margin-bottom:14px" id="demoLab">' +
      '<div class="card-top"><span class="badge badge-soft">Mini demo</span><span class="badge badge-amber">Synthetic</span></div>' +
      '<h3>Reconciliation control lab</h3>' +
      '<p class="note">Illustrative rows, not a product screen. Duplicate reference + currency takes precedence; missing feeds and amount breaks are flagged. No settlement, repair or write-back is executed.</p>' +
      '<div class="toolbar" style="margin:12px 0 8px">' +
        '<label for="reconTolerance" class="small" style="font-weight:600">Absolute tolerance (per currency, demo only)</label>' +
        '<input id="reconTolerance" class="filter-input" type="number" min="0" step="1" value="0" style="min-width:140px;max-width:160px">' +
        '<button class="btn btn-sm" id="runRecon">Run reconciliation</button>' +
      '</div>' +
      '<div id="reconOut"><p class="note">Run the lab to classify the rows.</p></div>' +
    '</div>';
  }

  function reconcileRows(rows, tolerance) {
    const counts = {};
    rows.forEach(function (r) {
      const k = r.ref + "|" + r.ccy;
      counts[k] = (counts[k] || 0) + 1;
    });
    return rows.map(function (r) {
      let status;
      if (counts[r.ref + "|" + r.ccy] > 1) status = "Duplicate";
      else if (r.feed === null) status = "Missing feed";
      else if (Math.abs(r.book - r.feed) > tolerance) status = "Amount break";
      else status = "Matched";
      return { ref: r.ref, ccy: r.ccy, book: r.book, feed: r.feed, delta: r.feed === null ? null : r.book - r.feed, status: status };
    });
  }

  function runRecon() {
    const tolInput = document.getElementById("reconTolerance");
    const out = document.getElementById("reconOut");
    if (!out) return;
    const tolerance = Math.max(0, parseFloat(tolInput && tolInput.value) || 0);
    const rows = reconcileRows(DEMO_ROWS, tolerance);
    const counts = { Matched: 0, "Amount break": 0, "Missing feed": 0, Duplicate: 0 };
    rows.forEach(function (r) { counts[r.status]++; });
    const badge = { Matched: "badge-teal", "Amount break": "badge-amber", "Missing feed": "badge-soft", Duplicate: "badge-solution" };
    out.innerHTML =
      '<div class="demo-summary">' +
        '<div class="ds"><b>' + counts.Matched + '</b><span>Matched</span></div>' +
        '<div class="ds"><b>' + counts["Amount break"] + '</b><span>Amount break</span></div>' +
        '<div class="ds"><b>' + counts["Missing feed"] + '</b><span>Missing feed</span></div>' +
        '<div class="ds"><b>' + counts.Duplicate + '</b><span>Duplicate</span></div>' +
      '</div>' +
      '<div class="tablewrap" style="margin-top:10px"><table class="demo-table"><thead><tr><th>Reference</th><th>Currency</th><th>Book</th><th>Feed</th><th>Difference</th><th>Control result</th></tr></thead><tbody>' +
        rows.map(function (r) {
          return '<tr><td>' + esc(r.ref) + '</td><td>' + esc(r.ccy) + '</td><td>' + fmtNum(r.book) + '</td><td>' + (r.feed === null ? "—" : fmtNum(r.feed)) + '</td><td>' + (r.delta === null ? "—" : fmtNum(r.delta)) + '</td><td><span class="badge ' + badge[r.status] + '">' + esc(r.status) + '</span></td></tr>';
        }).join("") +
      '</tbody></table></div>' +
      '<p class="note" style="margin-top:8px">At tolerance ' + fmtNum(tolerance) + ': ' + counts.Matched + ' matched, ' + counts["Amount break"] + ' amount break, ' + counts["Missing feed"] + ' missing feed, ' + counts.Duplicate + ' duplicate rows. Try 5,000 to see the rule-governance conversation — per-currency rules would be required in reality.</p>';
  }

  function downloadFile(name, text, mime) {
    const blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast("Downloaded " + name);
  }

  function playForOffering(id) {
    const o = offeringById[id];
    if (!o) return;
    let best = null;
    Object.keys(o.processFit).forEach(function (pid) {
      const proc = PROCESSES[pid];
      if (!proc || !(o.processFit[pid] > 0)) return;
      const areaId = proc.areas.slice().sort(function (a, b) { return (o.areaFit[b] || 0) - (o.areaFit[a] || 0); })[0];
      const score = (o.processFit[pid] || 0) * 10 + (o.areaFit[areaId] || 0);
      if (!best || score > best.score) best = { pid: pid, areaId: areaId, score: score };
    });
    if (!best) return;
    state.playArea = best.areaId;
    state.playProcess = best.pid;
    closeDrawer();
    setView("play");
  }

  /* ---------------- discussion guide ---------------- */

  function buildFollowUp() {
    let body = D.guide.followUp.body;
    state.followUpSlots.forEach(function (slot, i) {
      body = body.replace("{slot" + (i + 1) + "}", slot || "[proposed time]");
    });
    return body;
  }

  function renderGuide(el) {
    const guide = D.guide;
    const body = buildFollowUp();
    state.currentFollowUp = body;
    const subject = guide.followUp.subject;
    const mailto = "mailto:?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    let html = '<div class="container">' +
      '<div class="page-head">' +
        '<div class="kicker">Working session</div>' +
        '<h1>A guide for the portfolio conversation</h1>' +
        '<p class="lede">' + esc(guide.intro) + '</p>' +
      '</div>' +

      '<div class="section"><div class="card"><div class="steps">' +
        guide.steps.map(function (s) {
          return '<div class="step"><div><h4>' + esc(s.title) + '</h4><p>' + esc(s.text) + '</p></div></div>';
        }).join("") +
      '</div></div></div>' +

      '<div class="section"><div class="section-head"><div class="kicker">Questions</div><h2>Ten questions worth the meeting time</h2></div><ol class="questions">' +
        guide.questions.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join("") +
      '</ol></div>' +

      '<div class="section"><div class="section-head"><div class="kicker">90-day engagement</div><h2>From discovery to a proven play</h2></div><div class="plan-grid">' +
        guide.plan.map(function (p) {
          return '<div class="plan-col"><div class="phase">' + esc(p.phase) + '</div><h3>' + esc(p.theme) + '</h3><ul>' +
            p.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join("") +
          '</ul></div>';
        }).join("") +
      '</div></div>' +

      '<div class="section"><div class="section-head"><div class="kicker">Follow-up</div><h2>A note you can edit and send</h2><p>Edit the three proposed times, then copy the note or open it in your email client. Nothing leaves your browser.</p></div>' +
        '<div class="reply-grid">' +
          '<div class="card">' +
            [0, 1, 2].map(function (i) {
              return '<div class="field"><label for="slot' + (i + 1) + '">Proposed time option ' + (i + 1) + '</label><input id="slot' + (i + 1) + '" data-slot="' + i + '" type="text" placeholder="e.g. Tuesday, 6 January 2027, 4:00–4:30 pm IST" value="' + esc(state.followUpSlots[i]) + '"></div>';
            }).join("") +
            '<p class="note">Tip: offer at least one morning and one late-afternoon slot, and name the time zone.</p>' +
          '</div>' +
          '<div class="card">' +
            '<div class="subject-line">Subject: <strong>' + esc(subject) + '</strong></div>' +
            '<textarea class="reply-preview" id="replyPreview" readonly aria-label="Follow-up note draft">' + esc(body) + '</textarea>' +
            '<div class="btn-row" style="margin-top:12px">' +
              '<button class="btn" id="copyReply">Copy note</button>' +
              '<a class="btn btn-outline" id="mailReply" href="' + mailto + '">Open in email</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

    el.innerHTML = html;

    $$("[data-slot]", el).forEach(function (input) {
      input.addEventListener("input", function () {
        const i = parseInt(input.dataset.slot, 10);
        state.followUpSlots[i] = input.value;
        const nextBody = buildFollowUp();
        state.currentFollowUp = nextBody;
        const preview = document.getElementById("replyPreview");
        const mail = document.getElementById("mailReply");
        if (preview) preview.value = nextBody;
        if (mail) mail.href = "mailto:?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(nextBody);
      });
    });
  }

  /* ---------------- sources ---------------- */

  function renderSources(el) {
    let html = '<div class="container">' +
      '<div class="page-head">' +
        '<div class="kicker">Evidence</div>' +
        '<h1>Sources, method and caveats</h1>' +
        '<p class="lede">Everything in this app traces to a public source or to the scoring method described here. Links were accessed on 25 December 2026.</p>' +
      '</div>' +
      '<div class="section"><div class="callout"><h3>How the scores were built</h3><p>Each offering was tagged against 18 banking processes with a fit score: <strong>3 = core</strong> (the offering is purpose-built for the process), <strong>2 = strong</strong> (a direct, substantial fit), <strong>1 = adjacent</strong> (useful but not the centre of the offering). The area score is the highest process score in that area, adjusted for relevance. Bundles and PoC suggestions are then generated from those tags. All of it lives in <code>data.js</code> and can be edited.</p></div></div>';

    D.sources.forEach(function (group) {
      html += '<div class="source-group"><h3>' + esc(group.group) + '</h3><ul class="source-list">' +
        group.items.map(function (s) {
          return '<li>' + (s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.label) + '</a>' : '<strong>' + esc(s.label) + '</strong>') + '<span class="s-note">' + esc(s.note) + '</span>' + (s.url ? '<span class="s-url">' + esc(s.url) + '</span>' : '') + '</li>';
        }).join("") +
      '</ul></div>';
    });

    html += '<div class="section"><div class="card"><h3 style="font-size:16px;margin-bottom:6px">Caveats</h3><p class="note">' + esc(D.meta.disclaimer) + '</p></div></div></div>';
    el.innerHTML = html;
  }

  /* ---------------- drawer ---------------- */

  function drawerHtml(o) {
    const rankedAreas = AREAS.map(function (a) {
      return { a: a, fit: o.areaFit[a.id] || 0, m: areaMatches(o, a.id) };
    }).sort(function (x, y) { return y.fit - x.fit || y.m.length - x.m.length; });

    return '<div class="drawer-backdrop"></div>' +
      '<aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawerTitle">' +
        '<div class="drawer-top"><span class="dt-label">Offering analysis</span><button class="drawer-close" aria-label="Close analysis">×</button></div>' +
        '<div class="drawer-head">' +
          '<div class="chips">' + typeBadge(o) + '<span class="badge badge-soft">' + esc(o.category) + '</span><span class="badge badge-teal">' + esc(o.launched) + '</span></div>' +
          '<h2 id="drawerTitle">' + esc(o.name) + '</h2>' +
          '<p class="tagline">' + esc(o.tagline) + '</p>' +
        '</div>' +

        '<div class="detail-block"><h3>The problem</h3><p>' + esc(o.problem) + '</p></div>' +
        '<div class="detail-block"><h3>What it does</h3><p>' + esc(o.what) + '</p></div>' +
        '<div class="detail-block"><h3>What it is not</h3><p>' + esc(o.boundary) + '</p></div>' +

        '<div class="detail-block"><h3>Capabilities</h3><div class="cap-list">' +
          o.capabilities.map(function (c) { return '<div class="cap"><strong>' + esc(c.name) + '</strong><span>' + esc(c.detail) + '</span></div>'; }).join("") +
        '</div></div>' +

        '<div class="detail-block"><h3>Outcomes <span class="badge badge-amber" style="vertical-align:middle">Vendor-stated</span></h3><div class="stat-grid">' +
          o.outcomes.map(function (x) { return '<div class="stat-tile"><div class="v">' + esc(x.value) + '</div><div class="l">' + esc(x.label) + '</div></div>'; }).join("") +
        '</div></div>' +

        '<div class="detail-block"><h3>Where it fits</h3>' +
          rankedAreas.map(function (x) {
            return '<div class="bar-row"><span class="bn">' + esc(x.a.short) + '</span><div class="bar' + (x.fit === 3 ? " b3" : "") + '"><i style="width:' + Math.round(x.fit / 3 * 100) + '%"></i></div><span class="bv">' + (x.fit ? fitLabel(x.fit) : "—") + '</span></div>';
          }).join("") +
          '<p class="note" style="margin-top:8px">' + rankedAreas.filter(function (x) { return x.m.length; }).slice(0, 4).map(function (x) {
            return '<strong>' + esc(x.a.short) + ':</strong> ' + x.m.slice(0, 4).map(function (m) { return esc(PROCESSES[m.pid].short) + " (" + m.fit + ")"; }).join(", ");
          }).join("<br>") + '</p>' +
        '</div>' +

        '<div class="detail-block"><h3>Why it fits</h3><ul>' + o.whyFit.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join("") + '</ul></div>' +
        '<div class="detail-block"><h3>Market fit</h3><p>' + esc(o.marketFit) + '</p></div>' +
        '<div class="detail-block"><h3>Competitive frame</h3><p>' + esc(o.competitiveFrame) + '</p></div>' +
        '<div class="detail-block"><h3>Gaps and watch-outs</h3><ul>' + o.gaps.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join("") + '</ul></div>' +
        '<div class="detail-block"><h3>Buying centre</h3><div class="chips">' + o.buyingCentre.map(function (b) { return '<span class="chip">' + esc(b) + '</span>'; }).join("") + '</div></div>' +
        '<div class="detail-block"><h3>Conversation starter</h3><div class="quote">“' + esc(o.conversationStarter) + '”</div></div>' +

        '<div class="drawer-foot">' +
          '<span class="src">Source: <a href="' + esc(o.source) + '" target="_blank" rel="noopener noreferrer">' + esc(o.sourceLabel) + '</a> · outcomes vendor-stated</span>' +
          '<button class="btn btn-sm" data-play-for="' + o.id + '">Build a play with ' + esc(o.shortName) + '</button>' +
        '</div>' +
      '</aside>';
  }

  function openDrawer(id) {
    const o = offeringById[id];
    if (!o) return;
    lastFocus = document.activeElement;
    state.drawer = id;
    const drawer = document.getElementById("drawer");
    drawer.innerHTML = drawerHtml(o);
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    const close = drawer.querySelector(".drawer-close");
    if (close) close.focus();
  }

  function closeDrawer() {
    const drawer = document.getElementById("drawer");
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    drawer.innerHTML = "";
    state.drawer = null;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") {
      try { lastFocus.focus(); } catch (err) { /* ignore */ }
    }
    lastFocus = null;
  }

  /* ---------------- global search ---------------- */

  function searchHtml(q) {
    const offs = OFFERINGS.filter(function (o) {
      return (o.name + " " + o.category + " " + o.tagline).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 4);
    const areas = AREAS.filter(function (a) {
      return (a.name + " " + a.tagline + " " + a.subsegments.join(" ")).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 3);
    const procs = PROCESS_ORDER.map(function (pid) { return { pid: pid, p: PROCESSES[pid] }; })
      .filter(function (x) { return (x.p.name + " " + x.p.description).toLowerCase().indexOf(q) !== -1; })
      .slice(0, 4);
    const accts = ACCOUNTS.filter(function (a) {
      return (a.name + " " + a.segment + " " + a.trigger + " " + a.core + " " + (a.platforms || []).join(" ")).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 4);
    const packs = PACK_ROWS.filter(function (r) {
      return (r.account + " " + r.country + " " + r.segment + " " + r.tier + " " + r.region).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 4);

    let html = "";
    if (offs.length) {
      html += '<div class="sr-group">Offerings</div>' + offs.map(function (o) {
        return '<button class="sr-item" data-sr="offering" data-id="' + o.id + '"><strong>' + esc(o.name) + '</strong><span>' + esc(o.type) + ' · ' + esc(o.category) + ' — ' + esc(o.tagline) + '</span></button>';
      }).join("");
    }
    if (areas.length) {
      html += '<div class="sr-group">Business areas</div>' + areas.map(function (a) {
        return '<button class="sr-item" data-sr="area" data-id="' + a.id + '"><strong>' + esc(a.name) + '</strong><span>' + esc(a.tagline) + '</span></button>';
      }).join("");
    }
    if (procs.length) {
      html += '<div class="sr-group">Processes</div>' + procs.map(function (x) {
        return '<button class="sr-item" data-sr="process" data-id="' + x.pid + '"><strong>' + esc(x.p.name) + '</strong><span>' + esc(x.p.description) + '</span></button>';
      }).join("");
    }
    if (accts.length) {
      html += '<div class="sr-group">Accounts</div>' + accts.map(function (a) {
        return '<button class="sr-item" data-sr="account" data-id="' + a.id + '"><strong>' + esc(a.name) + '</strong><span>' + esc(a.segment) + ' · ' + esc(a.priority) + ' · ' + fmtAcv(a.acv) + ' — ' + esc(a.trigger) + '</span></button>';
      }).join("");
    }
    if (packs.length) {
      html += '<div class="sr-group">Institution universe</div>' + packs.map(function (r) {
        return '<button class="sr-item" data-sr="pack" data-id="' + esc(r.id) + '"><strong>' + esc(r.account) + '</strong><span>' + esc(r.region) + ' · ' + esc(r.tier) + ' · Score ' + esc(r.score) + ' — ' + esc((r.entry_play && r.entry_play.lead) || "") + '</span></button>';
      }).join("");
    }
    if (!html) {
      html = '<div class="sr-empty">No matches for “' + esc(q) + '”. Try “AML”, “capital markets”, “Prism”, “risk”, “UBS” or “MidFirst”.</div>';
    }
    return html;
  }

  function hideSearch() {
    const box = document.getElementById("searchResults");
    if (box) box.hidden = true;
  }

  function handleSearchPick(el) {
    const kind = el.dataset.sr;
    const id = el.dataset.id;
    const input = document.getElementById("globalSearch");
    if (input) input.value = "";
    hideSearch();
    if (kind === "offering") {
      openDrawer(id);
    } else if (kind === "account") {
      openAccountDrawer(id);
    } else if (kind === "pack") {
      openPackDrawer(id);
    } else if (kind === "area") {
      state.areaId = id;
      setView("areas");
    } else if (kind === "process") {
      const proc = PROCESSES[id];
      if (!proc) return;
      const preferred = proc.areas.slice().sort(function (a, b) {
        return (areaById[b].kind === "domain" ? 1 : 0) - (areaById[a].kind === "domain" ? 1 : 0);
      })[0];
      state.playArea = preferred || proc.areas[0];
      state.playProcess = id;
      setView("play");
    }
  }

  function initSearch() {
    const input = document.getElementById("globalSearch");
    const box = document.getElementById("searchResults");
    if (!input || !box) return;

    input.addEventListener("input", function () {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        box.hidden = true;
        box.innerHTML = "";
        return;
      }
      box.innerHTML = searchHtml(q);
      box.hidden = false;
    });
    input.addEventListener("focus", function () {
      const q = input.value.trim().toLowerCase();
      if (q.length >= 2) {
        box.innerHTML = searchHtml(q);
        box.hidden = false;
      }
    });
  }

  /* ---------------- routing & events ---------------- */

  function renderView(view) {
    const el = document.getElementById("view-" + view);
    if (!el) return;
    const map = {
      overview: renderOverview,
      offerings: renderOfferings,
      areas: renderAreas,
      matrix: renderMatrix,
      markets: renderMarkets,
      prospects: renderProspects,
      play: renderPlay,
      guide: renderGuide,
      sources: renderSources
    };
    if (map[view]) map[view](el);
  }

  function setView(view) {
    if (VIEWS.indexOf(view) === -1) view = "overview";
    state.view = view;
    if (location.hash !== "#" + view) {
      try { history.replaceState(null, "", "#" + view); } catch (err) { location.hash = view; }
    }
    $$(".view").forEach(function (v) { v.classList.toggle("active", v.dataset.view === view); });
    $$(".tab").forEach(function (b) {
      const on = b.dataset.view === view;
      b.classList.toggle("active", on);
      if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    renderView(view);
    window.scrollTo(0, 0);
  }

  function onGlobalClick(e) {
    const t = e.target;
    if (!t || !t.closest) return;

    if (t.closest(".drawer-backdrop") || t.closest(".drawer-close")) {
      closeDrawer();
      return;
    }
    const tab = t.closest(".tab");
    if (tab) { setView(tab.dataset.view); return; }

    const goto = t.closest("[data-goto]");
    if (goto) { setView(goto.dataset.goto); return; }

    const sr = t.closest("[data-sr]");
    if (sr) { handleSearchPick(sr); return; }

    const cell = t.closest(".cell");
    if (cell) { onCellClick(cell); return; }

    const playFor = t.closest("[data-play-for]");
    if (playFor) { playForOffering(playFor.dataset.playFor); return; }

    const playAreaBtn = t.closest("[data-play-area]");
    if (playAreaBtn) {
      state.playArea = playAreaBtn.dataset.playArea;
      state.playProcess = playAreaBtn.dataset.playProcess;
      setView("play");
      return;
    }

    const prospectsTab = t.closest("[data-prospects-tab]");
    if (prospectsTab) {
      state.prospectsTab = prospectsTab.dataset.prospectsTab;
      renderProspects(document.getElementById("view-prospects"));
      return;
    }

    const packPageBtn = t.closest("[data-pack-page]");
    if (packPageBtn) {
      state.packPage += Number(packPageBtn.dataset.packPage);
      renderPackResults();
      return;
    }

    const packHeat = t.closest("[data-pack-heat-region]");
    if (packHeat) {
      state.packRegion = packHeat.dataset.packHeatRegion;
      state.packLead = packHeat.dataset.packHeatLead;
      state.packTier = "all";
      state.packSegment = "all";
      state.packTrigger = "all";
      state.packStage = "all";
      state.packScore = "all";
      state.packQuery = "";
      state.packPage = 0;
      renderUniverseBody();
      return;
    }

    const packPlayBtn = t.closest("[data-pack-play]");
    if (packPlayBtn) { playForPackRow(packPlayBtn.dataset.packPlay); return; }

    const packRow = t.closest("[data-pack-id]");
    if (packRow) { openPackDrawer(packRow.dataset.packId); return; }

    const heatCell = t.closest("[data-heat-seg]");
    if (heatCell) {
      state.prospectsSegment = heatCell.dataset.heatSeg;
      state.prospectsPlatform = heatCell.dataset.heatPlat;
      state.prospectsRegion = "all";
      state.prospectsPriority = "all";
      state.prospectsQuery = "";
      renderProspectsBody();
      return;
    }

    const regFilter = t.closest("[data-reg-filter]");
    if (regFilter) {
      state.regFilter = regFilter.dataset.regFilter;
      renderProspectsBody();
      return;
    }

    const accountPlayBtn = t.closest("[data-account-play]");
    if (accountPlayBtn) { playForAccount(accountPlayBtn.dataset.accountPlay); return; }

    const clearAccount = t.closest("[data-clear-account]");
    if (clearAccount) {
      state.accountContext = null;
      state.playKey = null;
      state.brief = defaultBrief(areaById[state.playArea], PROCESSES[state.playProcess]);
      renderPlayResult();
      return;
    }

    const accountBtn = t.closest("[data-account]");
    if (accountBtn) { openAccountDrawer(accountBtn.dataset.account); return; }

    const offeringBtn = t.closest("[data-offering]");
    if (offeringBtn) { openDrawer(offeringBtn.dataset.offering); return; }

    const marketBtn = t.closest("[data-market]");
    if (marketBtn) {
      state.marketId = marketBtn.dataset.market;
      renderMarkets(document.getElementById("view-markets"));
      return;
    }

    const matrixBtn = t.closest("[data-matrix]");
    if (matrixBtn) {
      state.matrixMode = matrixBtn.dataset.matrix;
      state.matrixCell = null;
      renderMatrix(document.getElementById("view-matrix"));
      return;
    }

    const typeBtn = t.closest("[data-type]");
    if (typeBtn) {
      state.offeringType = typeBtn.dataset.type;
      renderOfferings(document.getElementById("view-offerings"));
      return;
    }

    const areaBtn = t.closest("[data-area-btn]");
    if (areaBtn) {
      state.areaId = areaBtn.dataset.areaBtn;
      renderAreas(document.getElementById("view-areas"));
      return;
    }

    if (t.closest("#runRecon")) {
      runRecon();
      return;
    }
    if (t.closest("#copyOppBrief")) {
      copyText(state.currentOpportunityBrief || "");
      return;
    }
    if (t.closest("#downloadBriefMd")) {
      downloadFile(state.playArea + "-" + state.playProcess + "-opportunity-brief.md", state.currentOpportunityBrief || "", "text/markdown;charset=utf-8");
      return;
    }
    if (t.closest("#downloadBriefJson")) {
      downloadFile(state.playArea + "-" + state.playProcess + "-opportunity-brief.json", JSON.stringify(state.currentBriefJson || {}, null, 2), "application/json;charset=utf-8");
      return;
    }
    if (t.closest("#copyBrief")) {
      copyText(state.currentBrief);
      return;
    }
    if (t.closest("#copyReply")) {
      copyText(state.currentFollowUp);
      return;
    }

    if (!t.closest(".search")) hideSearch();
  }

  function onGlobalKey(e) {
    if (e.key === "Escape") {
      if (state.drawer) closeDrawer();
      else hideSearch();
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && e.target && e.target.classList) {
      if (e.target.classList.contains("offering-card")) {
        e.preventDefault();
        openDrawer(e.target.dataset.offering);
      } else if (e.target.classList.contains("account-card")) {
        e.preventDefault();
        openAccountDrawer(e.target.dataset.account);
      } else if (e.target.classList.contains("pack-row")) {
        e.preventDefault();
        openPackDrawer(e.target.dataset.packId);
      }
    }
  }

  function init() {
    initSearch();
    document.addEventListener("click", onGlobalClick);
    document.addEventListener("keydown", onGlobalKey);
    window.addEventListener("hashchange", function () {
      setView(location.hash.replace("#", ""));
    });
    const initial = location.hash.replace("#", "");
    setView(VIEWS.indexOf(initial) !== -1 ? initial : "overview");
  }

  init();
})();
