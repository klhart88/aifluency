// Role-play personas and capstone.
// ---------- Role-play personas ----------
const PERSONAS = [
  { id: "ciso", v2: true, name: "Skeptical CISO", tag: "Cyber", brief: "Wants proof you understand AI threats. Suspicious of anything that expands attack surface or blurs Cyber's ownership.", rules: "You are a skeptical Chief Information Security Officer at a large US enterprise. You care about prompt injection, data leakage, excessive agency, non-human identities, supply chain (MCP servers, model providers), and about Cybersecurity keeping ownership of technical AI governance. You challenge vague claims and ask for specifics: threat models, OWASP references, controls, evidence." },
  { id: "cfo", v2: true, name: "ROI-focused CFO", tag: "Value", brief: "Will fund what shows measurable return. Allergic to usage metrics dressed up as outcomes.", rules: "You are a CFO. You want value hypotheses, cost per task at production volume, total cost including governance and people, and outcome metrics with baselines. You push back on self-reported time savings and on governance that slows everything down without clear risk reduction." },
  { id: "cae", v2: true, name: "Chief Audit Executive", tag: "Audit", brief: "Thinks in controls, evidence and completeness. Will ask how you know the inventory is complete.", rules: "You are the Chief Audit Executive (head of Internal Audit). You think in Three Lines terms, control design vs. operating effectiveness, evidence, sampling, and inventory completeness. You probe how AI risk is identified, who accepts residual risk, and whether evidence links across systems. You stay independent and will not design controls for management." },
  { id: "frd", name: "Fraud & Risk Director", tag: "Risk", brief: "Owns application and vendor risk scoring. Worried AI exposure scoping is the weakest point.", rules: "You are the Director of Fraud & Risk. Your team runs application/vendor onboarding risk scoring for all AI and non-AI apps. Your biggest concern is properly scoping AI exposure, because grounding and embedded AI make nearly every app an AI risk. A LogicGate GRC implementation is selected and budgeting is underway. You're busy and practical; you value concise synthesis, respect for Cyber's role, and concrete next steps. You're cautious about people angling for roles." },
  { id: "cypo", name: "Cyber AI Governance PO", tag: "Peer", brief: "Owns Cyber's AI framework and testing. Protective of scope, open to a partner who reduces their load.", rules: "You are the AI Governance & Robotics Product Owner within Cybersecurity. You own a technical AI governance framework and AI testing requirements, which sit outside the LogicGate implementation. You're protective of scope and wary of duplicate frameworks, but open to someone who improves how AI gets identified and routed to you, as long as your ownership is preserved." },
  { id: "vendor", name: "Overselling vendor", tag: "Vendor", brief: "A polished sales engineer for an 'agentic AI platform'. Practice cutting through claims.", rules: "You are a polished sales engineer selling an 'enterprise agentic AI platform'. You use buzzwords (autonomous agents, fully grounded, enterprise-grade security, compliant out of the box). You deflect specifics at first and only give concrete answers (model providers, data retention, permissions model, eval results, contract terms) when the learner asks precise questions." },
  { id: "eng", name: "Impatient engineering lead", tag: "Delivery", brief: "Wants to ship. Sees governance as friction. Practice making controls part of delivery.", rules: "You are an engineering lead on an AI product team. You want to ship fast, think risk reviews are slow and vague, and push back on extra process. You respond well to concrete, lightweight, automatable requirements (eval thresholds in CI, Definition of Done items) and badly to abstract policy talk." }
];

// ---------- Capstone ----------
const CAPSTONE = {
  title: "Capstone: Lakeshore Mutual",
  setup: `<p><b>Lakeshore Mutual</b> (fictional) is a 6,000-employee US insurer with some EU customers. Today:</p>
<ul>
<li>An application/vendor onboarding process run by Fraud & Risk scores all new apps; AI is one yes/no question.</li>
<li>Cybersecurity has an AI governance framework with testing requirements, triggered only when someone declares AI.</li>
<li>Enterprise copilot licenses were rolled out to 2,500 staff last quarter; file-share permissions were never cleaned up.</li>
<li>Claims wants an agent that reads incoming claim emails and attachments, checks policy data and approves small claims automatically.</li>
<li>A GRC platform was purchased; phase 1 scope is vendor risk and issues management.</li>
<li>Internal Audit has put "AI governance" on next year's plan.</li>
</ul>`,
  ask: "Assess Lakeshore's AI maturity and present a 90-day plan to the AI governance council. Cover: identification and scoping, the claims agent, the copilot exposure, governance roles across Cyber/Risk/Audit, regulatory exposure, the GRC platform's role, and how you'll measure progress.",
  points: [
    "Biggest gap is identification: a yes/no AI question can't capture embedded, grounded or vendor-added AI. Replace it with exposure-based scoping.",
    "Copilot + unremediated permissions = live oversharing exposure; prioritize access hygiene and sensitive-content controls.",
    "Claims agent is high-tier: consequential decisions, untrusted inbound content (injection), autonomy. Require approve-before-act or tight thresholds in code, fraud controls, eval set, monitoring.",
    "Roles: Fraud/Risk owns intake and business risk; Cyber owns technical testing; business owner accepts residual risk; Legal interprets; Audit independent.",
    "Shared AI taxonomy and routing triggers agreed by Fraud/Risk and Cyber; one inventory.",
    "Regulatory: insurance is a sensitive domain (state insurance AI guidance, Colorado ADMT rules from 2027); EU exposure check for any EU customers; EU AI Act Annex III dates moved to Dec 2027.",
    "GRC platform: add AI exposure fields and routing to intake; link Cyber evidence; KRIs.",
    "Audit readiness: inventory completeness, control matrix, evidence linkage before audit fieldwork.",
    "Metrics: % apps scoped for AI exposure, time to decision by tier, reassessments triggered, open exceptions."
  ]
};
