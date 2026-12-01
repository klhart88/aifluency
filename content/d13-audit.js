// D13 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "audit", code: "D13", phase: "D", title: "AI Audit & Assurance",
  roles: ["gr"], nist: ["GOVERN", "MEASURE"],
  why: "Audit/Risk governance means thinking like an auditor: what's the control, what's the evidence, and can it be tested? This domain gives you that lens.",
  primer: [
    { h: "The Three Lines Model", body: `
<ul>
<li><b>Governing body</b> (board or committee): accountable for oversight.</li>
<li><b>First line</b>: management and business owners who own and manage AI risks day to day.</li>
<li><b>Second line</b>: risk management and compliance functions that set frameworks, challenge and monitor. Your Fraud/Risk and Cyber governance functions sit here.</li>
<li><b>Third line</b>: internal audit, independent of management, giving assurance to the governing body.</li>
</ul>
<p>The model (IIA, 2020) favors collaboration over rigid walls, but independence of the third line is non-negotiable.</p>` },
    { h: "The audit lifecycle, applied to AI", body: `
<ol>
<li><b>Planning and risk assessment</b>: what AI exists (inventory), where risk is highest</li>
<li><b>Scoping</b>: which systems, processes and controls</li>
<li><b>Fieldwork</b>: walkthroughs, evidence requests, testing</li>
<li><b>Testing</b>: <b>design effectiveness</b> (would the control work if performed?) and <b>operating effectiveness</b> (was it performed consistently over the period?)</li>
<li><b>Findings</b>: condition, criteria, cause, effect, recommendation</li>
<li><b>Reporting</b> and <b>management action plans</b></li>
<li><b>Follow-up</b> on remediation</li>
</ol>` },
    { h: "The first audit question is completeness", body: `<p>Before anyone tests AI controls, an auditor asks: <i>how do you know your AI inventory is complete?</i> If embedded AI in vendor apps isn't identified, every downstream control has a blind spot. Your Director's scoping concern is, in audit terms, an <b>inventory completeness</b> risk.</p>` },
    { h: "Typical AI controls and their evidence", body: `
<div class="tbl"><table><thead><tr><th>Control</th><th>Evidence an auditor would ask for</th></tr></thead><tbody>
<tr><td>AI use cases are identified and assessed before use</td><td>Intake records, risk assessments, approvals with dates</td></tr>
<tr><td>Risk tier determines required reviews</td><td>Tiering criteria; sample showing reviews matched tier</td></tr>
<tr><td>Technical AI testing is performed when triggered</td><td>Test plans, results per version, sign-off</td></tr>
<tr><td>Residual risk is accepted by an authorized owner</td><td>Acceptance records; delegation of authority</td></tr>
<tr><td>Material changes trigger reassessment</td><td>Change log; reassessment records</td></tr>
<tr><td>AI identities follow least privilege</td><td>Access reviews for service accounts and agents</td></tr>
<tr><td>AI systems are monitored</td><td>Monitoring reports, incidents, follow-up</td></tr>
</tbody></table></div>
<p>Audit-ready governance produces this evidence automatically as part of the workflow. A GRC platform helps by making evidence a byproduct.</p>` },
    { h: "Auditing AI vs. auditing with AI", body: `<p><b>Auditing AI</b> means assurance over AI systems and governance. <b>Auditing with AI</b> means using AI in audit work (analytics, document review, continuous auditing), which itself needs governance. Professional bodies: the <b>IIA</b> (Global Internal Audit Standards effective January 2025; AI auditing guidance), <b>ISACA</b> (the <b>AAIA</b>, Advanced in AI Audit, launched 2025 for experienced audit credential holders), and the <b>IAPP AIGP</b> (AI governance professional).</p>` }
  ],
  keyQs: [
    "What is the control, who performs it, and how often?",
    "What evidence shows it operated through the whole period, not just once?",
    "How do we know the AI inventory is complete?",
    "Who is independent of the work being assessed?",
    "If audit sampled 25 AI approvals tomorrow, what would they find?"
  ],
  cando: {
    1: ["I can describe the Three Lines Model.", "I can define design vs. operating effectiveness."],
    2: ["I can explain the audit lifecycle as applied to AI.", "I can explain why inventory completeness is the first AI audit question."],
    3: ["I can write a control statement with its expected evidence for an AI governance step.", "I can read a process and predict likely audit findings."],
    4: ["I can design an AI governance process that is audit-ready by construction.", "I can advise leadership on AI assurance strategy and credential paths."]
  },
  quiz: [
    { q: "A control is well designed but only performed for 60% of AI approvals. This is a failure of:", opts: ["Design effectiveness", "Operating effectiveness", "Independence", "Materiality"], a: 1, why: "The design is fine; the control didn't operate consistently." },
    { q: "Why is AI inventory completeness critical?", opts: ["It reduces license costs", "Unidentified AI escapes every downstream control", "Regulators require a specific format", "It improves model accuracy"], a: 1, why: "Controls can't apply to AI no one knows about." },
    { q: "Which elements make up a well-formed audit finding?", opts: ["Who, what, when", "Condition, criteria, cause, effect, recommendation", "Risk, owner, date", "Severity only"], a: 1, why: "This is the standard finding structure." },
    { q: "What is ISACA's AAIA?", opts: ["An AI law", "An advanced AI audit credential for experienced audit professionals", "A GRC platform", "A NIST profile"], a: 1, why: "AAIA (Advanced in AI Audit) launched in 2025." }
  ],
  scenarios: [
    { title: "Audit is coming", setup: "Internal Audit announces a review of \"AI governance over third-party applications\" next quarter. The Fraud/Risk Director asks you what audit is likely to test and where you'd be exposed.", ask: "What do you tell them?", points: [
      "Likely scope: inventory completeness, intake/assessment of AI capability, routing to Cyber testing, risk acceptance, change triggers, monitoring.",
      "Expected exposure: embedded/post-approval AI not identified (completeness); inconsistent AI questions in scoring.",
      "Evidence gaps: Cyber testing results not linked to the risk record (separate systems).",
      "Risk acceptance: is the authority to accept AI risk defined and documented?",
      "Prepare: walkthrough narrative, process map, control matrix, sample evidence; self-identify gaps with action plans.",
      "Frame LogicGate design as a remediation path for evidence and traceability."
    ] }
  ],
  pitches: [
    { claim: "Our tool gives you continuous AI compliance with automatic audit evidence.", translate: "Logs and dashboards that may support some controls.", missing: ["Which controls does it evidence, against which criteria?", "Is the evidence complete for the whole period and tamper-evident?", "Who still has to perform and review the control?", "Will internal audit accept its output, and has any auditor relied on it?"] }
  ],
  terms: [
    { t: "Three Lines Model", d: "IIA model: management (1st), risk/compliance (2nd), internal audit (3rd), under the governing body." },
    { t: "Design effectiveness", d: "Whether a control, if performed as designed, would mitigate the risk." },
    { t: "Operating effectiveness", d: "Whether a control was actually performed consistently over the period." },
    { t: "Control objective", d: "The risk-related goal a control is meant to achieve." },
    { t: "Audit evidence", d: "Records showing controls were designed and performed." },
    { t: "Finding (5 Cs)", d: "Condition, criteria, cause, consequence/effect, corrective recommendation." },
    { t: "Management action plan", d: "Management's committed remediation for an audit finding, with owner and date." },
    { t: "Inventory completeness", d: "Assurance that all AI in scope has been identified." },
    { t: "AAIA", d: "ISACA's Advanced in AI Audit credential." },
    { t: "AIGP", d: "IAPP's Artificial Intelligence Governance Professional certification." }
  ],
  refs: [
    { t: "ISACA AAIA", u: "https://www.isaca.org/credentialing/aaia" }
  ]
});
