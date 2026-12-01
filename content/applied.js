// Applied track: 13-week plan and weekly task checklists.
// ---------- Applied track (from the 90-day plan) ----------
const APPLIED = {
  start: "2026-11-16",
  weeks: [
    { n: 1, dates: "Nov 16–22", action: "Director follow-up; NIST AI RMF overview", exit: "Director concern documented; next contact identified", learn: ["governance"], phase: "Discover" },
    { n: 2, dates: "Nov 23–29", action: "Intake owner walkthrough; NIST MAP", exit: "Draft current-state swimlane; AI identification questions", learn: ["tprm", "governance"], phase: "Discover" },
    { n: 3, dates: "Nov 30–Dec 6", action: "Cyber AI PO discussion; NIST MEASURE/MANAGE", exit: "Testing handoff and ownership map", learn: ["evals", "security"], phase: "Discover" },
    { n: 4, dates: "Dec 7–13", action: "LogicGate scope discussion; NIST GOVERN; synthesis", exit: "30-day discovery brief draft and review request", learn: ["grc", "governance"], phase: "Discover" },
    { n: 5, dates: "Dec 14–20", action: "Close discovery gaps; ISO 42001 overview", exit: "Validated findings and priority gaps", learn: ["governance"], phase: "Define" },
    { n: 6, dates: "Dec 21–27", action: "Define AI exposure taxonomy and assessment fields", exit: "Scoping requirement draft", learn: ["tprm", "data"], phase: "Define" },
    { n: 7, dates: "Dec 28–Jan 3", action: "Map risk workflow, roles and evidence", exit: "Product capability map", learn: ["grc", "audit"], phase: "Define" },
    { n: 8, dates: "Jan 4–10", action: "Write epics, stories and acceptance criteria", exit: "Initial prioritized backlog", learn: ["delivery", "grc"], phase: "Define" },
    { n: 9, dates: "Jan 11–17", action: "Design AI intake and assessment workflow", exit: "Conceptual workflow and decision points", learn: ["grc", "risk"], phase: "Design" },
    { n: 10, dates: "Jan 18–24", action: "Design reporting, reassessment and change triggers", exit: "Metrics and control/evidence model", learn: ["audit", "grc"], phase: "Design" },
    { n: 11, dates: "Jan 25–31", action: "Validate design with available stakeholders", exit: "Feedback log; revised operating model", learn: ["leadership"], phase: "Design" },
    { n: 12, dates: "Feb 1–7", action: "Package product charter, roadmap, ownership options", exit: "Leadership-ready discussion brief", learn: ["value", "leadership"], phase: "Design" },
    { n: 13, dates: "Feb 8–13", action: "Final readout; decision and next 90 days", exit: "Proceed / contribute / pause decision", learn: ["leadership"], phase: "Design" }
  ],
  gates: [
    { id: "g15", day: "Day 15", name: "Access", test: "Have director context and a process owner referral been obtained?", blocked: "Use approved documentation; request one targeted introduction." },
    { id: "g30", day: "Day 30", name: "Current state", test: "Are intake, Cyber testing and LogicGate scope understood enough to document?", blocked: "Mark unknowns; extend discovery. Don't fabricate findings." },
    { id: "g60", day: "Day 60", name: "Product relevance", test: "Is there a verified capability gap and an appropriate business owner?", blocked: "Focus on supporting requirements rather than proposing separate ownership." },
    { id: "g90", day: "Day 90", name: "Positioning", test: "Is there demand for ongoing product coordination/backlog ownership?", blocked: "Contribute to implementation or pause role pursuit." }
  ],
  checkin: [
    "What did I confirm this week, and with whom?",
    "What remains assumed or unknown?",
    "What is the next smallest outreach or artifact action?",
    "Has LogicGate scope, funding, sponsorship or timeline changed?",
    "Am I preserving Cybersecurity governance ownership and Fraud/Risk business risk accountability?",
    "Is my time investment still justified by evidence of opportunity?"
  ],
  stakeholders: [
    { id: "s1", when: "Week 1", who: "Fraud/Risk Director", ask: "15–20 min follow-up on the recent application assessment and AI testing requirement; ask permission to learn the broader intake challenge.", output: "Sponsor perspective; referral to process owner",
      opener: "The AI testing requirement from our recent application assessment helped me better understand the challenge you raised about scoping AI exposure. I'd value 15–20 minutes to understand how you see that challenge developing, especially as AI features and data grounding spread into conventional applications.",
      qs: ["What specifically makes scoping difficult today: disclosure, data access, risk scoring, ownership, or follow-up?", "Where does the current intake questionnaire miss embedded AI, external model connections, or grounded enterprise data?", "What outcome would make the LogicGate investment successful for your team?", "Who can walk me through the current process, and what information is appropriate for me to review?", "Would it be useful for me to synthesize what I learn into a short current-state map for your feedback?"] },
    { id: "s2", when: "Week 2", who: "Intake / risk assessment process owner", ask: "30–45 min walkthrough of one approved and one AI-affected case, using sanitized materials.", output: "Current-state swimlane and decision points",
      qs: ["Walk through submitter → intake → questionnaire → scoring → specialist routing → approval → evidence → reassessment.", "Show where AI is identified: native AI, embedded copilots, AI APIs, grounding/RAG, vendor feature changes.", "Who verifies declarations, and what happens when answers are incomplete?", "What factors change risk tier? Who approves exceptions or accepts residual risk?", "Where are assessments stored, how is version history preserved, and what triggers re-review?", "Which artifacts may be shared in sanitized form?"] },
    { id: "s3", when: "Weeks 2–3", who: "Cybersecurity AI Governance & Robotics PO", ask: "30-min cross-functional discussion on AI classification, technical test triggers and evidence handoff.", output: "Interface map and ownership boundaries",
      qs: ["What framework, inventory or taxonomy is already in use?", "What triggers technical AI testing, and who requests it?", "What inputs are required from Fraud/Risk and application owners?", "What testing output, findings and evidence must flow back into business risk decisions?", "How are grounded data sources, permissions and model/provider changes assessed?", "What must remain Cybersecurity-owned even if LogicGate tracks an enterprise risk record?"] },
    { id: "s4", when: "Week 3", who: "LogicGate program lead / requirements owner", ask: "30-min scope and timeline discussion; don't request configuration access yet.", output: "Confirmed scope, planned milestones, open dependencies",
      qs: ["Confirm sponsor, funding status, planned phases, timeline and decision gates.", "Which onboarding, vendor risk, assessment, controls and reporting workflows are in scope?", "Who owns business requirements, configuration, integration and the post-launch backlog?", "Is AI-specific intake/scoring explicitly in scope, deferred or undecided?", "Will LogicGate reference Cybersecurity evidence or require an integration?", "How can an interested delivery/product practitioner contribute without disrupting established ownership?"] },
    { id: "s5", when: "Week 4", who: "Fraud/Risk Director (check-in)", ask: "15-min read-back of findings, corrections and suggested next contacts.", output: "Validated discovery brief and permission for next phase", qs: ["Does this current-state summary match your understanding?", "Which findings matter most to you?", "Who else should validate this?", "Is a limited next-phase effort useful, and on what?"] }
  ],
  exposure: [
    { id: "x1", dim: "AI functionality", prompt: "Does the product include, invoke, or enable AI, including optional features?" },
    { id: "x2", dim: "Grounding / data access", prompt: "What enterprise repositories, records or knowledge sources can AI retrieve?" },
    { id: "x3", dim: "Identity / permissions", prompt: "Whose credentials and access boundaries govern retrieval or actions?" },
    { id: "x4", dim: "Data movement", prompt: "Where are prompts, retrieved data and outputs processed, stored or retained?" },
    { id: "x5", dim: "Autonomy / impact", prompt: "Does AI recommend, decide, execute or change business records?" },
    { id: "x6", dim: "Third parties", prompt: "Which model providers, connectors, subprocessors or external services are involved?" },
    { id: "x7", dim: "Change triggers", prompt: "How are new AI features, models, connectors and grounding scopes detected?" }
  ],
  findingsSeed: [
    { id: "F-01", text: "AI scoping criteria incomplete?", evidence: "To validate", impact: "Unknown", action: "Interview intake owner" },
    { id: "F-02", text: "Technical testing handoff inconsistent?", evidence: "To validate", impact: "Unknown", action: "Meet Cyber AI PO" },
    { id: "F-03", text: "AI change trigger not defined?", evidence: "To validate", impact: "Unknown", action: "Review reassessment process" }
  ],
  raci: [
    ["Vendor/software intake and business risk scoring", "Fraud/Risk"],
    ["Technical AI governance and test requirements", "Cybersecurity"],
    ["Business use / residual risk acceptance", "Authorized business/risk owner"],
    ["Legal/regulatory interpretation", "Legal / Compliance"],
    ["Independent assurance", "Internal Audit"],
    ["LogicGate backlog and workflow design", "To be confirmed"]
  ],
  guardrails: [
    "Avoid a second AI governance framework or duplicate Cybersecurity intake.",
    "Don't assume LogicGate AI governance functionality is licensed or in phase one.",
    "Treat AI scoping as an extension of existing application/vendor risk intake unless discovery disproves it.",
    "Don't treat a potential PO position as approved headcount.",
    "Use only authorized enterprise channels for confidential work products. Keep notes here sanitized.",
    "Don't approach the Director with a request for a new position; validate capability needs first."
  ]
};

