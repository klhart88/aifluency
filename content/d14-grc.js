// D14 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "grc", code: "D14", phase: "D", title: "Operationalizing GRC",
  roles: ["gr", "sm"], nist: ["GOVERN", "MANAGE"],
  why: "Product ownership of a GRC platform such as LogicGate turns governance from documents into a working system. This is where your PO and delivery skills meet risk.",
  primer: [
    { h: "What a GRC platform models", body: `
<p>Underneath the interface, GRC platforms are data models plus workflows. Typical objects:</p>
<ul>
<li><b>Assets / applications</b> and <b>vendors</b></li>
<li><b>Risks</b> (in a risk register) and <b>controls</b> (in a control library)</li>
<li><b>Assessments</b> and questionnaires</li>
<li><b>Issues / findings</b> and remediation actions</li>
<li><b>Exceptions / waivers</b> with expiry dates</li>
<li><b>Policies</b> and attestations</li>
<li>The <b>relationships</b> between them, which is where the value is (this vendor → these apps → these risks → these controls → this evidence)</li>
</ul>
<p>LogicGate Risk Cloud is a no-code GRC platform where these objects and workflows are configured rather than coded. Learn your implementation's own terms for them.</p>` },
    { h: "The workflow you'd be owning", body: `
<p>Business request → intake → questionnaire and scoring → conditional routing to specialist reviews (Cyber AI testing, Privacy, Legal) → risk disposition and approval → evidence retention → monitoring and reassessment.</p>
<p>Key design decisions:</p>
<ul>
<li><b>Risk scoring model</b>: which answers carry weight, how inherent risk is computed, what thresholds create tiers</li>
<li><b>Conditional routing</b>: which answers trigger which reviews (for example autonomy or grounding triggers Cyber AI testing)</li>
<li><b>Integration</b>: procurement, CMDB, ticketing, and how Cyber's outcomes (kept outside LogicGate) link back to the risk record</li>
<li><b>Reporting</b>: key risk indicators (KRIs) and dashboards for leadership</li>
</ul>` },
    { h: "Product ownership for GRC", body: `
<ul>
<li>Your users are risk analysts, business submitters, specialist reviewers and leadership. Each needs a different experience.</li>
<li>Guard against <b>questionnaire bloat</b>. Every question has a cost in submitter time and data quality. Ask what decision each answer drives.</li>
<li>Write stories in the risk analyst's language, such as "As a risk analyst, I need AI grounding scope captured so I can route to Cyber testing", with acceptance criteria tied to evidence.</li>
<li>Own the <b>taxonomy</b> with partners. One shared AI classification for Fraud/Risk and Cyber prevents competing definitions.</li>
<li>Plan for change: risk scoring models get tuned, regulations shift, and AI exposure categories will evolve.</li>
</ul>` },
    { h: "Metrics for the GRC product", body: `
<ul>
<li>Cycle time from intake to decision, by tier</li>
<li>Percentage of applications with completed AI exposure scoping</li>
<li>Reassessments triggered by material change</li>
<li>Open exceptions and overdue remediation</li>
<li>Percentage of risk records with linked Cyber testing evidence</li>
<li>Submitter rework rate (a signal of unclear questions)</li>
</ul>` }
  ],
  keyQs: [
    "What decision does each intake question drive?",
    "Which answers trigger which specialist reviews?",
    "How does evidence from systems outside the platform link to the risk record?",
    "Who owns the risk scoring model and approves changes to it?",
    "What will the platform tell leadership that they can't see today?"
  ],
  cando: {
    1: ["I can name the core objects a GRC platform manages.", "I can define KRI, risk register and control library."],
    2: ["I can describe the end-to-end application risk workflow and its design decisions.", "I can explain conditional routing and risk scoring models."],
    3: ["I can write user stories and acceptance criteria for a GRC workflow change.", "I can spot questionnaire bloat and redesign for decision value."],
    4: ["I can own a GRC product roadmap balancing stakeholders, evidence and usability.", "I can define product metrics that show governance is working and fast."]
  },
  quiz: [
    { q: "What gives a GRC platform most of its value?", opts: ["Its color scheme", "Relationships linking vendors, apps, risks, controls and evidence", "Number of questions", "Email notifications"], a: 1, why: "Traceability across objects enables reporting and audit." },
    { q: "Conditional routing in an intake workflow means:", opts: ["Random assignment", "Specific answers automatically trigger specific reviews", "Routing by email", "Skipping reviews"], a: 1, why: "Answers such as 'can take actions' route the request to Cyber AI testing." },
    { q: "A good check for whether a question belongs in the questionnaire:", opts: ["Does a vendor like it?", "What decision or routing does the answer drive?", "Is it long?", "Did another company use it?"], a: 1, why: "Questions should earn their place by driving decisions." },
    { q: "Cyber's AI testing lives outside the GRC platform. What's the key design need?", opts: ["Move Cyber into the platform immediately", "A reliable link from the risk record to Cyber's testing outcome and evidence", "Ignore testing", "Duplicate Cyber's framework"], a: 1, why: "Integration or reference preserves Cyber ownership while enabling traceability." }
  ],
  scenarios: [
    { title: "Write the first epic", setup: "You're asked to draft the first epic for AI exposure scoping in the LogicGate implementation, preserving Cyber's ownership of technical AI governance.", ask: "Draft the epic, two or three stories and acceptance criteria.", points: [
      "Epic: Capture AI exposure at intake so AI risk is identified, routed and evidenced consistently.",
      "Story: As a submitter, I answer plain-language AI capability questions (with 'unsure') so I can describe the product without expertise.",
      "Story: As a risk analyst, answers indicating grounding, external model, or autonomy route to Cyber AI review so technical testing is triggered.",
      "Story: As a risk analyst, I link Cyber's test outcome to the risk record so approval decisions are evidenced.",
      "AC examples: every intake has an AI exposure classification; 'unsure' never resolves to 'no AI'; routing rules documented and approved by Cyber.",
      "Note dependencies: shared taxonomy agreed with Cyber AI Governance PO; scoring model changes approved by Fraud/Risk."
    ] }
  ],
  pitches: [
    { claim: "Our GRC platform's AI module automates AI governance end to end.", translate: "Prebuilt templates for AI inventory and assessments.", missing: ["Does it fit your existing intake, or create a parallel one?", "Is the AI module licensed in your phase?", "How does it link to evidence held in other systems?", "Who configures and owns it after go-live?"] }
  ],
  terms: [
    { t: "GRC", d: "Governance, risk and compliance: the integrated management of policies, risks and controls." },
    { t: "Risk register", d: "A record of identified risks with owners, ratings and treatments." },
    { t: "Control library", d: "A catalogue of standard controls mapped to risks and requirements." },
    { t: "KRI", d: "Key risk indicator: a metric signaling changing risk exposure." },
    { t: "Conditional routing", d: "Workflow logic that sends a record to specific reviews based on answers." },
    { t: "Risk scoring model", d: "The method that converts assessment answers into inherent risk ratings and tiers." },
    { t: "Exception / waiver", d: "Approved, time-bound deviation from a policy or control requirement." },
    { t: "CMDB", d: "Configuration management database: the inventory of IT assets and relationships." },
    { t: "Questionnaire bloat", d: "Accumulating intake questions that don't drive decisions, degrading answer quality." }
  ],
  refs: []
});
