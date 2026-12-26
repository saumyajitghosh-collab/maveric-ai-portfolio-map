/* Maveric AI Portfolio Compass — data model
 * All Maveric offering details are from public Maveric Systems pages (accessed 25 Dec 2026).
 * Outcome figures are vendor-stated. Fit scores and "why it fits" analysis are this app's own.
 */
window.MAVERIC = {
  meta: {
    title: "Maveric AI Portfolio Compass",
    subtitle: "Business areas × AI offerings × market fit",
    updated: "25 December 2026",
    version: "1.0",
    disclaimer:
      "Maveric offering descriptions and outcome figures are vendor-stated (Maveric Systems public pages, accessed 25 Dec 2026). Market forecasts come from third-party research with different definitions and should be read as directional. Fit scores, bundles and play recommendations are this app's analysis, not Maveric's own ratings.",
    prospectsNote:
      "The 59 accounts, triggers, ACV figures, regulatory catalysts, battlecard and executive objections come from a private prospect research file (25 Dec 2026). Treat them as research hypotheses to verify before outreach; ACV figures are estimates, not commitments."
  },

  areas: [
    {
      id: "retail",
      name: "Retail Banking",
      short: "Retail",
      kind: "domain",
      tagline: "Cards & payments, lending, current & savings accounts",
      description:
        "High volumes, thin margins and heavy regulatory obligations make retail the natural home for AI that removes cost and fraud while improving service. The buying centre is broad: retail banking, operations, risk and technology.",
      subsegments: ["Cards & Payments", "Lending", "Current & Savings Accounts"],
      whyNow: [
        "77% of banks had launched or soft-launched GenAI applications by 2025, up from 10% that had rolled them out in 2023 (EY-Parthenon).",
        "Customer service and fraud are the highest-volume AI use cases in retail banking — both have direct cost and trust impact.",
        "AI in banking market forecasts range from roughly $15B to $36B for 2025, growing at about 30%+ CAGR; definitions differ, the direction does not.",
        "Onboarding, AML and data quality remain manual, evidence-heavy and expensive to scale."
      ],
      processes: ["onboarding", "servicing", "lending", "payments", "fraud", "aml", "data"],
      openingPlay:
        "Lead with contact-centre first-call resolution (Agent Assist + InsightHub) or fraud false positives (Fraud Sight + Prism) — both have fast, measurable payback — then extend to AML capacity (T-Rex) and data confidence (Prism).",
      whitespace: [
        "Collections and recovery optimisation",
        "Deposit pricing and retention",
        "Vernacular voice servicing beyond English"
      ]
    },
    {
      id: "corporate",
      name: "Corporate Banking",
      short: "Corporate",
      kind: "domain",
      tagline: "Lending and transaction services — cash, trade and treasury",
      description:
        "Document-heavy, relationship-led and increasingly digital. Corporate banking is where document intelligence, KYB/AML and data confidence meet, with trade finance as the sharpest wedge.",
      subsegments: ["Lending", "Transaction Services", "Trade Finance", "Cash & Treasury"],
      whyNow: [
        "Trade finance and KYB are document- and data-intensive — prime for document intelligence and data confidence.",
        "Corporate banks face the same AML and credit-risk cost pressure as retail, with fewer automation options.",
        "Transaction banking is shifting from back-office efficiency to client-facing, data-led propositions."
      ],
      processes: ["onboarding", "lending", "trade", "servicing", "aml", "data"],
      openingPlay:
        "Trade finance document intelligence (DSprawl) + KYB/AML (T-Rex, Prism); then credit data confidence and relationship servicing (Agent Assist).",
      whitespace: [
        "Credit early-warning and portfolio monitoring",
        "Trade finance fraud detection",
        "Treasury and cash-flow forecasting"
      ]
    },
    {
      id: "wealth",
      name: "Wealth Management",
      short: "Wealth",
      kind: "domain",
      tagline: "Private wealth, wealth management and investment management",
      description:
        "Advisory, onboarding, suitability and client reporting. AI creates value when it gives advisors a complete client view and removes documentation and compliance drag.",
      subsegments: ["Private Wealth", "Wealth Management", "Investment Management"],
      whyNow: [
        "Hyper-personalisation and advisor productivity are the lead use cases.",
        "Suitability and evidence requirements make governance non-negotiable.",
        "Consolidation across wealth platforms creates a data-integration opportunity."
      ],
      processes: ["advisory", "onboarding", "servicing", "fraud", "aml", "data"],
      openingPlay:
        "Client intelligence (InsightHub) + advisor assist (Agent Assist) on one segment; then suitability evidence and regulatory reporting (Prism, Context.OS).",
      whitespace: [
        "Advisor copilot with portfolio reasoning",
        "Suitability documentation automation",
        "Alternative-asset data integration"
      ]
    },
    {
      id: "cm",
      name: "Capital Markets",
      short: "Capital Markets",
      kind: "domain",
      tagline: "Investment banking, fund management, brokerage and custody",
      description:
        "Trading, risk, post-trade and custody processes with the highest regulatory and resilience intensity. This is Maveric's beachhead: more than 15 years working with global investment banks.",
      subsegments: ["Investment Banking", "Fund Management", "Brokerage", "Custody"],
      whyNow: [
        "Core platform modernisation, advanced analytics, GenAI, tokenisation and regulatory complexity are the trends Maveric names for capital markets.",
        "68% of capital markets firms were using AI in 2025 — the highest of any financial services segment (Statista).",
        "Large capital markets firms invest about $104M a year in AI, and about a third of that spend is wasted on projects undermined by fractured data (KX).",
        "A Middle East capital markets transformation by Maveric cut transaction processing time by 30% and testing cycles by 50%."
      ],
      processes: ["trading", "risk", "posttrade", "fund", "aml", "docs", "sdlc", "appmod", "itops"],
      openingPlay:
        "Release confidence (Pulse + Context.OS) or risk-data confidence (Prism) on a live trading or risk platform change; then trade-document intelligence (DSprawl), AML/surveillance (T-Rex) and resilience (EdgeOps).",
      whitespace: [
        "Trade and communications surveillance",
        "Post-trade reconciliation and confirmations",
        "Tokenised assets and digital custody controls"
      ]
    },
    {
      id: "risk",
      name: "Risk, Compliance & Financial Crime",
      short: "Risk & Compliance",
      kind: "horizontal",
      tagline: "A horizontal function across every business",
      description:
        "AML, fraud, regulatory reporting, audit evidence and risk data. This is where 'Engineering Trust' becomes a budget line: regulators want traceability and explainability, and audit preparation is manual and evidence-heavy.",
      subsegments: ["Financial Crime", "Regulatory Reporting", "Risk Data & Analytics", "Internal Audit"],
      whyNow: [
        "Regulators demand system-level traceability and explainability as AI adoption accelerates.",
        "Audit preparation and regulatory reporting are manual, evidence-heavy and expensive.",
        "False positives exceed 95% in many AML environments, absorbing investigative capacity."
      ],
      processes: ["aml", "fraud", "regaudit", "risk", "data", "docs"],
      openingPlay:
        "Audit-ready evidence and alert-investigation throughput: Prism + T-Rex, with Fraud Sight for fraud. Lead with a measured baseline: alert volume, investigation time, audit prep days.",
      whitespace: [
        "Model risk management for AI/ML models",
        "Real-time surveillance",
        "Regulatory change-impact analysis"
      ]
    },
    {
      id: "tech",
      name: "Technology & Operations",
      short: "Technology & Ops",
      kind: "horizontal",
      tagline: "Software delivery, quality, modernisation, IT operations and data",
      description:
        "The technology estate is where AI-first agendas either industrialise or stall. Most banks cite core integration as the primary barrier to AI scale; AI-generated code raises new release-risk questions.",
      subsegments: ["Software Engineering", "Quality Engineering", "Application Modernisation", "IT Operations & Resilience", "Data & Documents"],
      whyNow: [
        "Most banks cite core integration as the primary barrier to AI scale; AI-generated code raises release-risk questions.",
        "Operational resilience is a regulatory obligation, not only an IT metric.",
        "Legacy estates consume the budget that AI-first agendas need."
      ],
      processes: ["sdlc", "appmod", "itops", "data", "docs"],
      openingPlay:
        "AI-native SDLC governance (Context.OS + Pulse), then application rationalisation (Modernize) and predictive operations (EdgeOps).",
      whitespace: [
        "AI code governance and model-risk controls for engineering",
        "FinOps and cloud cost",
        "Engineering knowledge management"
      ]
    }
  ],

  processes: {
    onboarding: {
      name: "Customer & client onboarding (KYC/KYB)",
      short: "Onboarding & KYC",
      matrixShort: "Onboard",
      description: "Identity verification, CIP/KYC/KYB, document collection, risk rating and account opening across retail, corporate and wealth clients.",
      areas: ["retail", "corporate", "wealth"],
      poc: { scope: "KYC document pack → structured data → risk rating on one client segment", weeks: 6, metrics: ["Onboarding cycle time", "CIP completeness", "Manual review rate"] }
    },
    servicing: {
      name: "Customer service & contact centre",
      short: "Customer service",
      matrixShort: "Service",
      description: "Contact-centre and relationship servicing: queries, disputes, complaints, next-best-action and quality assurance.",
      areas: ["retail", "corporate", "wealth"],
      poc: { scope: "Agent Assist on one queue (cards, payments or wealth servicing)", weeks: 6, metrics: ["First-call resolution", "Average handling time", "CSAT"] }
    },
    lending: {
      name: "Credit assessment & lending",
      short: "Lending",
      matrixShort: "Lending",
      description: "Credit assessment, underwriting, early warning, collections and portfolio monitoring.",
      areas: ["retail", "corporate"],
      poc: { scope: "Credit memo and early-warning signals on one lending portfolio", weeks: 8, metrics: ["Credit decision cycle time", "Early-warning lead time", "Manual data gathering effort"] }
    },
    payments: {
      name: "Cards, payments & disputes",
      short: "Payments",
      matrixShort: "Payments",
      description: "Cards, real-time payments, disputes and chargebacks.",
      areas: ["retail"],
      poc: { scope: "Fraud Sight on one payment rail, measured against a controlled baseline", weeks: 6, metrics: ["False-positive rate", "Detection time", "Dispute resolution time"] }
    },
    fraud: {
      name: "Fraud detection & investigation",
      short: "Fraud",
      matrixShort: "Fraud",
      description: "Fraud detection, verification, investigation and dispute resolution across channels.",
      areas: ["retail", "wealth", "corporate", "risk"],
      poc: { scope: "Alert triage and case investigation on one fraud typology (APP scam or account takeover)", weeks: 6, metrics: ["False positives", "Investigation time", "Loss prevented", "Audit-ready decisions"] }
    },
    aml: {
      name: "AML monitoring & investigations",
      short: "AML",
      matrixShort: "AML",
      description: "Transaction-monitoring alert triage, investigation, SAR/STR drafting and audit evidence.",
      areas: ["retail", "corporate", "wealth", "cm", "risk"],
      poc: { scope: "T-Rex on one alert queue with a measured baseline", weeks: 8, metrics: ["Alerts closed per analyst", "Investigation time", "SAR quality", "Decision traceability"] }
    },
    trade: {
      name: "Trade finance & documentary processing",
      short: "Trade finance",
      matrixShort: "Trade",
      description: "Letters of credit, UCP600 documents, invoices, bills, guarantees and documentary checks.",
      areas: ["corporate"],
      poc: { scope: "DSprawl on one set of LC and document collections", weeks: 6, metrics: ["Classification accuracy", "Document cycle time", "Manual checking effort"] }
    },
    advisory: {
      name: "Wealth advisory & portfolio management",
      short: "Wealth advisory",
      matrixShort: "Advisory",
      description: "Wealth advisory, portfolio construction, suitability, rebalancing and client reporting.",
      areas: ["wealth"],
      poc: { scope: "Advisor copilot and client intelligence on one advisory segment", weeks: 8, metrics: ["Advisor prep time", "Client response time", "Suitability evidence completeness"] }
    },
    trading: {
      name: "Trading & order execution",
      short: "Trading",
      matrixShort: "Trading",
      description: "Order capture, execution, trade lifecycle, market connectivity and trader workflows.",
      areas: ["cm"],
      poc: { scope: "Pulse on a trading-platform release train; Context.OS on change governance", weeks: 8, metrics: ["Test coverage", "Release cycle time", "Defect escape rate", "Audit-trail completeness"] }
    },
    risk: {
      name: "Market risk, ALM & regulatory reporting",
      short: "Risk & reporting",
      matrixShort: "Risk",
      description: "Market risk, ALM, liquidity, IFRS/Basel reporting, pricing and risk calculations.",
      areas: ["cm", "risk"],
      poc: { scope: "Prism on one risk-to-report chain (e.g., FRTB, IFRS 9 or liquidity reporting)", weeks: 8, metrics: ["Manual reconciliation effort", "Audit preparation time", "Data defects", "Report cycle time"] }
    },
    posttrade: {
      name: "Post-trade, clearing & settlement",
      short: "Post-trade",
      matrixShort: "Post-trade",
      description: "Trade confirmation, clearing, settlement, custody and reconciliation.",
      areas: ["cm"],
      poc: { scope: "Prism reconciliation from execution to ledger; DSprawl for confirmations", weeks: 8, metrics: ["Break resolution time", "Manual reconciliation effort", "Confirmation cycle time"] }
    },
    fund: {
      name: "Fund management & custody",
      short: "Fund & custody",
      matrixShort: "Fund",
      description: "Fund management, NAV, custody, investor servicing and distribution.",
      areas: ["cm", "wealth"],
      poc: { scope: "Data confidence for NAV and investor reporting on one fund family", weeks: 8, metrics: ["NAV validation effort", "Reporting errors", "Audit evidence completeness"] }
    },
    regaudit: {
      name: "Regulatory reporting, audit & evidence",
      short: "Audit & evidence",
      matrixShort: "Audit",
      description: "Regulatory reporting, audit evidence, controls attestation and supervisory responses.",
      areas: ["risk"],
      poc: { scope: "Prism evidence pack for one regulatory report or control", weeks: 6, metrics: ["Audit preparation time", "Evidence completeness", "Repeat findings"] }
    },
    data: {
      name: "Data management, lineage & reconciliation",
      short: "Data & lineage",
      matrixShort: "Data",
      description: "Data management, lineage, quality, reconciliation and governance.",
      areas: ["tech", "risk", "retail", "corporate", "wealth", "cm"],
      poc: { scope: "Prism on one high-risk data domain with a measured baseline", weeks: 6, metrics: ["Manual validation effort", "Data defects", "Lineage coverage", "Time to evidence"] }
    },
    sdlc: {
      name: "Software delivery & quality engineering",
      short: "SDLC & QA",
      matrixShort: "SDLC",
      description: "Requirements, design, build, test, release and change governance.",
      areas: ["tech"],
      poc: { scope: "Context.OS + Pulse on one release train", weeks: 8, metrics: ["Release cycle time", "Defect escape rate", "Test design productivity", "Audit-trail completeness"] }
    },
    appmod: {
      name: "Application rationalisation & modernisation",
      short: "App modernisation",
      matrixShort: "App mod",
      description: "Application portfolio discovery, rationalisation, refactoring and migration.",
      areas: ["tech"],
      poc: { scope: "Modernize AI on one application portfolio", weeks: 8, metrics: ["Rationalisation candidates", "Estimated run-cost saving", "Decision cycle time"] }
    },
    itops: {
      name: "IT operations, resilience & incident management",
      short: "IT operations",
      matrixShort: "IT ops",
      description: "Run operations, incident management, observability, resilience and cloud cost.",
      areas: ["tech"],
      poc: { scope: "EdgeOps on one critical service", weeks: 6, metrics: ["Mean time to resolve", "Alert noise", "Availability", "Cloud cost"] }
    },
    docs: {
      name: "Enterprise document & knowledge management",
      short: "Documents",
      matrixShort: "Docs",
      description: "Enterprise document management, knowledge search, metadata and records.",
      areas: ["tech", "corporate", "risk", "cm"],
      poc: { scope: "DSprawl on one document repository", weeks: 6, metrics: ["Search time", "Duplication", "Metadata completeness", "Audit readiness"] }
    }
  },

  offerings: [
    {
      id: "contextos",
      name: "Context.OS AI",
      shortName: "Context.OS",
      type: "Solution",
      category: "AI-native SDLC",
      tagline: "One governed system for AI-native delivery, from demand intake to post-release.",
      problem:
        "Developers already have AI. Their agents do not have the bank: the credit policy behind a rule, the architecture decision behind a pattern, the incident behind a regression test. Code ships faster, releases get less stable — and nobody can show which policy version a change was built against.",
      what:
        "Models the bank's SDLC as it actually runs — unique stages, parallel tracks, conditional branches and compliance hold points — with AI agents at each stage, a shared knowledge fabric and governance gates where risk requires them. Plugs into the existing toolchain; no rip-and-replace.",
      boundary: "A governance and context layer for the SDLC, not an IDE or a model. It orchestrates agents and gates around the bank's toolchain; validate knowledge ingestion and integration.",
      capabilities: [
        { name: "Integration Fabric", detail: "Connects Jira, Azure DevOps, Git, wikis, ITSM and monitoring; gaps in vendor-hosted cores are logged as residual risk." },
        { name: "Agentic SDLC Pipeline", detail: "Purpose-built agents for requirements, design, code, test and release, with quality gates and maker-checker approval at each hand-off." },
        { name: "Knowledge Fabric", detail: "A living digital twin of the bank: product rules, policy versions, architecture decisions and incident history in one graph, each rule with an owner and expiry date." },
        { name: "LLM Foundation", detail: "Model-agnostic routing that tracks usage, cost and model version, so changing LLM vendors does not mean rebuilding delivery." },
        { name: "Web Interface & API", detail: "Dashboards, a specification catalogue and sprint boards for delivery teams; APIs for the rest of the bank." }
      ],
      outcomes: [
        { value: "Audit trail", label: "Every agent call, decision and override logged with timestamp, model version and approver" },
        { value: "Human sign-off", label: "Maker-checker gates set by SDLC stage and risk appetite" },
        { value: "No LLM lock-in", label: "Swap or mix models without rebuilding delivery" },
        { value: "In-bank data", label: "Knowledge Fabric stays in the bank's tenant; Azure, AWS or on-premises" }
      ],
      processFit: { sdlc: 3, appmod: 2, regaudit: 2, data: 1, itops: 1, risk: 1, docs: 1, trading: 1 },
      areaFit: { retail: 2, corporate: 2, wealth: 2, cm: 2, risk: 2, tech: 3 },
      whyFit: [
        "Governance is the differentiator: gates and maker-checker are built into the hand-offs between requirement, design, code, test and release.",
        "The Knowledge Fabric turns policy versions, architecture decisions and incident history into context an agent can use.",
        "A model-agnostic foundation lets a bank swap or mix LLMs without rebuilding delivery."
      ],
      marketFit:
        "Every regulated bank scaling AI-assisted delivery. Strongest in capital markets and large banks where change governance is examined. In Japan it fits NSSOL's SI modernisation and its shift to T/A/M business models.",
      competitiveFrame:
        "Buyers may already own copilots (GitHub Copilot, Atlassian AI, ServiceNow) and DevOps tooling. Context.OS is positioned as the governance and context layer above them, not a replacement for the IDE.",
      gaps: [
        "Knowledge Fabric needs curation and ownership — every rule needs an owner and expiry date.",
        "Integration Fabric depends on toolchain access and ITSM/CMDB data quality.",
        "Value must be tied to release risk and audit effort, not developer productivity alone."
      ],
      buyingCentre: ["CIO / CTO", "Head of Engineering", "Head of Risk & Compliance", "Head of Quality Assurance"],
      conversationStarter: "When an examiner asks which policy version a change was built against, can you reconstruct it in an afternoon — or in a week?",
      source: "https://maveric-systems.com/ai-native-sdlc-solution/",
      sourceLabel: "Maveric — Context.OS AI",
      launched: "Current positioning (2026)"
    },
    {
      id: "prism",
      name: "Prism AI",
      shortName: "Prism",
      type: "Platform",
      category: "Data confidence",
      tagline: "See your data clearly. Trust it completely.",
      problem:
        "Critical data is fragmented across customer, risk, compliance, finance and operations systems. Manual validation, duplicated controls and inconsistent rules create hidden gaps, audit exposure and slow decisions. Without a provable view of data health, trust is subjective and risk compounds.",
      what:
        "Turns fragmented, low-trust data into a single provable source of truth through automated validations, reconciliation, immutable lineage and audit-ready evidence — a quantified, auditable, board-ready view of data health.",
      boundary: "A reconciliation and evidence platform, not a settlement engine or a repair bot. No autonomous write-back or exception repair is assumed; validate connectors and rule granularity.",
      capabilities: [
        { name: "Central Hub", detail: "Golden source of truth with end-to-end lineage, immutable audit trails and automated evidencing." },
        { name: "Intelligent Control Fabric", detail: "AI-driven anomaly detection across volumes, timing, sequences and outcomes, with automated controls." },
        { name: "Metadata & Rules Intelligence Engine", detail: "Versioned rules repository with lineage, multi-layer validations, low-code configuration and cross-system adapters." },
        { name: "End-to-End Reconciliation Engine", detail: "Continuous source-to-report integrity checks from operational events to MIS, dashboards and regulatory reports; errors are flagged and quarantined before they cascade." },
        { name: "Embedded Audit & Compliance Evidence", detail: "Replayable process lineage, immutable logs, automated evidence packs and control attestation." }
      ],
      outcomes: [
        { value: "50–85%", label: "reduction in audit preparation time and MRAs through automated evidence packs" },
        { value: "40–70%", label: "reduction in manual data validation and reconciliation effort" },
        { value: "50–60%", label: "faster FCM data investigation when applied in KYC / AML domains" },
        { value: "95%", label: "reduction in alert data defects" },
        { value: "99%+", label: "CIP completeness with 30–50% faster onboarding" }
      ],
      processFit: { data: 3, regaudit: 3, risk: 3, aml: 2, onboarding: 2, posttrade: 2, payments: 1, lending: 1, fund: 1 },
      areaFit: { retail: 2, corporate: 2, wealth: 2, cm: 3, risk: 3, tech: 2 },
      whyFit: [
        "Data confidence is the precondition for AI at scale — and the first question a regulator, auditor or CDO asks.",
        "Combines lineage, rules, reconciliation and evidence in one platform, rather than four disconnected tools.",
        "Quick to launch in one high-risk domain, then scales across business lines and cloud or on-prem environments."
      ],
      marketFit:
        "Regulatory reporting and risk data (capital markets, treasury, Basel, IFRS); KYC/AML data quality; AI data readiness. Strongest where the cost of a wrong number is high. In Japan it fits NSSOL's OHACO and Summit risk and reporting estate directly.",
      competitiveFrame:
        "Buyers may own data catalogues, lineage tools or reconciliation platforms (for example Collibra, Ataccama or data-observability tools). Prism's wedge is evidence and reconciliation for regulatory outcomes, not metadata management alone.",
      gaps: [
        "Requires access to source systems and to the owners of the rules.",
        "The Rules Intelligence Engine needs a governance owner to prevent rule drift.",
        "Outcome claims are vendor-stated; validate them with a measured baseline in the first two to four weeks."
      ],
      buyingCentre: ["Chief Data Officer", "CIO", "Chief Risk Officer", "Head of Regulatory Reporting", "Head of Internal Audit"],
      conversationStarter: "Can you prove that the number on page one of your regulatory report traces back to the source event — and show the evidence?",
      source: "https://maveric-systems.com/prism-platform/",
      sourceLabel: "Maveric — Prism AI",
      launched: "2026"
    },
    {
      id: "pulse",
      name: "Pulse AI",
      shortName: "Pulse",
      type: "Platform",
      category: "Quality intelligence",
      tagline: "Quality you can measure. Velocity you can trust.",
      problem:
        "Teams release faster, but visibility into cross-program dependencies and interfaces is limited. Ambiguous, non-testable requirements and manual test design leave coverage gaps; change-impact visibility is poor across interconnected systems.",
      what:
        "AI-native continuous quality intelligence across the software testing lifecycle: testable user stories, acceptance-criteria enhancement, QE agents that turn stories into scenarios and automation-ready BDD outputs, risk-focused regression and defect intelligence.",
      boundary: "Quality intelligence, not a settlement engine. Validate adapters, test execution and evidence interfaces.",
      capabilities: [
        { name: "AI-Native Knowledge Management", detail: "Hybrid RAG-based knowledge layer combining vector and graph stores; continuously ingests domain assets, playbooks, prompts, telemetry and documents." },
        { name: "Cognitive Core & Presets Library", detail: "Persona-driven, standardised tasks across the STLC, from requirement analysis to defect triage and reporting." },
        { name: "QE Agents & Workflows", detail: "Packaged agents that turn stories into design outputs, scenarios and test cases with execution prioritisation; automation-ready BDD outputs for CIT, SIT and UAT." },
        { name: "Conversational Workbench & UI", detail: "A conversational interface for quality teams to run and review the lifecycle." },
        { name: "UI Element Repository Builder", detail: "Builds and maintains the UI element repository used by automation." }
      ],
      outcomes: [
        { value: "40%", label: "faster time-to-market through optimised design and parallel execution" },
        { value: "35%", label: "reduction in testing costs via productivity and low-code adoption" },
        { value: "20%", label: "reduction in support costs via early defect detection" },
        { value: "50%", label: "increase in test automation; 60% better test design productivity and 30% better test execution" },
        { value: "100%", label: "test coverage (vendor-stated)" }
      ],
      processFit: { sdlc: 3, appmod: 2, itops: 1, risk: 2, trading: 2, payments: 2, data: 1, posttrade: 1 },
      areaFit: { retail: 2, corporate: 2, wealth: 2, cm: 3, risk: 2, tech: 3 },
      whyFit: [
        "A banking-aware knowledge fabric keeps regression relevant and risk-focused.",
        "Covers the whole STLC, not only test execution automation.",
        "Fits the toolchain banks already use, with human approval kept in the loop."
      ],
      marketFit:
        "Banks running large release trains and core or trading platform upgrades. In capital markets: trading and risk platform release quality. In Japan: Summit and SimCorp upgrade testing, and NSSOL's UAT outsourcing model.",
      competitiveFrame:
        "Test automation and quality platforms (for example Tricentis, OpenText or Selenium-based suites) automate execution. Pulse's wedge is context-aware design, risk-based regression and evidence across the lifecycle.",
      gaps: [
        "Needs a domain repository seeded with the bank's products and rules.",
        "Value depends on connecting to test management, CI/CD and defect tools.",
        "Coverage claims need a baseline audit to be credible."
      ],
      buyingCentre: ["Head of Quality Assurance", "CIO", "Head of Delivery", "Programme Director (core or trading platform)"],
      conversationStarter: "How much material release risk can you evidence before the release — and how much is still in people's heads?",
      source: "https://maveric-systems.com/pulse-platform/",
      sourceLabel: "Maveric — Pulse AI",
      launched: "Launched July 2026"
    },
    {
      id: "insighthub",
      name: "InsightHub AI",
      shortName: "InsightHub",
      type: "Platform",
      category: "Customer intelligence",
      tagline: "An AI-ready customer intelligence lakehouse.",
      problem:
        "Customer data is scattered across channels and products, so decisions, personalisation and risk controls run on partial views of the customer.",
      what:
        "Unifies customer data across channels and products into an AI-ready customer intelligence lakehouse, enabling faster decisions, sharper personalisation and stronger risk control across banking operations.",
      boundary: "A customer intelligence lakehouse, not a CRM or a core banking system. Validate data integration, consent and governance.",
      capabilities: [
        { name: "Unified customer data", detail: "Customer data across channels and products in one AI-ready layer." },
        { name: "Customer intelligence lakehouse", detail: "An AI-ready lakehouse built for banking customer data." },
        { name: "Faster decisions", detail: "Consistent, timely customer views for service, sales and risk decisions." },
        { name: "Personalisation and risk control", detail: "Sharper personalisation and stronger risk control across banking operations." }
      ],
      outcomes: [
        { value: "One view", label: "of customer data across channels and products" },
        { value: "Faster", label: "decisions with an AI-ready lakehouse" },
        { value: "Sharper", label: "personalisation and stronger risk control" }
      ],
      processFit: { data: 3, advisory: 3, servicing: 2, onboarding: 2, lending: 2, fraud: 1, payments: 1, fund: 1 },
      areaFit: { retail: 3, corporate: 2, wealth: 3, cm: 2, risk: 2, tech: 2 },
      whyFit: [
        "Customer intelligence is the foundation for personalisation, service and risk signals.",
        "Complements Agent Assist (service), Fraud Sight (fraud signals) and wealth advisory.",
        "Positions Maveric to own the customer data layer, not only the front-end use case."
      ],
      marketFit:
        "Retail and wealth are the core; corporate and capital markets client intelligence are adjacent. Customer experience and personalisation are among the most-funded AI use cases in banking.",
      competitiveFrame:
        "Customer data platforms, customer analytics and lakehouse vendors. InsightHub's wedge is a banking-specific customer model and pre-built use cases alongside Maveric's other platforms.",
      gaps: [
        "Few public proof points and metrics on the page reviewed — validate with reference conversations.",
        "Requires data integration and consent/governance design.",
        "Crowded category: lead with the use case and outcome, not the lakehouse."
      ],
      buyingCentre: ["Chief Marketing Officer", "Head of Retail Banking", "Chief Data Officer", "Head of Wealth"],
      conversationStarter: "If you could unify the customer view across channels and products, which three decisions would you improve first?",
      source: "https://maveric-systems.com/customer-experience-ai/",
      sourceLabel: "Maveric — Customer Experience AI / InsightHub AI",
      launched: "2026"
    },
    {
      id: "edgeops",
      name: "EdgeOps AI",
      shortName: "EdgeOps",
      type: "Platform",
      category: "Reliability & operations",
      tagline: "From reactive incident management to predictive operations.",
      problem:
        "IT operations are reactive: incidents are triaged after they hit, cloud costs drift, and resilience is proven only during an outage.",
      what:
        "Intelligent reliability and operations platform combining observability, automation and SRE practices to reduce disruptions, optimise cloud costs and keep banking systems resilient.",
      boundary: "A reliability and operations platform, not a replacement for the bank's ITSM or incident estate. Validate telemetry and CMDB integration.",
      capabilities: [
        { name: "Observability", detail: "Observability across the IT stack for banking systems." },
        { name: "AI-driven incident management", detail: "Automated incident management and root-cause analysis." },
        { name: "SRE practices and automation", detail: "Standardised SRE playbooks and automation for run operations." },
        { name: "Cloud cost optimisation", detail: "Optimise cloud costs while maintaining resilience." },
        { name: "Resilience management", detail: "Predict–prevent–mitigate–recover thinking applied to banking systems." }
      ],
      outcomes: [
        { value: "Predictive", label: "operations replacing reactive incident management" },
        { value: "Resilient", label: "banking systems with observability and SRE practices" },
        { value: "Lower", label: "disruption and cloud cost through automation" }
      ],
      processFit: { itops: 3, sdlc: 2, appmod: 1, data: 1, payments: 1, trading: 1 },
      areaFit: { retail: 2, corporate: 1, wealth: 1, cm: 2, risk: 2, tech: 3 },
      whyFit: [
        "Resilience is a regulatory obligation, not only an IT metric.",
        "Fits payments, trading and core banking where downtime is material.",
        "Pairs naturally with Context.OS for change governance and Pulse for release quality."
      ],
      marketFit:
        "Banks under operational-resilience regulation; capital markets trading platforms; payments. In Japan: NSSOL's technology services and stable-operations requirements.",
      competitiveFrame:
        "Observability and AIOps vendors (for example Dynatrace, Datadog or ServiceNow ITOM). EdgeOps' wedge is banking-specific SRE playbooks and outcome-based resilience evidence.",
      gaps: [
        "No public outcome metrics on the page reviewed — ask for references and a measured baseline.",
        "Needs telemetry integration and good CMDB data.",
        "Distinguish from generic AIOps: lead with resilience evidence."
      ],
      buyingCentre: ["CIO", "Head of Infrastructure", "Head of Resilience", "Head of Cloud"],
      conversationStarter: "When a payments or trading incident starts at 2 a.m., is your response predictive — and can you evidence the controls afterwards?",
      source: "https://maveric-systems.com/resilience-compliant-banking-system/",
      sourceLabel: "Maveric — Resilient and compliant banking systems",
      launched: "2026"
    },
    {
      id: "trex",
      name: "T-Rex AI",
      shortName: "T-Rex",
      type: "Solution",
      category: "Financial crime",
      tagline: "Agentic AI-powered AML assistant.",
      problem:
        "Transaction volumes are rising, regulatory expectations are tightening, and false positives exceed 95% in many AML environments. Fragmented data, manual case assembly and inconsistent decision documentation inflate cost-to-compliance and supervisory scrutiny.",
      what:
        "An agentic AI assistant that automates alert investigations — data collection, behavioural risk analysis, decision recommendation and SAR drafting — with multi-agent orchestration and full traceability.",
      boundary: "An investigation assistant; human compliance decisions remain. Scope regulatory jurisdiction and case-management interfaces.",
      capabilities: [
        { name: "Multi-Agent Orchestration", detail: "Specialised sub-agents manage data aggregation, behavioural risk analysis, decision recommendations and SAR drafting, governed with full traceability." },
        { name: "Comprehensive Risk Intelligence", detail: "Monitors high-value transactions, irregular behaviour, politically exposed persons, geographic exposure and occupational risk indicators." },
        { name: "Adaptive Financial Crime Detection", detail: "Identifies structuring, smurfing, dormant account activation and profile-inconsistent transactions." },
        { name: "Ecosystem Integration", detail: "Integrates with core banking, payments, CRM and case-management platforms." }
      ],
      outcomes: [
        { value: "up to 80%", label: "faster alert resolution" },
        { value: "30–50%", label: "of analyst capacity freed for high-risk and strategic investigations" },
        { value: "Traceable", label: "decisions, audit readiness and supervisory alignment" },
        { value: "Scalable", label: "across retail, corporate and wealth without proportional headcount" }
      ],
      processFit: { aml: 3, fraud: 2, regaudit: 2, onboarding: 1, data: 1, docs: 1 },
      areaFit: { retail: 2, corporate: 2, wealth: 2, cm: 2, risk: 3, tech: 1 },
      whyFit: [
        "Targets the biggest cost line in AML: alert investigation and false positives.",
        "An agentic workflow with traceability is designed for regulated environments.",
        "Fits alongside existing monitoring systems rather than replacing them."
      ],
      marketFit:
        "Every bank with high alert volumes; strongest in retail and corporate banking and in capital markets surveillance. In Japan, NSSOL names AML as a focus area — a ready partner play.",
      competitiveFrame:
        "AML monitoring and case-management incumbents (for example NICE Actimize, Oracle FCCM or SAS). T-Rex is an agentic investigation layer on top of existing monitoring and case tools.",
      gaps: [
        "Needs integration with case management and core/payments data.",
        "Model risk and explainability must be documented for regulators.",
        "Language localisation is required for Japan and other markets."
      ],
      buyingCentre: ["Chief Compliance Officer", "Head of Financial Crime / AML", "Chief Risk Officer", "Head of Operations"],
      conversationStarter: "What would 30–50% more analyst capacity — and an auditable decision trail — do for your AML backlog?",
      source: "https://maveric-systems.com/t-rex/",
      sourceLabel: "Maveric — T-Rex AI",
      launched: "2026"
    },
    {
      id: "agentassist",
      name: "Agent Assist AI",
      shortName: "Agent Assist",
      type: "Solution",
      category: "Customer service",
      tagline: "An AI-powered real-time companion for contact-centre agents.",
      problem:
        "Agents juggle systems, lack real-time insight and escalate queries. Average handling time is high and first-call resolution sits below where customers expect it.",
      what:
        "Real-time live transcription, speaker separation and sentiment analysis; an enterprise knowledge layer; post-call automation; next-best-action; a compliance and script engine; connectors to CRM, case management, telephony and knowledge repositories.",
      boundary: "An agent companion, not an autonomous customer-facing bot. Validate channel integration, privacy and escalation rules.",
      capabilities: [
        { name: "Real-time Conversation Engine", detail: "Live transcription, speaker separation and sentiment analysis that understands call context." },
        { name: "Enterprise Knowledge Layer", detail: "Semantic retrieval across account data, product policies, SLAs and past interactions." },
        { name: "Post-Call Automation", detail: "Auto-generates call summaries, case updates and QA logs." },
        { name: "Next-Best-Action Engine", detail: "Suggests responses, offers and escalation paths in real time." },
        { name: "Compliance & Script Engine", detail: "Presents and logs mandatory disclosures, KYC prompts and regulatory scripts." },
        { name: "Integration Layer", detail: "Connectors to CRM, case management, telephony and knowledge repositories." }
      ],
      outcomes: [
        { value: "90%", label: "first-call resolution, against an industry standard of 65–73%" },
        { value: "50%", label: "reduction in average handling time, from five minutes" },
        { value: "+30%", label: "agent productivity in a global Tier-1 bank case study" },
        { value: "+5%", label: "customer satisfaction in the same case study" }
      ],
      processFit: { servicing: 3, advisory: 2, onboarding: 1, payments: 1, lending: 1, fraud: 1 },
      areaFit: { retail: 3, corporate: 2, wealth: 2, cm: 1, risk: 1, tech: 1 },
      whyFit: [
        "One of the fastest, most measurable AI plays in banking.",
        "The compliance and script engine keeps regulated disclosures in the flow.",
        "Reuses InsightHub for the customer view."
      ],
      marketFit:
        "Retail banking and wealth contact centres; corporate service desks. In Japan: Japanese-language service quality and labour shortage.",
      competitiveFrame:
        "Contact-centre AI and agent-assist vendors (for example NICE, Genesys or Cresta). Maveric's wedge is banking-specific knowledge, compliance scripts and integration with core systems.",
      gaps: [
        "The knowledge layer needs curation from policies and procedures.",
        "Telephony and CRM integration effort.",
        "Japanese-language support is needed for the Japan play."
      ],
      buyingCentre: ["Head of Customer Service", "COO", "CIO", "Head of Retail Banking"],
      conversationStarter: "What is your first-call resolution today — and what would 90% be worth in cost and customer trust?",
      source: "https://maveric-systems.com/agent-assist-solution/",
      sourceLabel: "Maveric — Agent Assist AI",
      launched: "2026"
    },
    {
      id: "dsprawl",
      name: "DSprawl AI",
      shortName: "DSprawl",
      type: "Solution",
      category: "Document intelligence",
      tagline: "Turn enterprise document sprawl into governed intelligence.",
      problem:
        "Critical documents are dispersed across SharePoint, shared drives, cloud repositories and email archives — duplication, inconsistent metadata, unreliable search, compliance exposure and slow trade finance, payments and legal reviews.",
      what:
        "AI-powered document intelligence that ingests, organises and vectorises enterprise documents, enriches metadata, builds contextual linkages and enables semantic search and grounded chat.",
      boundary: "Document intelligence and knowledge governance, not a records-management system of record. Validate supported document types and extraction accuracy.",
      capabilities: [
        { name: "Automated Metadata Enrichment", detail: "Extracts, standardises and enriches document attributes for enterprise-wide classification." },
        { name: "AI-Powered Chat Interface", detail: "Grounded responses from enterprise content using structured prompt libraries." },
        { name: "Multi-Source Integration", detail: "Pre-built connectors for SharePoint, enterprise drives and cloud storage." },
        { name: "Vectorisation Engine", detail: "Embeddings for semantic, context-aware search beyond keyword matching." },
        { name: "Knowledge Graph Mapping", detail: "Contextual linkages between related documents across repositories." },
        { name: "Governance & Observability Dashboards", detail: "Usage, duplication, document lineage and compliance status in real time." }
      ],
      outcomes: [
        { value: "70–80%", label: "reduction in document duplication" },
        { value: "up to 80%", label: "of search and duplication effort eliminated" },
        { value: "Faster", label: "trade finance processing through auto-classification of UCP600 documents, LCs, invoices and bills" },
        { value: "Audit-ready", label: "documentation aligned to Basel, AML/KYC and internal governance" }
      ],
      processFit: { docs: 3, trade: 3, onboarding: 2, regaudit: 2, posttrade: 2, lending: 1, advisory: 1, aml: 1 },
      areaFit: { retail: 1, corporate: 3, wealth: 2, cm: 2, risk: 2, tech: 2 },
      whyFit: [
        "Document-heavy processes are where AI can remove work rather than just assist.",
        "Strong in corporate banking trade finance and in compliance and legal evidence.",
        "Governance dashboards answer the records-management question."
      ],
      marketFit:
        "Corporate banking trade finance; compliance and legal; capital markets confirmations and agreements; enterprise knowledge management. In Japan, Japanese-language document processing is a localisation requirement.",
      competitiveFrame:
        "Intelligent document processing vendors (for example Hyperscience, ABBYY or Azure Document Intelligence) and enterprise search tools. DSprawl's wedge is enterprise-wide knowledge governance, not only extraction.",
      gaps: [
        "Japanese-language and local records-governance requirements.",
        "Connector and permission mapping.",
        "Metadata quality depends on source hygiene."
      ],
      buyingCentre: ["COO", "Head of Trade Finance", "Head of Compliance", "Chief Data Officer"],
      conversationStarter: "How many versions of the same policy or trade document exist across your repositories — and who can find the right one in seconds?",
      source: "https://maveric-systems.com/dsprawl/",
      sourceLabel: "Maveric — DSprawl AI",
      launched: "2026"
    },
    {
      id: "modernize",
      name: "Modernize AI",
      shortName: "Modernize",
      type: "Solution",
      category: "Application modernisation",
      tagline: "AI-driven application rationalisation and modernisation.",
      problem:
        "Budget-heavy legacy application estates stand in the way of AI-first banking; technical debt and maintenance overheads consume change capacity.",
      what:
        "An end-to-end methodology to discover, optimise and modernise complex banking technology landscapes: AI-led discovery, smart rationalisation using the 7R framework, automated refactoring and continuous optimisation.",
      boundary: "Rationalisation and modernisation analysis, not an automatic migration. Validate inventory access, dependencies and target architecture.",
      capabilities: [
        { name: "AI-led Discovery", detail: "Classifies applications, predicts interdependencies and analyses utilisation to define a target-state architecture." },
        { name: "Smart Rationalization", detail: "AI-powered simulators recommend retire, retain, rehost or refactor paths using the 7R framework." },
        { name: "Automated Refactoring", detail: "AI-assisted code migration and validation to accelerate modernisation." },
        { name: "Continuous Optimization", detail: "Predictive analytics monitor portfolio health and sustainability." }
      ],
      outcomes: [
        { value: "25–30%", label: "portfolio reduction through AI-driven rationalisation" },
        { value: "40–50%", label: "faster modernisation and decision cycles" },
        { value: "60–70%", label: "reduction in technical debt and maintenance overheads" }
      ],
      processFit: { appmod: 3, sdlc: 2, itops: 1, data: 1, risk: 1, trading: 2, regaudit: 1 },
      areaFit: { retail: 2, corporate: 1, wealth: 1, cm: 2, risk: 2, tech: 3 },
      whyFit: [
        "AI-first agendas stall on legacy estates; rationalisation is the prerequisite.",
        "7R and simulation make the target-state conversation concrete.",
        "Feeds Context.OS and Pulse with a cleaner application landscape."
      ],
      marketFit:
        "Banks with large legacy portfolios; capital markets core platform modernisation. In Japan: NSSOL's modernisation and system development business.",
      competitiveFrame:
        "Application portfolio management and modernisation vendors (for example CAST, vFunction or IBM ADDI). Maveric's wedge is banking domain context plus delivery capability.",
      gaps: [
        "Discovery needs application, dependency and usage data.",
        "Modernisation is a multi-quarter programme — sell the first wave.",
        "Automated refactoring claims need code-level validation."
      ],
      buyingCentre: ["CIO", "Chief Architect", "Head of Application Development", "CFO / Head of IT Finance"],
      conversationStarter: "What share of your application estate is ready to retire, retain or refactor — and what would that release in budget and change capacity?",
      source: "https://maveric-systems.com/application-rationalization-modernization/",
      sourceLabel: "Maveric — Modernize AI",
      launched: "2026"
    },
    {
      id: "fraudsight",
      name: "Fraud Sight AI",
      shortName: "Fraud Sight",
      type: "Solution",
      category: "Fraud defence",
      tagline: "Agentic AI fraud defence, built for enterprise scale.",
      problem:
        "Fraud schemes are growing in scale and subtlety — phishing, APP scams, synthetic identities, account takeovers. Traditional investigations are slow and expensive; high case volumes and false positives overwhelm analysts.",
      what:
        "AI-powered fraud defence that detects, verifies and resolves threats in real time with traceable, audit-ready decisions: specialised agents for detection, verification and resolution, conversational intake, unified data and adaptive reinforcement learning.",
      boundary: "Detection and investigation support; no autonomous blocking is assumed. Validate false positives, model governance and decision rights.",
      capabilities: [
        { name: "Intelligent AI Framework", detail: "Specialised agents collaborate on detection, verification and resolution." },
        { name: "Scalable Architecture", detail: "Flexible, non-disruptive design that integrates with existing systems via APIs." },
        { name: "End-to-End Traceability", detail: "Every interaction, AI decision and analyst action is logged for compliance audits." },
        { name: "Adaptive Learning", detail: "Reinforcement learning evolves models with changing fraud trends and analyst feedback." },
        { name: "Conversational Intake", detail: "Validates alerts and confidence scores through conversation." }
      ],
      outcomes: [
        { value: "2x", label: "faster threat detection while cutting false positives by 80%" },
        { value: "40–50%", label: "cost reduction and 25% higher operational efficiency" },
        { value: "50–60%", label: "faster review completion with 100% audit-ready decisions" },
        { value: "70–80%", label: "reduction in readiness effort; 3x faster risk assessments" }
      ],
      processFit: { fraud: 3, payments: 3, aml: 2, onboarding: 2, lending: 2, servicing: 1, regaudit: 1 },
      areaFit: { retail: 3, corporate: 2, wealth: 2, cm: 2, risk: 3, tech: 1 },
      whyFit: [
        "False positives are the shared pain of fraud and AML teams.",
        "Real-time detection with traceable decisions fits regulated, high-risk environments.",
        "Integrates with core banking, payment and case-management systems without rip-and-replace."
      ],
      marketFit:
        "Retail banking, payments, wealth and corporate banking; capital markets client fraud. Fraud and financial crime are among the top AI investment areas in BFSI.",
      competitiveFrame:
        "Fraud detection and case-management incumbents (for example Feedzai, Featurespace, SAS or NICE Actimize). Fraud Sight is an agentic decision and investigation layer that can sit alongside existing detection.",
      gaps: [
        "Needs real-time access to payment and core banking data.",
        "Model governance and explainability for regulators.",
        "Measure false-positive reduction against a controlled baseline."
      ],
      buyingCentre: ["Chief Risk Officer", "Head of Fraud", "Head of Payments", "COO"],
      conversationStarter: "What do your false positives cost you — in analyst time and in customer friction?",
      source: "https://maveric-systems.com/fraud-sight/",
      sourceLabel: "Maveric — Fraud Sight AI",
      launched: "2026"
    }
  ],

  markets: [
    {
      id: "cm",
      name: "Capital markets firms",
      kicker: "Beachhead",
      who: "Investment banks, brokerages, custodians, asset and fund managers",
      why:
        "Maveric has more than 15 years with global investment banks, and capital markets is where the regulatory, data and release-risk pain is most concentrated. The portfolio's trust layer — Prism, Pulse, EdgeOps and InsightHub, plus Context.OS for governed delivery — maps directly to trading, risk and post-trade processes; the AI solutions add process-level wins in documents, AML and fraud.",
      signals: [
        { stat: "68%", text: "of capital markets firms were actively using AI in 2025 — the highest adoption of any financial services segment.", source: "Statista — AI in finance", url: "https://www.statista.com/topics/7083/artificial-intelligence-ai-in-finance/" },
        { stat: "$104M", text: "average annual AI investment by large capital markets firms; about 33% is wasted on cancelled, delayed or underperforming projects, with fractured data cited as the cause.", source: "KX Capital Markets Data Report 2026 (via HPCwire)", url: "https://www.hpcwire.com/bigdatawire/this-just-in/kx-research-reveals-capital-markets-firms-gain-a-six-month-competitive-edge-with-ai/" },
        { stat: "~$45B → $120B", text: "estimated AI in capital markets and algorithmic trading market, 2025 to 2032 (about 15% CAGR).", source: "Alora Advisory", url: "https://aloraadvisory.com/insights/global-ai-in-capital-markets-and-algorithmic-trading-market-outlook-2032" },
        { stat: "30% / 50%", text: "faster transaction processing and shorter testing cycles in a Middle East capital markets transformation delivered by Maveric.", source: "Maveric — Capital Markets", url: "https://maveric-systems.com/capital-markets/" }
      ],
      bestFit: ["prism", "pulse", "contextos", "edgeops", "dsprawl", "modernize", "trex", "fraudsight", "insighthub"],
      entryPlays: [
        { title: "Release confidence for a trading or risk release train", detail: "Pulse + Context.OS on one release train: measure test coverage, release cycle time and audit-trail completeness.", offerings: ["pulse", "contextos"] },
        { title: "Risk-data and regulatory-reporting confidence", detail: "Prism on one risk-to-report chain (for example FRTB, IFRS 9 or liquidity reporting), with Context.OS for change governance.", offerings: ["prism", "contextos"] },
        { title: "Post-trade document and reconciliation intelligence", detail: "DSprawl for confirmations and agreements; Prism for execution-to-ledger reconciliation.", offerings: ["dsprawl", "prism"] },
        { title: "AML and surveillance investigation capacity", detail: "T-Rex on one alert queue; Fraud Sight where client fraud overlaps with financial crime.", offerings: ["trex", "fraudsight"] }
      ],
      objections: [
        { objection: "We already have testing, lineage or case-management tools.", response: "Maveric's platforms are designed to sit alongside them. The proposition is outcome evidence — release risk, data confidence, investigation throughput — not a rip-and-replace." },
        { objection: "Our data is too fragmented for AI.", response: "That is the case for starting with Prism on one high-risk domain. A six-to-eight week baseline turns 'our data is bad' into a quantified, fixable number." },
        { objection: "We are already building with a model vendor.", response: "Maveric is not competing to be the model. Context.OS is model-agnostic and the trust layer — policy context, gates and audit trail — around whatever models the firm uses." }
      ],
      watchouts: [
        "Capital markets buyers are sceptical of generic AI claims: lead with a named process and a measurable baseline.",
        "Model risk, explainability and data residency must be answered in the first meeting.",
        "Large firms have long procurement cycles: land with a focused PoC sponsored by a process owner."
      ]
    },
    {
      id: "japan",
      name: "Japan & APAC via NS Solutions",
      kicker: "Scale multiplier",
      who: "Japanese banks, securities firms, asset managers and insurers served through NS Solutions' Financial Platform Division",
      why:
        "NS Solutions gives Maveric a trusted route into Japan's largest financial institutions. The fit is strongest where NSSOL's platform estate meets Maveric's trust layer: risk and reporting data confidence (OHACO, Summit), release and UAT quality (Summit and SimCorp upgrades), governed SDLC, and AML. NSSOL's stated AI strategy and its shift to asset-driven business models make a reusable AI platform a natural conversation.",
      signals: [
        { stat: "15+ products", text: "managed by NSSOL's Financial Platform Division across Treasury & Capital Markets, quant engineering, ALM/P&L, Basel/liquidity, IFRS, corporate treasury and transaction banking — with Maveric listed among its AI partners.", source: "NS Solutions Financial Platform Division leadership profile (LinkedIn, self-reported)", url: "https://www.linkedin.com/in/shinsuke0802" },
        { stat: "Summit + OHACO", text: "NSSOL's Summit (Teciem) installed base and its OHACO reporting and quant products are being taken to APAC through an expanded Teciem partnership (May 2026).", source: "IBTimes JP / Teciem", url: "https://jp.ibtimes.com/nssol-teciem-partner-expand-ohaco-capital-markets-solutions-across-asia-pacific-100936" },
        { stat: "T/A/M shift", text: "NSSOL's 2025–2027 mid-term plan moves from traditional SI to T/A/M business models, targets an India base for UAT outsourcing and treats generative AI as a productivity lever.", source: "NS Solutions — offering and financial solutions briefing (Mar 2026, PDF)", url: "https://www.nssol.nipponsteel.com/ir/business/pdf/20260318_offering&finance.pdf" },
        { stat: "AML focus", text: "NSSOL's financial solutions business names anti-money-laundering as a growth area alongside RegTech and embedded finance.", source: "NS Solutions careers media", url: "https://nssol.brandmedia.i-myrefer.jp/media/detail/4193" }
      ],
      bestFit: ["prism", "pulse", "contextos", "trex", "dsprawl", "fraudsight", "agentassist"],
      entryPlays: [
        { title: "Risk-data confidence for Summit and OHACO reporting", detail: "Prism alongside OHACO/Summit reporting chains: reconcile source-to-report and produce evidence packs for market-risk and regulatory reporting.", offerings: ["prism"] },
        { title: "AI-native QA for upgrade release trains", detail: "Pulse for Summit and SimCorp upgrade and UAT testing; align with NSSOL's UAT outsourcing model and its planned India base.", offerings: ["pulse", "contextos"] },
        { title: "AML investigation acceleration for Japanese banks", detail: "T-Rex with Japanese-language case documentation; Prism for alert-data quality.", offerings: ["trex", "prism"] },
        { title: "Governed SDLC for bank engineering", detail: "Context.OS + Pulse for SDLC governance, change traceability and audit evidence.", offerings: ["contextos", "pulse"] }
      ],
      objections: [
        { objection: "We already have our own AI factory and partner ecosystem.", response: "Position Maveric as a complementary trust layer — data confidence, quality evidence and SDLC governance — that makes NSSOL's models and platforms usable in regulated production." },
        { objection: "Maveric is new to Japan.", response: "Lead with NSSOL as the trusted front door and with Maveric's banking-only, production-incubated platforms. Start with a joint PoC on an existing Summit or OHACO account." },
        { objection: "Japanese language and data residency.", response: "Design for local language and residency from day one: Japanese document models, in-country or tenant-isolated deployment, and local case management." }
      ],
      watchouts: [
        "Partner-led governance: agree who owns the account, the pricing and the first conversation.",
        "Japanese-language localisation for documents, chat and case notes is a real workstream, not a detail.",
        "Respect NSSOL's own AI stack: compete on trust and banking process depth, not on being another model vendor."
      ]
    },
    {
      id: "banks",
      name: "Tier-1 and Tier-2 banks",
      kicker: "Volume market",
      who: "Retail, corporate and wealth banks moving from AI pilots to production",
      why:
        "The constraint is no longer experimentation — it is industrialisation. Most banks can pilot; few can put AI into production with evidence. Maveric's platforms are banking-only, production-incubated and outcome-instrumented, which fits the second wave of AI spend: data confidence, quality evidence, SDLC governance and process-level wins in service, fraud and AML.",
      signals: [
        { stat: "47%", text: "of banks had rolled out GenAI applications in 2025, up from about 10% in 2023; 90% were at beta-testing stage or further.", source: "EY-Parthenon Generative AI in Banking survey, 2025", url: "https://www.ey.com/en_us/insights/banking-capital-markets/ai-in-banking-ey-parthenon-genai-survey-insights" },
        { stat: "52% vs 16%", text: "of banks had piloted agentic AI, but only 16% had fully deployed use cases.", source: "EY and MIT Technology Review Insights, 2025", url: "https://www.ey.com/en_us/insights/banking-capital-markets/eight-ways-banks-can-move-ai-from-pilot-to-performance" },
        { stat: "$36.1B → $328.8B", text: "AI in banking market forecast, 2025 to 2033, at a 31.8% CAGR. Another estimate puts 2025 at $15.3B growing to $67.7B by 2030 — definitions differ, the direction is the same.", source: "Grand View Research; The Business Research Company", url: "https://www.grandviewresearch.com/industry-analysis/artificial-intelligence-banking-market-report" }
      ],
      bestFit: ["agentassist", "fraudsight", "insighthub", "trex", "prism", "dsprawl", "contextos", "pulse", "edgeops", "modernize"],
      entryPlays: [
        { title: "Contact-centre first-call resolution", detail: "Agent Assist + InsightHub on one queue: FCR, handling time and CSAT measured against baseline.", offerings: ["agentassist", "insighthub"] },
        { title: "Fraud false-positive reduction", detail: "Fraud Sight + Prism on one payment rail or fraud typology.", offerings: ["fraudsight", "prism"] },
        { title: "AML investigation capacity", detail: "T-Rex + Prism on one alert queue; baseline alert volume, investigation time and SAR quality.", offerings: ["trex", "prism"] },
        { title: "Audit-ready regulatory reporting", detail: "Prism + Context.OS for one report or control, with evidence packs and change traceability.", offerings: ["prism", "contextos"] },
        { title: "AI-native SDLC governance", detail: "Context.OS + Pulse + Modernize on one release train and application portfolio.", offerings: ["contextos", "pulse", "modernize"] }
      ],
      objections: [
        { objection: "We already have a GenAI platform.", response: "Maveric is the trust layer around it — data confidence, quality evidence and SDLC governance — not another model vendor." },
        { objection: "Our data is not ready.", response: "Start with Prism on one high-risk domain. A measured baseline in six weeks makes the business case and de-risks the rest of the programme." },
        { objection: "We cannot pause releases for a PoC.", response: "The PoCs are designed to run alongside a live release train or queue, with success metrics agreed before the start." }
      ],
      watchouts: [
        "Avoid generic 'AI transformation' pitches: name the process, the baseline and the outcome.",
        "Many banks have a preferred systems integrator: partner early with the account team.",
        "Vendor-stated metrics need to be re-baselined in the customer's environment."
      ]
    },
    {
      id: "growth",
      name: "Middle East & India growth markets",
      kicker: "Reference-led growth",
      who: "Capital markets firms and banks in the GCC, India and APAC",
      why:
        "Maveric already has a capital markets reference in the Middle East and delivery depth in India. The plays are modernisation and assurance bundles — a concrete reference story, local delivery and a price point that fits growth-market budgets.",
      signals: [
        { stat: "30% / 50%", text: "faster transaction processing and shorter testing cycles at a leading Middle Eastern bank, with multi-country expansion enabled.", source: "Maveric — Capital Markets", url: "https://maveric-systems.com/capital-markets/" },
        { stat: "APAC lead", text: "Asia-Pacific was the largest and fastest-growing region in the AI in banking market, according to The Business Research Company (2026 report).", source: "The Business Research Company", url: "https://www.thebusinessresearchcompany.com/report/AI-in-banking-global-market-report" },
        { stat: "Global delivery", text: "Maveric lists offices and delivery centres in India, Singapore, Dubai, London, the US and Mexico.", source: "Maveric — Deep Banking DNA", url: "https://maveric-systems.com/deep-banking-dna/" }
      ],
      bestFit: ["prism", "pulse", "modernize", "contextos", "fraudsight", "agentassist"],
      entryPlays: [
        { title: "Modernisation + assurance bundle", detail: "Pulse + Modernize + Context.OS for a core or trading platform upgrade: quality evidence, portfolio rationalisation and change governance.", offerings: ["pulse", "modernize", "contextos"] },
        { title: "Risk-data confidence for regulatory reporting", detail: "Prism for risk and regulatory reporting data, starting with one high-risk domain.", offerings: ["prism"] },
        { title: "Retail fraud and service", detail: "Fraud Sight + Agent Assist for high-volume retail operations.", offerings: ["fraudsight", "agentassist"] }
      ],
      objections: [
        { objection: "Budget pressure.", response: "Lead with cost-of-quality, fraud losses or audit effort — the metrics the business already tracks." },
        { objection: "Local data residency.", response: "Prism, Context.OS and the other platforms are designed for in-tenant, cloud or on-premises deployment." }
      ],
      watchouts: [
        "Price sensitivity: shape the first engagement as a fixed-scope PoC.",
        "Local language and regulatory variation across markets.",
        "Use the Middle East reference carefully and with permission."
      ]
    }
  ],

  guide: {
  "intro": "Use this guide to run a working session on the portfolio, the accounts and the plays. It covers how to use the app, ten questions to ask a prospect or partner, a 90-day engagement plan and an editable follow-up note.",
  "steps": [
    {
      "title": "Open with the portfolio on a page",
      "text": "Ten offerings, six business areas, eighteen processes. Use Offerings and Fit Matrix if the conversation goes deeper on any one platform."
    },
    {
      "title": "Pick the segment and the prospect",
      "text": "Use Market Fit for the segment thesis and Prospects for the named institution. Filter by region, tier or trigger."
    },
    {
      "title": "Build the play",
      "text": "Choose the business area and process in Play Builder; show the bundle, the PoC scope, success metrics and the opportunity brief."
    },
    {
      "title": "Close with next steps",
      "text": "Use the questions below, agree the next step and send the follow-up note from the template."
    }
  ],
  "questions": [
    "Which business process is most exposed to manual reconciliation, audit evidence or release risk today?",
    "What would 30–50% more analyst capacity — with an auditable decision trail — do for your AML backlog?",
    "Can you prove that the number on page one of your regulatory report traces back to the source event — and show the evidence?",
    "Which part of your application estate is ready to retire, retain or refactor — and what would that release in budget and change capacity?",
    "What would it be worth to detect fraud faster and cut false positives by 80%?",
    "How many versions of the same policy or trade document exist across your repositories — and who can find the right one in seconds?",
    "How much material release risk can you evidence before the release — and how much is still in people's heads?",
    "Which platform or solution should lead the first engagement — and what would success look like in 90 days?",
    "How are PoCs funded, staffed and evaluated? What is the typical duration and exit criterion?",
    "What are the biggest adoption blockers today: pricing, product gaps, integration or internal alignment?"
  ],
  "plan": [
    {
      "phase": "Days 1–30",
      "theme": "Discover",
      "items": [
        "Pick one business area and one process; gather the baseline metrics and the stakeholders.",
        "Map the accounts and triggers; confirm the public facts before outreach.",
        "Agree the problem statement and the success metrics."
      ]
    },
    {
      "phase": "Days 31–60",
      "theme": "Validate",
      "items": [
        "Run a discovery workshop; validate the bundle and the boundary statements.",
        "Agree the PoC scope, data access and acceptance criteria.",
        "Identify reusable extension candidates."
      ]
    },
    {
      "phase": "Days 61–90",
      "theme": "Prove",
      "items": [
        "Run the PoC and measure against the baseline.",
        "Package the play brief and the handover artefacts.",
        "Review the results and decide the next play."
      ]
    }
  ],
  "followUp": {
    "subject": "Follow-up: [account] — [process] next steps",
    "body": "Hi [Name],\n\nThank you for the conversation about [topic]. As discussed, I have captured the next steps below:\n\n- Scope: [business area / process]\n- Proposed next step: [workshop / PoC / discovery]\n- Proposed time: {slot1}, {slot2} or {slot3}\n- Owner and date: [owner], [date]\n\nI have attached the one-page play brief for review. Please let me know if the scope and success metrics look right, and who from your team should join the next session.\n\nBest regards,\n[Your name]"
  }
},

  sources: [
    {
      group: "Maveric portfolio (vendor pages, accessed 25 Dec 2026)",
      items: [
        { label: "Maveric Systems — home", url: "https://maveric-systems.com/", note: "AI platforms, CIO solutions and focus domains." },
        { label: "Context.OS AI — AI-native SDLC", url: "https://maveric-systems.com/ai-native-sdlc-solution/", note: "Components, benefits and positioning." },
        { label: "Prism AI — Data Confidence Platform", url: "https://maveric-systems.com/prism-platform/", note: "Components and outcome figures." },
        { label: "Pulse AI — Continuous Quality Intelligence", url: "https://maveric-systems.com/pulse-platform/", note: "Components and outcome figures." },
        { label: "Customer Experience AI / InsightHub AI", url: "https://maveric-systems.com/customer-experience-ai/", note: "InsightHub description." },
        { label: "Resilient and compliant banking systems / EdgeOps AI", url: "https://maveric-systems.com/resilience-compliant-banking-system/", note: "EdgeOps description." },
        { label: "T-Rex AI — agentic AML assistant", url: "https://maveric-systems.com/t-rex/", note: "Capabilities and outcome figures." },
        { label: "Agent Assist AI", url: "https://maveric-systems.com/agent-assist-solution/", note: "Capabilities and outcome figures." },
        { label: "Fraud Sight AI", url: "https://maveric-systems.com/fraud-sight/", note: "Capabilities and outcome figures." },
        { label: "DSprawl AI", url: "https://maveric-systems.com/dsprawl/", note: "Capabilities and outcome figures." },
        { label: "Modernize AI", url: "https://maveric-systems.com/application-rationalization-modernization/", note: "Capabilities and outcome figures." },
        { label: "Capital Markets", url: "https://maveric-systems.com/capital-markets/", note: "Industry trends, 15+ years with global investment banks, Middle East case study." },
        { label: "Deep Banking DNA", url: "https://maveric-systems.com/deep-banking-dna/", note: "Domain coverage, operations and technology transformation areas, offices." },
        { label: "AI at the Core", url: "https://maveric-systems.com/ai-at-the-core/", note: "Platform positioning and AI@Scale framework." },
        { label: "Engineering Trust in AI-First Banking", url: "https://maveric-systems.com/news-events/engineering-trust-ai-first-banking/", note: "May 2026 positioning and portfolio overview." },
        { label: "Pulse AI launch", url: "https://maveric-systems.com/news-events/pulseai-for-banking-quality-intelligence/", note: "July 2026 launch and outcome claims." },
        { label: "AI platforms in banking are becoming the growth engine", url: "https://maveric-systems.com/news-events/ai-platforms-in-banking-growth/", note: "Portfolio and go-to-market model." }
      ]
    },
    {
      group: "Market and partner sources (accessed 25 Dec 2026)",
      items: [
        { label: "Statista — AI in finance statistics", url: "https://www.statista.com/topics/7083/artificial-intelligence-ai-in-finance/", note: "Adoption and spending estimates, 2025–2028." },
        { label: "KX Capital Markets Data Report 2026 (via HPCwire)", url: "https://www.hpcwire.com/bigdatawire/this-just-in/kx-research-reveals-capital-markets-firms-gain-a-six-month-competitive-edge-with-ai/", note: "AI investment and data-fragmentation findings." },
        { label: "Alora Advisory — AI in capital markets outlook", url: "https://aloraadvisory.com/insights/global-ai-in-capital-markets-and-algorithmic-trading-market-outlook-2032", note: "Market size estimate, 2025–2032." },
        { label: "EY-Parthenon — GenAI in banking survey 2025", url: "https://www.ey.com/en_us/insights/banking-capital-markets/ai-in-banking-ey-parthenon-genai-survey-insights", note: "Bank GenAI adoption and rollout." },
        { label: "EY — Eight ways banks can move AI from pilot to performance", url: "https://www.ey.com/en_us/insights/banking-capital-markets/eight-ways-banks-can-move-ai-from-pilot-to-performance", note: "Agentic AI pilot vs deployment." },
        { label: "Grand View Research — AI in banking market", url: "https://www.grandviewresearch.com/industry-analysis/artificial-intelligence-banking-market-report", note: "Market size forecast, 2025–2033." },
        { label: "The Business Research Company — AI in banking market report 2026", url: "https://www.thebusinessresearchcompany.com/report/AI-in-banking-global-market-report", note: "Alternative market estimate; APAC lead." },
        { label: "IBTimes JP — NSSOL and Teciem expand OHACO partnership", url: "https://jp.ibtimes.com/nssol-teciem-partner-expand-ohaco-capital-markets-solutions-across-asia-pacific-100936", note: "OHACO expansion across APAC, May 2026." },
        { label: "Teciem — NS Solutions partnership announcement", url: "https://teciem.com/press/ns-solution-announcment/", note: "Summit and OHACO collaboration." },
        { label: "NS Solutions — offering and financial solutions briefing", url: "https://www.nssol.nipponsteel.com/ir/business/pdf/20260318_offering&finance.pdf", note: "Financial Platform Division strategy, T/A/M model, India base (Japanese)." },
        { label: "NS Solutions — FY2026 Q2 results", url: "https://www.nssol.nipponsteel.com/en/ir/pdf/FY_Mar_2027_2Q_Financial_Information.pdf", note: "Mid-term plan progress and financial products." },
        { label: "NS Solutions careers media — financial solutions", url: "https://nssol.brandmedia.i-myrefer.jp/media/detail/4193", note: "RegTech, AML and embedded finance focus (Japanese)." }
      ]
    },
    {
      group: "Prospect research (private file, 25 Dec 2026)",
      items: [
        { label: "Prospect research file (not published)", url: "", note: "Accounts, triggers, ACV estimates, catalysts, battlecard and objections are research hypotheses from a private file. Verify before outreach." }
      ]
    }
  ]
,

  accounts: [
  {
    "id": "t3-1",
    "name": "Eastern Bankshares",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$25B Assets",
    "core": "Fiserv / Multi-Core",
    "priority": "High",
    "acv": 1.1,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "Cambridge Trust & HarborOne M&A integration, dual-ledger conversion & CoreAdvance readiness.",
    "poc": "90-day Fixed-Outcome M&A Ledger Recon & Automated Conversion Regression Pod ($275K).",
    "siFail": "Cognizant & Infosys pitch 18-month T&M merger factories and staff $25B banks with junior B-teams.",
    "wedge": "Direct CEO/CIO peer sponsorship + Above-the-Core PRISM/PULSE assurance with milestone-gated pricing."
  },
  {
    "id": "t3-2",
    "name": "Atlantic Union Bankshares",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "$25B–$37B Assets",
    "core": "FIS / Multi-Core",
    "priority": "High",
    "acv": 1.2,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "Sandy Spring Bancorp merger conversion + crossing $30B SR 26-2 continuous exam bracket.",
    "poc": "90-day Post-Merger Schema Validation & SR 26-2 Agentic Governance Pod ($310K).",
    "siFail": "Big SIs show highhandedness in governance escalations and lack turnkey SR 26-2 audit trails.",
    "wedge": "Banking-only M&A conversion specialists + Context.OS AI examiner-ready maker-checker gates."
  },
  {
    "id": "t3-3",
    "name": "Glacier Bancorp",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$28B Assets",
    "core": "Jack Henry",
    "priority": "High",
    "acv": 1,
    "timeline": "Q2 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI"
    ],
    "trigger": "Serial multi-bank acquirer on Jack Henry approaching $30B regulatory threshold.",
    "poc": "90-day Repeatable Jack Henry M&A Conversion & Recon Accelerator ($260K).",
    "siFail": "Tier-1 SIs ignore $28B multi-division community models and push bloated enterprise rewrites.",
    "wedge": "Repeatable M&A integration factory-in-a-box cutting conversion test cycles by 40%."
  },
  {
    "id": "t3-4",
    "name": "First Interstate BancSystem",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$30B Assets",
    "core": "Fiserv / Multi-Core",
    "priority": "High",
    "acv": 1.1,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PULSE AI",
      "EDGE OPS.AI"
    ],
    "trigger": "Crossing $30B SR 26-2 threshold across multi-state operations requiring operational resilience.",
    "poc": "90-day SR 26-2 AI Governance & Automated Release Quality Pod ($285K).",
    "siFail": "Rigid offshore SI hierarchies clash with regional bank executive responsiveness.",
    "wedge": "Direct CIO partnership delivering governed agentic SDLC & 24/7 operational telemetry."
  },
  {
    "id": "t3-5",
    "name": "Provident Financial Services",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$24B Assets",
    "core": "FIS / Core",
    "priority": "High",
    "acv": 0.9,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "Lakeland Bancorp merger integration & post-conversion data harmonization.",
    "poc": "90-day Golden-Source Ledger Recon & Regression Suite ($250K).",
    "siFail": "Big SIs burn budget on 6-month discovery decks before touching live reconciliation.",
    "wedge": "Pre-built PRISM AI reconciliation engine delivering $0.00 ledger variance in 90 days."
  },
  {
    "id": "t3-6",
    "name": "WSFS Financial",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$21B Assets",
    "core": "Multi-Core / Trust",
    "priority": "Medium",
    "acv": 0.85,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PRISM AI",
      "INSIGHT HUB.AI",
      "Context.OS AI"
    ],
    "trigger": "Wealth/trust + commercial banking cross-sell & unified customer intelligence.",
    "poc": "90-day Wealth-to-Commercial Data Confidence & Lakehouse Pod ($240K).",
    "siFail": "Horizontal SIs lack specialized trust/wealth + commercial banking domain depth.",
    "wedge": "25-year Banking-Only specialists unifying wealth & commercial silos via INSIGHT HUB.AI."
  },
  {
    "id": "t3-7",
    "name": "Independent Bank Corp (Rockland Trust)",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$20B Assets",
    "core": "Fiserv",
    "priority": "Medium",
    "acv": 0.8,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PULSE AI",
      "Context.OS AI"
    ],
    "trigger": "Fiserv CoreAdvance roadmap evaluation & 80+ undocumented ancillary integrations.",
    "poc": "90-day Above-the-Core Integration Discovery & Regression Pod ($230K).",
    "siFail": "Fiserv & Big SIs push costly multi-year migration services with zero independent oversight.",
    "wedge": "Vendor-neutral Context.OS Knowledge Fabric mapping undocumented APIs before cutover."
  },
  {
    "id": "t3-8",
    "name": "First Financial Bancorp",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$18B Assets",
    "core": "FIS / Multi-Core",
    "priority": "Medium",
    "acv": 0.75,
    "timeline": "Q3 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "Commercial lending & payments modernization with lean internal QA/data teams.",
    "poc": "90-day Automated Lending QA & Audit Evidence Pod ($220K).",
    "siFail": "At $18B, treated as a low-priority training ground for junior SI staff.",
    "wedge": "Senior BankingTech pod leads guaranteeing measurable QA cost reduction (35%)."
  },
  {
    "id": "t3-9",
    "name": "TowneBank",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$17B Assets",
    "core": "Jack Henry",
    "priority": "Medium",
    "acv": 0.75,
    "timeline": "Q3 2027",
    "platforms": [
      "INSIGHT HUB.AI",
      "EDGE OPS.AI",
      "PULSE AI"
    ],
    "trigger": "Relationship-driven regional growth requiring modern digital banking reliability.",
    "poc": "90-day Digital Experience QE & Predictive SRE Pod ($215K).",
    "siFail": "Big SIs impose bureaucratic governance that alienates relationship-first bank CEOs.",
    "wedge": "High-touch executive alignment matching TowneBank’s white-glove client culture."
  },
  {
    "id": "t3-10",
    "name": "Banner Bank",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$16B Assets",
    "core": "Fiserv",
    "priority": "Medium",
    "acv": 0.7,
    "timeline": "Q3 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI"
    ],
    "trigger": "Core modernization & CAMELS IT/cybersecurity audit readiness.",
    "poc": "90-day Continuous Quality & Audit-Pack Automation Pod ($210K).",
    "siFail": "Cognizant/Infosys refuse fixed-outcome risk sharing below $5M TCV.",
    "wedge": "Fixed-outcome 90-day pod priced 50% below Big SI T&M benchmarks."
  },
  {
    "id": "t3-11",
    "name": "Columbia Banking System / Pacific Premier",
    "region": "US",
    "segment": "US Tier 3 ($10B–$50B)",
    "scale": "~$50B Edge",
    "core": "Multi-Core Commercial",
    "priority": "High",
    "acv": 1.5,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "Large-scale commercial M&A estate consolidation & SR 26-2 examiner readiness.",
    "poc": "90-day Commercial M&A Recon & Governed Agentic SDLC Pod ($340K).",
    "siFail": "Big SIs push multi-year $10M+ staff-aug pyramids with slow change-request cycles.",
    "wedge": "Executive-led platform modernization proving Cost per Governed Outcome in 90 days."
  },
  {
    "id": "t4-1",
    "name": "Live Oak Bank",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$12B / Tier 4 Agile",
    "core": "Finxact Cloud-Native",
    "priority": "High",
    "acv": 0.75,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PULSE AI",
      "EDGE OPS.AI"
    ],
    "trigger": "Cloud-native SBA/commercial innovator needing governed agentic SDLC & continuous QE.",
    "poc": "90-day Agentic SDLC Maker-Checker & Automated API QE Pod ($210K).",
    "siFail": "Tech-forward digital banks reject slow, highhanded Big SI account managers.",
    "wedge": "Peer-to-peer engineering partnership accelerating Finxact release velocity safely."
  },
  {
    "id": "t4-2",
    "name": "Cross River Bank",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$8B Assets",
    "core": "API / Payments Core",
    "priority": "High",
    "acv": 0.85,
    "timeline": "Q1 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI",
      "EDGE OPS.AI"
    ],
    "trigger": "High-velocity API/payments & BaaS partner compliance requiring real-time reconciliation.",
    "poc": "90-day Real-Time Partner Ledger Recon & AML Evidence Pod ($230K).",
    "siFail": "Big SIs sell manual compliance armies instead of automated reconciliation IP.",
    "wedge": "PRISM AI immutable audit trails + automated KRI monitoring built for high-velocity APIs."
  },
  {
    "id": "t4-3",
    "name": "Coastal Community Bank (CCBX)",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$4B + Swept",
    "core": "BaaS / Multi-Partner",
    "priority": "High",
    "acv": 0.8,
    "timeline": "Q1 2027",
    "platforms": [
      "PRISM AI",
      "EDGE OPS.AI",
      "Context.OS AI"
    ],
    "trigger": "BaaS regulatory governance, partner credit oversight & lean internal tech team.",
    "poc": "90-day BaaS Control Tower & Daily FBO Recon Pod ($225K).",
    "siFail": "Big SIs pitch headcount bloat when Coastal needs high-leverage automation.",
    "wedge": "Turnkey PRISM AI + EDGE OPS.AI automation managed alongside Coastal’s lean IT team."
  },
  {
    "id": "t4-4",
    "name": "QCR Holdings",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$9B (Multi-Charter)",
    "core": "Jack Henry",
    "priority": "High",
    "acv": 0.75,
    "timeline": "Q2 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "Multi-charter community banking standardization & fintech API integration on Jack Henry.",
    "poc": "90-day Multi-Charter Jack Henry Regression & Recon Pod ($210K).",
    "siFail": "Cognizant/Infosys never send senior architects to $9B Midwest bank holding companies.",
    "wedge": "Direct C-suite partnership with reusable Jack Henry testing & reconciliation connectors."
  },
  {
    "id": "t4-5",
    "name": "Univest Financial",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$8B Assets",
    "core": "FIS / Wealth",
    "priority": "Medium",
    "acv": 0.6,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "INSIGHT HUB.AI",
      "PRISM AI"
    ],
    "trigger": "Community banking + wealth/insurance cross-line data unification.",
    "poc": "90-day Unified Customer Intelligence & Data Lineage Pod ($185K).",
    "siFail": "Zero Big SI C-level focus below $10B assets.",
    "wedge": "Right-sized fixed-fee pod delivering measurable cross-sell analytics in 90 days."
  },
  {
    "id": "t4-6",
    "name": "First Bank (NJ)",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$3.8B Assets",
    "core": "Fiserv",
    "priority": "Medium",
    "acv": 0.55,
    "timeline": "Q2 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI"
    ],
    "trigger": "Community bank M&A expansion & Fiserv conversion quality assurance.",
    "poc": "90-day Community M&A Conversion & Ledger Recon Pod ($165K).",
    "siFail": "Completely ignored by Tier-1 SIs; forced to rely on core vendor queues.",
    "wedge": "Dedicated fixed-outcome conversion assurance pod protecting Day-1 customer experience."
  },
  {
    "id": "t4-7",
    "name": "NBKC Bank",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$1.3B Assets",
    "core": "Digital / BaaS",
    "priority": "Medium",
    "acv": 0.5,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "Digital/BaaS fintech partner oversight & automated FDIC audit readiness.",
    "poc": "90-day Fintech Partner Risk-Gate & Recon Pod ($155K).",
    "siFail": "Far below Big SI deal minimums.",
    "wedge": "Productized PRISM AI compliance pack tailored to lean $1B–$3B digital banks."
  },
  {
    "id": "t4-8",
    "name": "Patelco Credit Union",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$9B CU",
    "core": "Jack Henry Symitar",
    "priority": "High",
    "acv": 0.8,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "EDGE OPS.AI",
      "PULSE AI",
      "Context.OS AI"
    ],
    "trigger": "Operational resilience, cyber recovery hardening & Symitar automated regression.",
    "poc": "90-day Predictive SRE & Cyber-Resilient Release Pod ($220K).",
    "siFail": "Big SIs lack credit union member-first empathy and Symitar specialization.",
    "wedge": "EDGE OPS.AI predictive reliability + automated resilience testing."
  },
  {
    "id": "t4-9",
    "name": "Tech CU",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "~$4.8B CU",
    "core": "Digital / Core",
    "priority": "Medium",
    "acv": 0.55,
    "timeline": "Q3 2027",
    "platforms": [
      "INSIGHT HUB.AI",
      "PULSE AI"
    ],
    "trigger": "Silicon Valley member digital modernization & automated omnichannel QA.",
    "poc": "90-day Digital Banking Continuous QE Pod ($170K).",
    "siFail": "Treated as small account by Tier-1 SIs.",
    "wedge": "Agile BankingTech pod accelerating digital releases by 40%."
  },
  {
    "id": "t4-10",
    "name": "US Community Bank Fiserv CoreAdvance & Jack Henry Cohort",
    "region": "US",
    "segment": "US Tier 4 ($1B–$10B)",
    "scale": "$1B–$10B Cohort",
    "core": "Fiserv / Jack Henry",
    "priority": "High",
    "acv": 2.4,
    "timeline": "2026–2028",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "50–150 undocumented point-to-point integrations facing forced CoreAdvance / Cloud-Native migrations.",
    "poc": "Repeatable 90-day Above-the-Core Migration Kit ($165K–$210K/bank).",
    "siFail": "Core vendors charge steep captive fees while Big SIs ignore sub-$10B banks.",
    "wedge": "Channel-distributed migration assurance kit via CUSOs & regional boutiques."
  },
  {
    "id": "usm-1",
    "name": "Huntington Bancshares",
    "region": "US",
    "segment": "US Super-Regional M&A",
    "scale": "$200B+ Super-Regional",
    "core": "Multi-Core M&A",
    "priority": "High",
    "acv": 2.2,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "Veritex & Cadence M&A integration + SR 26-2 examiner exposure across combined estates.",
    "poc": "90-day SR 26-2 Agentic Governance & Conversion Recon Pilot ($380K)."
  },
  {
    "id": "usm-2",
    "name": "Fifth Third Bancorp",
    "region": "US",
    "segment": "US Super-Regional M&A",
    "scale": "$210B+ Super-Regional",
    "core": "Multi-Core M&A",
    "priority": "High",
    "acv": 2.2,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "Comerica acquisition integration multiplying ledger recon & regression matrices.",
    "poc": "90-day Merger Conversion Testing & MRA Evidence Pilot ($380K)."
  },
  {
    "id": "usm-3",
    "name": "PNC Financial Services",
    "region": "US",
    "segment": "US Super-Regional M&A",
    "scale": "$560B+ Super-Regional",
    "core": "Multi-Core M&A",
    "priority": "High",
    "acv": 2,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI",
      "Context.OS AI"
    ],
    "trigger": "FirstBank acquisition integration & SR 26-2 runtime governance.",
    "poc": "90-day Conversion Data Confidence & Automated Regression Pilot ($360K)."
  },
  {
    "id": "usm-4",
    "name": "Citizens Financial Group",
    "region": "US",
    "segment": "US Super-Regional M&A",
    "scale": "$220B+ Super-Regional",
    "core": "Core Modernization",
    "priority": "High",
    "acv": 1.6,
    "timeline": "Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PRISM AI"
    ],
    "trigger": "$30B+ SR 26-2 generative & agentic AI runtime governance gap.",
    "poc": "90-day SR 26-2 Agentic SDLC Governance Pilot ($320K)."
  },
  {
    "id": "usm-5",
    "name": "BNY",
    "region": "US",
    "segment": "US Super-Regional M&A",
    "scale": "Global Custody",
    "core": "Post-Trade / Custody",
    "priority": "Medium",
    "acv": 1.5,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI",
      "EDGE OPS.AI"
    ],
    "trigger": "Post-T+1 optimization, institutional reconciliation & runtime agentic ops governance.",
    "poc": "90-day Institutional Recon & Agentic Ops Assurance Pilot ($350K)."
  },
  {
    "id": "usm-6",
    "name": "US Tier-1 AI Leaders Cohort (Capital One / JPM / Citi)",
    "region": "US",
    "segment": "US Super-Regional M&A",
    "scale": "Tier-1 Megabanks",
    "core": "Internal AI Platforms",
    "priority": "Opportunistic",
    "acv": 1.2,
    "timeline": "Opportunistic",
    "platforms": [
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "Heavy internal builders; opportunistic MRA/audit evidence & vendor-core QA overlay only.",
    "poc": "Targeted PRISM AI MRA Evidence or PULSE AI QE Overlay."
  },
  {
    "id": "in-1",
    "name": "YES BANK",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Mid-Tier Private",
    "core": "Composable Core",
    "priority": "High",
    "acv": 0.9,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PULSE AI",
      "PRISM AI"
    ],
    "trigger": "2026 composable core modernization + RBI RAAI & May 2027 DPDP consent lineage.",
    "poc": "90-day Composable Core Continuous QE & DPDP Lineage Pod."
  },
  {
    "id": "in-2",
    "name": "RBL Bank",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Mid-Tier Private",
    "core": "Finacle / Fintech",
    "priority": "High",
    "acv": 0.85,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "EDGE OPS.AI"
    ],
    "trigger": "Bank-fintech digital scaling, RBI RAAI governance & operational resilience.",
    "poc": "90-day Fintech Partner QE & Reconciliation Pod."
  },
  {
    "id": "in-3",
    "name": "Central Bank of India",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "PSU Challenger",
    "core": "Core Modernization",
    "priority": "High",
    "acv": 0.8,
    "timeline": "Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PULSE AI",
      "PRISM AI"
    ],
    "trigger": "PSU digital-first AI transformation & RBI audit-ready governance.",
    "poc": "90-day Governed AI-Native SDLC & QA Modernization Pod."
  },
  {
    "id": "in-4",
    "name": "Ujjivan Small Finance Bank",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Small Finance Bank",
    "core": "Digital Core",
    "priority": "High",
    "acv": 0.65,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "INSIGHT HUB.AI",
      "PULSE AI"
    ],
    "trigger": "Scaling AI pilots to enterprise production under DPDP May 2027.",
    "poc": "90-day Consent-Tracked Customer Lakehouse & QA Pod."
  },
  {
    "id": "in-5",
    "name": "CreditAccess Grameen",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "NBFC-MFI Leader",
    "core": "Microfinance Core",
    "priority": "Medium",
    "acv": 0.6,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PRISM AI",
      "INSIGHT HUB.AI"
    ],
    "trigger": "Credit-model data lineage & operating-leverage automation.",
    "poc": "90-day Credit Data Confidence & Lineage Pod."
  },
  {
    "id": "in-6",
    "name": "Bajaj Finance",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "NBFC-UL",
    "core": "Digital Lending",
    "priority": "High",
    "acv": 1.1,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI",
      "Context.OS AI"
    ],
    "trigger": "RBI NBFC-UL Scale-Based Regulation & DPDP May 2027 consent tracking.",
    "poc": "90-day High-Velocity Lending QE & DPDP Audit Pack."
  },
  {
    "id": "in-7",
    "name": "Shriram Finance",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "NBFC-UL",
    "core": "Multi-Product Core",
    "priority": "High",
    "acv": 0.95,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "PRISM AI",
      "INSIGHT HUB.AI",
      "PULSE AI"
    ],
    "trigger": "Post-merger NBFC-UL scale, NIM pressure & credit-data lineage.",
    "poc": "90-day Credit Lineage & Automated Regression Pod."
  },
  {
    "id": "in-8",
    "name": "Tata Capital",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "NBFC-UL",
    "core": "Lending & Wealth",
    "priority": "High",
    "acv": 0.9,
    "timeline": "Q2 2027",
    "platforms": [
      "Context.OS AI",
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "NBFC-UL governance, RBI RAAI agentic controls & rapid digital releases.",
    "poc": "90-day Governed Agentic SDLC & Data Confidence Pod."
  },
  {
    "id": "in-9",
    "name": "L&T Finance",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "NBFC-UL",
    "core": "AI-First Retail",
    "priority": "High",
    "acv": 0.85,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI",
      "Context.OS AI"
    ],
    "trigger": "Measurable AI credit-cost gains requiring RBI RAAI kill-switches & audit logs.",
    "poc": "90-day Model Risk Audit & Continuous QE Pod."
  },
  {
    "id": "in-10",
    "name": "Cholamandalam Investment & Finance",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "NBFC-UL",
    "core": "Vehicle & Home Core",
    "priority": "Medium",
    "acv": 0.75,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI"
    ],
    "trigger": "NBFC-UL compliance & multi-product release automation.",
    "poc": "90-day Automated Release QE & Recon Pod."
  },
  {
    "id": "in-11",
    "name": "HDB Financial Services",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "NBFC-UL",
    "core": "Retail Lending",
    "priority": "Medium",
    "acv": 0.75,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PRISM AI",
      "INSIGHT HUB.AI"
    ],
    "trigger": "NBFC-UL reporting rigor & DPDP consent-ready customer data.",
    "poc": "90-day DPDP Data Lineage & Audit Evidence Pod."
  },
  {
    "id": "in-12",
    "name": "NSDL",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Depository / CapMkts",
    "core": "Post-Trade Depository",
    "priority": "High",
    "acv": 1.1,
    "timeline": "Q1 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI",
      "PULSE AI"
    ],
    "trigger": "SEBI CSCRF critical AI asset registers, tamper-evident pledge logs & BO validation.",
    "poc": "90-day SEBI CSCRF Tamper-Evident Audit & QE Pod."
  },
  {
    "id": "in-13",
    "name": "CDSL",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Depository / CapMkts",
    "core": "Post-Trade Depository",
    "priority": "High",
    "acv": 1.1,
    "timeline": "Q1 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI",
      "PULSE AI"
    ],
    "trigger": "SEBI CSCRF depository AI controls across 900+ DP ecosystem.",
    "poc": "90-day Depository AI Audit Trail & Regression Pod."
  },
  {
    "id": "in-14",
    "name": "Motilal Oswal Financial Services",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Capital Markets / Wealth",
    "core": "Broking & Wealth",
    "priority": "High",
    "acv": 0.8,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI",
      "PULSE AI"
    ],
    "trigger": "Active Chief AI Officer / DPO agenda + SEBI CSCRF & DPDP compliance.",
    "poc": "90-day Post-Trade Recon & Governed AI SDLC Pod."
  },
  {
    "id": "in-15",
    "name": "Nuvama Wealth",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Wealth & CapMkts",
    "core": "Wealth Platform",
    "priority": "High",
    "acv": 0.75,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "INSIGHT HUB.AI",
      "Context.OS AI"
    ],
    "trigger": "Wealth AI personalization under DPDP + SEBI CSCRF audit trails.",
    "poc": "90-day Wealth Data Confidence & Governance Pod."
  },
  {
    "id": "in-16",
    "name": "Tier-1 Indian Banks Overlay (SBI / HDFC / ICICI / Axis / Kotak)",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Tier-1 Banks",
    "core": "Internal AI Suites",
    "priority": "Medium",
    "acv": 1.5,
    "timeline": "Q2–Q4 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "Already run internal copilots (askSBI, Neev, ADI); pitch PRISM/PULSE governance & QA overlays.",
    "poc": "Targeted DPDP Audit Evidence & QE Overlay."
  },
  {
    "id": "in-17",
    "name": "Global Bank GCCs India (HSBC / Barclays / Citi / BNY)",
    "region": "India",
    "segment": "India Banking & NBFC-UL",
    "scale": "Global Tech Hubs",
    "core": "Global Platforms",
    "priority": "Medium",
    "acv": 1.4,
    "timeline": "Q2–Q4 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI"
    ],
    "trigger": "Co-sourced QE transformation pods & regulatory reconciliation accelerators.",
    "poc": "Co-Sourced PULSE AI QE Transformation Pod."
  },
  {
    "id": "eu-1",
    "name": "Euroclear Bank (ESES)",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Tier-1 ICSD",
    "core": "Post-Trade / T2S",
    "priority": "High",
    "acv": 2,
    "timeline": "Q1 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "UK/EU/CH Oct 11, 2027 T+1 transition; SFT gating Phase 1 (Jun 12, 2027) & Phase 2 (Aug 23, 2027).",
    "poc": "90-day T+1 PSET/PSAF Data Quality & Multi-Party Regression Pod."
  },
  {
    "id": "eu-2",
    "name": "Clearstream (CEU / CBL)",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Tier-1 ICSD",
    "core": "Post-Trade / T2S",
    "priority": "High",
    "acv": 1.9,
    "timeline": "Q1 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "Phased T+1 SFT gating, bridge testing & SWIFT R2027.NOV migration validation.",
    "poc": "90-day T+1 Bridge Testing & SWIFT ISO Validation Pod."
  },
  {
    "id": "eu-3",
    "name": "UBS",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Global Mega-Integration",
    "core": "Multi-Core Integration",
    "priority": "High",
    "acv": 2.4,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "Context.OS AI",
      "EDGE OPS.AI"
    ],
    "trigger": "~$15B Credit Suisse integration spend + Oct 2027 T+1 & DORA resilience.",
    "poc": "90-day Integration Regression & Ledger Reconciliation Pod."
  },
  {
    "id": "eu-4",
    "name": "Nationwide Building Society",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "UK Mutual Leader",
    "core": "Post-Merger Core",
    "priority": "High",
    "acv": 1.3,
    "timeline": "Q1–Q2 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI",
      "EDGE OPS.AI"
    ],
    "trigger": "Multi-round Virgin Money back-office integration & UK operational resilience.",
    "poc": "90-day Post-Merger Back-Office QA & Recon Pod."
  },
  {
    "id": "eu-5",
    "name": "Nordea",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Nordic Leader",
    "core": "Core Modernization",
    "priority": "High",
    "acv": 1.2,
    "timeline": "Q2 2027",
    "platforms": [
      "PULSE AI",
      "Context.OS AI",
      "EDGE OPS.AI"
    ],
    "trigger": "€190M restructuring driving operating-efficiency automation & DORA TLPT.",
    "poc": "90-day DORA Resilience & Automated QE Pod."
  },
  {
    "id": "eu-6",
    "name": "Barclays",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "UK Tier-1",
    "core": "CapMkts & Retail",
    "priority": "Medium",
    "acv": 1.5,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI",
      "PULSE AI"
    ],
    "trigger": "UK T+1 readiness, EU AI Act Annex III credit-model conformity (Dec 2, 2027).",
    "poc": "LOB-Led T+1 & Credit-Model Lineage Pod."
  },
  {
    "id": "eu-7",
    "name": "ING",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Benelux Leader",
    "core": "Composable Core",
    "priority": "Medium",
    "acv": 1.2,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI",
      "PULSE AI"
    ],
    "trigger": "DORA Art. 24–30 vendor/TLPT evidence & EU AI Act Annex III readiness.",
    "poc": "90-day EU AI Act & DORA Evidence Pod."
  },
  {
    "id": "eu-8",
    "name": "ABN AMRO",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Benelux Bank",
    "core": "Core & Clearing",
    "priority": "Medium",
    "acv": 1,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI"
    ],
    "trigger": "Clearing/post-trade T+1 readiness & DORA ICT risk compliance.",
    "poc": "90-day Clearing T+1 Regression & Recon Pod."
  },
  {
    "id": "eu-9",
    "name": "Danske Bank",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Nordic Bank",
    "core": "Core & AML",
    "priority": "Medium",
    "acv": 1,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "KYC/AML data confidence, CCD II human-review controls & DORA.",
    "poc": "90-day AML Data Confidence & Audit Pack Pod."
  },
  {
    "id": "eu-10",
    "name": "BNP Paribas / Deutsche Bank / Santander / UniCredit Cohort",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Eurozone Majors",
    "core": "LOB Transformation",
    "priority": "Medium",
    "acv": 1.8,
    "timeline": "Q2–Q4 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI",
      "PULSE AI"
    ],
    "trigger": "LOB-led entry via EU AI Act Annex III credit risk & Oct 2027 T+1 units.",
    "poc": "LOB-Led T+1 or Annex III Conformity Pod."
  },
  {
    "id": "eu-11",
    "name": "European Temenos & Composable Core EMIs (e.g. FINCI-type)",
    "region": "Europe/UK",
    "segment": "Europe & UK Post-Trade/Core",
    "scale": "Fast-Scaling EMIs",
    "core": "Temenos Transact/TPH",
    "priority": "High",
    "acv": 1.3,
    "timeline": "Q1–Q3 2027",
    "platforms": [
      "PULSE AI",
      "EDGE OPS.AI",
      "PRISM AI"
    ],
    "trigger": "Temenos 300+ annual go-lives & payment-hub upgrades requiring rapid QA/SRE.",
    "poc": "Channel-Led Temenos Upgrade Assurance Pod."
  },
  {
    "id": "jp-1",
    "name": "NS Solutions (NSSOL — Strategic Co-Sell Anchor)",
    "region": "Japan/APAC",
    "segment": "Japan/APAC NSSOL",
    "scale": "Strategic Partner",
    "core": "Fenergo / Risk / IFRS9",
    "priority": "High",
    "acv": 2,
    "timeline": "Q1 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI",
      "Context.OS AI"
    ],
    "trigger": "Strategic co-sell anchor pairing NSSOL’s Fenergo KYC/AML (Jun 2024), IFRS9 & DataRobot ML with Maveric AI.",
    "poc": "Joint NSSOL + Maveric Fenergo KYC Data Confidence & QE Blueprint."
  },
  {
    "id": "jp-2",
    "name": "Japanese Megabanks & Trust Banks (via NSSOL)",
    "region": "Japan/APAC",
    "segment": "Japan/APAC NSSOL",
    "scale": "Japan Tier-1",
    "core": "Fenergo KYC / Risk",
    "priority": "High",
    "acv": 1.8,
    "timeline": "Q2 2027",
    "platforms": [
      "PRISM AI",
      "Context.OS AI"
    ],
    "trigger": "Perpetual KYC/AML/CFT auditability & global regulatory reporting via NSSOL.",
    "poc": "90-day Fenergo KYC Data Confidence & Audit Pack."
  },
  {
    "id": "jp-3",
    "name": "Japanese Regional Banks / Chigin (via NSSOL)",
    "region": "Japan/APAC",
    "segment": "Japan/APAC NSSOL",
    "scale": "Regional Banks",
    "core": "IFRS9 / Core Mod",
    "priority": "Medium",
    "acv": 1.1,
    "timeline": "Q2–Q3 2027",
    "platforms": [
      "PULSE AI",
      "PRISM AI"
    ],
    "trigger": "IFRS9/IFRS16 risk modernization & automated regulatory regression.",
    "poc": "90-day IFRS9 Regression & Lineage Pod."
  },
  {
    "id": "jp-4",
    "name": "APAC Capital Markets & Securities Houses",
    "region": "Japan/APAC",
    "segment": "Japan/APAC NSSOL",
    "scale": "APAC CapMkts",
    "core": "Post-Trade / GLOSS",
    "priority": "Medium",
    "acv": 1,
    "timeline": "Q2–Q4 2027",
    "platforms": [
      "PRISM AI",
      "PULSE AI",
      "Context.OS AI"
    ],
    "trigger": "Cross-border settlement automation & agentic SDLC governance.",
    "poc": "90-day Post-Trade Settlement Assurance Pod."
  }
],

  regulatory: [
  {
    "region": "US",
    "date": "Apr 17, 2026",
    "title": "Fed SR 26-2 & OCC Bulletin 2026-13",
    "desc": "$30B materiality threshold; explicitly leaves GenAI/agentic AI outside safe harbor, requiring runtime permissions & human sign-off.",
    "plats": [
      "Context.OS AI",
      "PRISM AI"
    ]
  },
  {
    "region": "US",
    "date": "Jul 2026",
    "title": "CBLR 8% Rule & CAMELS IT Updates",
    "desc": "Community Bank Leverage Ratio flexibility + heightened examiner focus on IT/cybersecurity & third-party core oversight.",
    "plats": [
      "EDGE OPS.AI",
      "PRISM AI"
    ]
  },
  {
    "region": "US",
    "date": "2026–2028",
    "title": "Fiserv CoreAdvance & Jack Henry Cloud-Native Core",
    "desc": "Forced core consolidation waves impacting 50–150 undocumented integrations at $1B–$50B US banks.",
    "plats": [
      "PULSE AI",
      "Context.OS AI"
    ]
  },
  {
    "region": "India",
    "date": "Aug 6, 2026",
    "title": "RBI NBFC-UL FY26–27 List",
    "desc": "₹1 lakh crore threshold widens Scale-Based Regulation across ~70% of NBFC sector assets.",
    "plats": [
      "PRISM AI",
      "PULSE AI"
    ]
  },
  {
    "region": "India",
    "date": "Dec 10, 2026",
    "title": "RBI RAAI Guidance & Level I–IV Escalation",
    "desc": "Formally defines Agentic AI, permissions, human approval for consequential actions, kill-switches & board AI strategy.",
    "plats": [
      "Context.OS AI",
      "EDGE OPS.AI"
    ]
  },
  {
    "region": "India",
    "date": "May 13, 2027",
    "title": "DPDP Act Core Duties & SEBI CSCRF",
    "desc": "Mandatory lawful consent lineage for AI training/personalization + SEBI tamper-evident depository AI audit trails.",
    "plats": [
      "PRISM AI",
      "INSIGHT HUB.AI"
    ]
  },
  {
    "region": "Europe/UK",
    "date": "In Force / Nov 2026",
    "title": "DORA & CCD II",
    "desc": "4h/72h incident clocks, TLPT resilience testing (Art. 24–27), vendor Register of Information & automated credit human-review rights.",
    "plats": [
      "EDGE OPS.AI",
      "Context.OS AI"
    ]
  },
  {
    "region": "Europe/UK",
    "date": "Jun 12 / Aug 23 / Oct 11, 2027",
    "title": "UK, EU & CH T+1 + SWIFT R2027.NOV",
    "desc": "SFT gating Phase 1 & 2 leading to Oct 11, 2027 T+1 go-live (~12–14h settlement window) & mandatory PSET/PSAF accuracy.",
    "plats": [
      "PULSE AI",
      "PRISM AI"
    ]
  },
  {
    "region": "Europe/UK",
    "date": "Dec 2, 2027",
    "title": "EU AI Act Annex III High-Risk AI",
    "desc": "Conformity assessments for credit scoring & insurance pricing (12 months of prep required now after Aug 2026 Art. 50).",
    "plats": [
      "Context.OS AI",
      "PRISM AI"
    ]
  },
  {
    "region": "Japan/APAC",
    "date": "2026–2027",
    "title": "Japan FSA KYC/AML & IFRS9 Modernization",
    "desc": "Perpetual KYC/AML/CFT enforcement & IFRS9 risk/P&L modernization addressable via NSSOL + Fenergo co-sell.",
    "plats": [
      "PRISM AI",
      "PULSE AI"
    ]
  }
],

  catalystCountdowns: [
  {
    "label": "India DPDP Act Core Duties (May 13, 2027)",
    "date": "2027-05-13"
  },
  {
    "label": "EU T+1 SFT Gating Phase 1 (Jun 12, 2027)",
    "date": "2027-06-12"
  },
  {
    "label": "UK / EU / CH T+1 Go-Live (Oct 11, 2027)",
    "date": "2027-10-11"
  },
  {
    "label": "EU AI Act Annex III High-Risk (Dec 2, 2027)",
    "date": "2027-12-02"
  }
],

  battlecard: [
  [
    "C-Suite Engagement",
    "Highhandedness; neglect <$5M accounts at C-level; partner vanishes post-RFP.",
    "Captive account management; take-it-or-leave-it roadmaps.",
    "Direct CEO / CTO / VP C-suite intimacy & peer sponsorship."
  ],
  [
    "Team Quality",
    "Bait-and-switch B/C teams; generic horizontal staff augmentation.",
    "Overstretched product ticket queues & slow professional services.",
    "25-year 100% Banking-Only specialists (2,750+ strong)."
  ],
  [
    "Commercial Model",
    "Bloated open-ended T&M billing & frequent change orders.",
    "Forced migration timelines (CoreAdvance) & captive fee escalation.",
    "Fixed-Outcome 90-Day Pods & transparent Cost per Governed Outcome."
  ],
  [
    "Architecture Approach",
    "Incentivized to drag out multi-year core rip-and-replace.",
    "Maximizes proprietary core lock-in & siloed data.",
    "Vendor-neutral \"Above-the-Core\" AI platforms (Context.OS, PULSE, PRISM)."
  ],
  [
    "AI Governance & IP",
    "Zero banking-only IP; generic LLM demos lacking audit trails.",
    "Black-box add-ons with limited third-party audit visibility.",
    "Maker-checker gates, Model Routing & examiner-ready evidence packs."
  ]
],

  executiveObjections: [
  {
    "role": "CEO",
    "q": "\"Why choose Maveric over Cognizant or Infosys?\"",
    "a": "At $1B–$50B, you are a rounding error to a $20B SI—their A-team sits at JPMorgan. With Maveric, you get direct C-suite intimacy, our 100% Banking-Only A-team, and a 90-day fixed-outcome pod at ~50% lower cost."
  },
  {
    "role": "CIO / CTO",
    "q": "\"We have 80+ undocumented Fiserv/Jack Henry integrations.\"",
    "a": "We never pitch a disruptive rip-and-replace. Context.OS AI maps your undocumented integrations into a live Knowledge Fabric digital twin in weeks, while PULSE AI automates regression before CoreAdvance or Jack Henry cutover."
  },
  {
    "role": "CFO",
    "q": "\"How do we control unpredictable AI & consulting spend?\"",
    "a": "Two guarantees: First, every engagement starts with a 90-day Fixed-Outcome Pod. Second, Context.OS AI uses Model-Agnostic Token Routing so you pay a predictable Cost per Governed Outcome."
  },
  {
    "role": "CRO / Compliance",
    "q": "\"60% of our peers worry about SR 26-2 & CAMELS AI risk.\"",
    "a": "SR 26-2 left GenAI/agentic AI outside the safe harbor. Context.OS AI enforces hard maker-checker gates and kill-switches, while PRISM AI generates immutable examiner-ready audit packs automatically."
  },
  {
    "role": "Head of Operations",
    "q": "\"My small team cannot operate a complex AI platform.\"",
    "a": "We don’t hand you a raw toolkit. Our BankingTech pod operates PULSE AI and PRISM AI alongside your team—cutting manual reconciliation 40–70% without forcing you to hire 10 ML engineers."
  },
  {
    "role": "Board Audit Committee",
    "q": "\"Can we prove human sign-off & data lineage to examiners?\"",
    "a": "Every agentic action, policy version, model route, and human maker-checker approval is cryptographically logged inside Context.OS AI and PRISM AI—ready for FDIC, OCC, RBI, or ESMA inspection on Day 1."
  }
],

  handoverChecklist: [
  "C-Suite Executive Sponsor & Success KPIs Signed Off",
  "Functional Scope, Use Cases & 90-Day Acceptance Criteria Locked",
  "Platform vs. Reusable Extension vs. Bespoke Architecture Approved",
  "Core Integration Dependencies (Fiserv / Jack Henry / T2S / NSDL) Mapped",
  "Regulatory & Examiner Evidence Pack Schema Validated (SR 26-2 / DPDP / DORA / T+1)",
  "Model-Routing Token Budget & Cost per Governed Outcome Baselined",
  "Offshore BankingTech Pod & Onshore Solution Lead Staffing Confirmed",
  "Formal Delivery Handover Walkthrough Completed with Engineering Lead"
]
};