// ---------- Week-by-week task checklists (applied track) ----------
// ref types: mod (open a module), script (show stakeholder script inline), tab (jump to an applied-track tab), tpl (show follow-up template), url (external), rp (practice studio)
const WEEK_TASKS = {
  1: [
    { t: "Prep (45 min): read the Learn tab of D11, focusing on the NIST AI RMF section. Know the four functions well enough to name them in conversation.", ref: { mod: "governance" } },
    { t: "Skim NIST's own AI RMF page so you've seen the source.", ref: { url: "https://www.nist.gov/itl/ai-risk-management-framework", label: "NIST AI RMF" } },
    { t: "Write 2–3 sanitized observations from the recent application assessment and AI testing requirement. These are your reason for reaching out." },
    { t: "Send the Director a 15–20 minute request using the opener script.", ref: { script: "s1" } },
    { t: "Hold the conversation. Work through the five questions in the script, then listen more than you talk.", ref: { script: "s1" } },
    { t: "Within 2 business days, send the follow-up recap.", ref: { tpl: "followup" } },
    { t: "Log sanitized notes and set the status on the Conversations tab.", ref: { tab: "people" } },
    { t: "Update F-01 in the Findings register with what you learned (keep it a hypothesis unless confirmed).", ref: { tab: "findings" } },
    { t: "Complete the weekly check-in below, then tick Action and Exit evidence." }
  ],
  2: [
    { t: "Prep (45 min): D12 Learn tab, especially the AI exposure taxonomy and scoping dimensions.", ref: { mod: "tprm" } },
    { t: "Prep (20 min): re-read the MAP function in D11. It is the framework match for AI scoping.", ref: { mod: "governance" } },
    { t: "Using the Director's referral, request a 30–45 minute walkthrough with the intake owner.", ref: { script: "s2" } },
    { t: "Ask to see one approved case and one AI-affected case, in sanitized form." },
    { t: "Draft the current-state swimlane: submitter → intake → questionnaire → scoring → routing → approval → evidence → reassessment. Note the owner, the record and the exception route at each step." },
    { t: "Fill in the AI exposure map: mark each dimension Covered, Partial, Not covered or Unknown.", ref: { tab: "exposure" } },
    { t: "Send the follow-up recap and log notes.", ref: { tpl: "followup" } },
    { t: "Practice: run the Fraud & Risk Director role-play once to rehearse explaining what you heard.", ref: { rp: "frd" } }
  ],
  3: [
    { t: "Prep (45 min): D08 (evaluation and testing) and D09 (AI security). Learn the OWASP lists by category.", ref: { mod: "evals" } },
    { t: "Prep (20 min): MEASURE and MANAGE in D11.", ref: { mod: "governance" } },
    { t: "Rehearse first: run the Cyber AI Governance PO role-play. Practice positioning yourself as a connector, not an alternative.", ref: { rp: "cypo" } },
    { t: "Request and hold the 30-minute discussion with the Cyber AI Governance PO.", ref: { script: "s3" } },
    { t: "Draft the interface map: what triggers Cyber testing, what Cyber needs from intake, and what evidence flows back." },
    { t: "Update F-02 (testing handoff) in the Findings register.", ref: { tab: "findings" } },
    { t: "Ask for an introduction to the LogicGate program lead and schedule for next week.", ref: { script: "s4" } },
    { t: "Day 15 gate: record whether you have Director context and a process-owner referral.", ref: { tab: "gates" } }
  ],
  4: [
    { t: "Prep (45 min): D14 (Operationalizing GRC) and GOVERN in D11.", ref: { mod: "grc" } },
    { t: "Hold the LogicGate scope conversation. Don't request configuration access yet.", ref: { script: "s4" } },
    { t: "Label each scope item Confirmed, Planned, Excluded or Unknown." },
    { t: "Draft the 30-day discovery brief in its 8 sections: why now, current-state lifecycle, AI exposure taxonomy, governance ownership, LogicGate status, findings, gaps, decisions and next steps." },
    { t: "Pull from your Findings register, AI exposure map and the draft RACI.", ref: { tab: "findings" } },
    { t: "Run the 30-day acceptance checklist: map has owners and triggers; 3+ stakeholders consulted; exposure dimensions mapped or marked unknown; LogicGate scope labeled; findings separate facts from hypotheses." },
    { t: "Request a 15-minute read-back with the Director.", ref: { script: "s5" } },
    { t: "Day 30 gate: record your decision.", ref: { tab: "gates" } }
  ],
  5: [
    { t: "Hold the Director read-back. Capture corrections and suggested next contacts.", ref: { script: "s5" } },
    { t: "Update findings from Hypothesis to Confirmed only where you have evidence and an owner.", ref: { tab: "findings" } },
    { t: "Close the biggest discovery gaps with one or two targeted follow-ups." },
    { t: "Prep (45 min): the ISO/IEC 42001 section in D11. Focus on how a management system makes governance last.", ref: { mod: "governance" } },
    { t: "Choose the top 3 priority gaps for the next 60 days and write one sentence on each." },
    { t: "Practice: the D11 scenario drill (\"We need to be ISO 42001 certified\").", ref: { mod: "governance" } }
  ],
  6: [
    { t: "Prep: D12 and D04 (grounding and RAG). Re-read the permission-trimming and oversharing sections.", ref: { mod: "data" } },
    { t: "Write a one-line definition for each of the six AI exposure types (native, embedded, external API, grounding, autonomous actions, vendor updates)." },
    { t: "For each of the 7 scoping dimensions, write 1–2 plain-language intake questions a business submitter could answer, with an \"Unsure\" option.", ref: { tab: "exposure" } },
    { t: "For each question, note what the answer drives (score, routing to Cyber, Legal, or nothing). Cut any question that drives nothing." },
    { t: "Share the draft with the Cyber AI Governance PO as a proposed shared classification, not a finished one." },
    { t: "Practice: the D12 scenario drill (\"The quiet upgrade\").", ref: { mod: "tprm" } }
  ],
  7: [
    { t: "Prep: D14 workflow section and D13's control-and-evidence table.", ref: { mod: "audit" } },
    { t: "Draft the future-state workflow. For each step, record the owner, the decision made, the record kept and the evidence produced." },
    { t: "Build the product capability map: application discovery, AI capability identification, grounding assessment, classification, routing, evidence management, continuous reassessment." },
    { t: "Mark each capability as LogicGate phase 1, a later phase, outside LogicGate (Cyber), or unknown." },
    { t: "Check the draft RACI against the workflow and note any gaps or overlaps.", ref: { tab: "gates" } }
  ],
  8: [
    { t: "Prep: D07 (Delivering AI with Agile), then do the D14 scenario drill \"Write the first epic\".", ref: { mod: "grc" } },
    { t: "Write 3–5 epics covering AI exposure scoping, routing to Cyber, evidence linkage, reassessment triggers and reporting." },
    { t: "Break each epic into stories in the risk analyst's or submitter's language, with acceptance criteria." },
    { t: "Prioritize the backlog and flag dependencies (shared taxonomy with Cyber, scoring-model approval by Fraud/Risk, licensing)." },
    { t: "Day 60 gate: is there a verified capability gap and an appropriate business owner?", ref: { tab: "gates" } }
  ],
  9: [
    { t: "Prep: the risk-tiering section in D10.", ref: { mod: "risk" } },
    { t: "Design the AI intake and assessment workflow: decision points, conditional routing rules and the exception route." },
    { t: "Propose how AI exposure answers affect the risk score and tier, as a proposal for Fraud/Risk to own." },
    { t: "Write the routing triggers explicitly, for example \"grounding over confidential data OR autonomous actions → Cyber AI review\"." },
    { t: "Practice: the D10 scenario drill (\"Tier three requests\").", ref: { mod: "risk" } }
  ],
  10: [
    { t: "Prep: D13 (AI Audit & Assurance).", ref: { mod: "audit" } },
    { t: "List material-change triggers: new AI feature, model provider change, new connector or grounding scope, renewal." },
    { t: "Write 5–7 control statements with the evidence each produces (use the D13 table as a pattern)." },
    { t: "Define 4–6 metrics or KRIs, for example % of apps scoped for AI exposure, time to decision by tier, reassessments triggered, % of risk records with linked Cyber evidence." },
    { t: "Practice: role-play the Chief Audit Executive and have them probe your control and evidence model.", ref: { rp: "cae" } }
  ],
  11: [
    { t: "Prep: D16 influencing section.", ref: { mod: "leadership" } },
    { t: "Walk the Director, intake owner and Cyber AI PO through the design (15–30 minutes each, only where appropriate)." },
    { t: "Log the feedback in the Findings register or in conversation notes.", ref: { tab: "people" } },
    { t: "Revise the operating model and RACI based on what you heard." },
    { t: "Practice: the D16 scenario drill (\"The overlap conversation\").", ref: { mod: "leadership" } }
  ],
  12: [
    { t: "Prep: D15 (Value, Economics & Portfolio).", ref: { mod: "value" } },
    { t: "Write the product charter: problem, scope, users, outcomes, metrics, dependencies." },
    { t: "Draft a roadmap with 2–3 phases tied to LogicGate milestones." },
    { t: "Lay out ownership options neutrally: contribute to the implementation, shared ownership, or a dedicated product owner." },
    { t: "Practice: the CFO role-play, then the capstone.", ref: { rp: "cfo" } }
  ],
  13: [
    { t: "Request the final readout with the Director (and anyone they nominate)." },
    { t: "Present the findings, design and ownership options, and ask for a decision on next steps." },
    { t: "Day 90 gate: record proceed, contribute or pause.", ref: { tab: "gates" } },
    { t: "Plan the next 90 days and re-run your baseline self-rating to see how far you've moved.", ref: { url: "#assess", label: "Baseline" } }
  ]
};

const FOLLOWUP_TPL = "Thank you for walking me through [topic]. My understanding is: (1) [confirmed fact], (2) [confirmed fact], and (3) [open question]. I will reflect those points in a concise current-state map and keep any sensitive details within approved channels. Please correct anything I misunderstood. My proposed next step is [specific action].";
