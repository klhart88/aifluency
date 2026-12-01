// D16 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "leadership", code: "D16", phase: "E", title: "Operating Model & Transformation Leadership",
  roles: ["sm", "cy", "gr"], nist: ["GOVERN"],
  why: "Leading AI enablement means influencing without authority across Cyber, Risk, Audit and the business. That is the move you're positioning for.",
  primer: [
    { h: "Operating models", body: `
<ul>
<li><b>Centralized CoE</b>: one team builds and governs. Consistent, and a bottleneck at scale.</li>
<li><b>Hub-and-spoke</b>: a central hub sets standards, platforms and governance; spokes in business units deliver. The most common mature model.</li>
<li><b>Federated</b>: business units lead with light central standards. Fast, with a risk of inconsistency.</li>
</ul>
<p>Governance usually stays centralized (one taxonomy, one inventory, one risk method) even when delivery federates.</p>` },
    { h: "Decision rights and RACI", body: `<p>Most AI governance friction is unclear decision rights, not disagreement. Make explicit who recommends, who decides, who accepts residual risk, who must be consulted, and who is informed. Your draft RACI (Fraud/Risk: intake and business risk scoring; Cyber: technical AI governance and testing; business owner: risk acceptance; Legal: regulatory interpretation; Internal Audit: assurance; LogicGate backlog: to be confirmed) is exactly this work.</p>` },
    { h: "AI literacy and change", body: `
<ul>
<li>Tiered literacy: everyone (safe use, policy), builders (evals, security), leaders (risk, value, accountability), and specialists (risk, audit, legal).</li>
<li>The EU AI Act's literacy provision makes this a compliance topic as well as a capability one.</li>
<li>Adoption fails more from people and process than from technology: unclear use cases, fear, no time to learn, broken incentives.</li>
<li>Redesign roles, not just tasks. When AI drafts, the human job becomes reviewing, judging and handling exceptions, so train for that.</li>
</ul>` },
    { h: "Influencing without authority", body: `
<ul>
<li><b>Lead with the stakeholder's problem</b>, not your role. You did this by anchoring outreach on the Director's scoping concern.</li>
<li><b>Bring synthesis</b>: a current-state map or findings register is a gift to busy leaders.</li>
<li><b>Preserve others' ownership</b>, such as Cyber's technical governance, and position yourself as the connector.</li>
<li><b>Separate facts from hypotheses</b> visibly. It builds credibility.</li>
<li><b>Ask for small, specific next steps</b> rather than broad mandates.</li>
</ul>` },
    { h: "Talking to executives and boards", body: `<p>Executives want three things: where we are using AI and where value is coming from, what could go wrong and how we'd know, and who is accountable. Lead with the answer, quantify where possible, show the trade-off, and ask for a decision.</p>` }
  ],
  keyQs: [
    "Who decides, who accepts the risk, and is that written down?",
    "Which operating model are we actually running, whatever the org chart says?",
    "What literacy does each audience need?",
    "What does this stakeholder need to be true to say yes?",
    "What decision am I asking leadership to make?"
  ],
  cando: {
    1: ["I can describe CoE, hub-and-spoke and federated models.", "I can explain why AI literacy is tiered by audience."],
    2: ["I can explain how unclear decision rights create governance friction.", "I can describe the main causes of failed AI adoption."],
    3: ["I can draft a RACI for an AI governance lifecycle and spot overlaps.", "I can tailor an AI risk message for an executive audience."],
    4: ["I can design an AI operating model and literacy program for an enterprise.", "I can lead cross-functional alignment between Cyber, Risk, Audit and the business."]
  },
  quiz: [
    { q: "Which operating model sets central standards while business units deliver?", opts: ["Centralized CoE", "Hub-and-spoke", "Fully federated", "Outsourced"], a: 1, why: "Hub-and-spoke balances consistency and scale." },
    { q: "Most AI governance friction between functions comes from:", opts: ["Technology limits", "Unclear decision rights and ownership", "Lack of budget only", "Model accuracy"], a: 1, why: "Ambiguous ownership causes duplication and conflict." },
    { q: "When AI drafts work, how does the human role change?", opts: ["It disappears", "It shifts toward review, judgment and exceptions", "It stays the same", "It becomes data entry"], a: 1, why: "Roles move to oversight and exception handling, which needs training." },
    { q: "A strong executive brief on AI risk should:", opts: ["List every risk equally", "Lead with the answer, show trade-offs, and ask for a decision", "Focus on technical detail", "Avoid numbers"], a: 1, why: "Executives need clarity, trade-offs and a decision." }
  ],
  scenarios: [
    { title: "The overlap conversation", setup: "In a meeting, the Cyber AI Governance PO says: \"AI intake is already covered by our framework. I'm not sure why Fraud/Risk needs anything new.\"", ask: "How do you respond in the room?", points: [
      "Affirm Cyber's ownership of technical AI governance and testing; no competing framework.",
      "Reframe: the gap is identification. Embedded AI enters through application/vendor onboarding before Cyber is ever triggered.",
      "Propose a shared AI classification and agreed routing triggers, co-owned.",
      "Offer to map where onboarding hands off to Cyber's framework and what evidence comes back.",
      "Ask what they'd need from intake to make their testing more effective.",
      "Agree a small next step: a joint 30-minute session on triggers."
    ] }
  ],
  pitches: [
    { claim: "With our AI transformation program, your whole workforce will be AI-fluent in 30 days.", translate: "A training content library with completion tracking.", missing: ["Fluent at what level, for which roles?", "How is skill measured beyond course completion?", "How does it tie to your policies and approved tools?", "What changes in workflows afterwards?"] }
  ],
  terms: [
    { t: "Center of Excellence (CoE)", d: "A central team that sets standards, builds capability and often governs AI." },
    { t: "Hub-and-spoke", d: "A central hub sets standards; distributed spokes deliver in business units." },
    { t: "Federated model", d: "Business units lead AI work under light central standards." },
    { t: "RACI", d: "Responsible, Accountable, Consulted, Informed: a decision-rights matrix." },
    { t: "AI literacy", d: "The knowledge needed to use and oversee AI appropriately for one's role." },
    { t: "Executive sponsor", d: "A senior leader accountable for an initiative's success and resourcing." },
    { t: "Influence without authority", d: "Moving outcomes through credibility, synthesis and relationships rather than reporting lines." }
  ],
  refs: []
});
