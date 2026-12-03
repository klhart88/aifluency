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
  // "In practice" scene (v2 template).
  scene: {
    "title": "Audit is coming",
    "product": "AI program records",
    "idle": "AI program records",
    "intro": "Internal audit will review the AI governance program next month. Today is a pre-audit walkthrough with the program team. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "sophie",
        "name": "Sophie",
        "role": "AI program manager",
        "tone": "c1"
      },
      {
        "id": "frank",
        "name": "Frank",
        "role": "Internal audit manager",
        "tone": "c2"
      },
      {
        "id": "you",
        "name": "You",
        "role": "Risk & governance",
        "tone": "c3"
      }
    ],
    "beats": [
      {
        "intro": true
      },
      {
        "who": "frank",
        "say": "We'll sample 25 AI approvals from the past year, and test whether each got the reviews its risk tier required."
      },
      {
        "who": "sophie",
        "say": "No problem. Our process is solid. Here's the summary.",
        "action": {
          "aid": "summary",
          "label": "Open the program summary",
          "note": true,
          "a": "AI program summary: 64 AI use cases approved this year. Process: intake, then tiering, then reviews, then approval. Evidence: in email threads and meeting notes. AI inventory: built from intake submissions."
        }
      },
      {
        "who": "you",
        "think": "Sixty-four approved, but only the ones that came through intake. And the evidence lives in email."
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Can you walk us through the approval process?",
            "note": "Describes how the control is designed.",
            "outcome": "Your L1 question covered how the control is designed, but not whether it operated. The design looked fine; the evidence couldn't show it was followed.",
            "branch": [
              {
                "who": "sophie",
                "say": "Intake, tiering, the reviews each tier needs, then a dated approval."
              },
              {
                "who": "frank",
                "say": "The design looks reasonable."
              },
              {
                "cap": "A month later, audit fieldwork tests the 25 sampled approvals.",
                "action": {
                  "aid": "field",
                  "label": "Show the fieldwork results",
                  "note": true,
                  "a": "Sample of 25: 9 approvals had no record of the review their tier required. 6 had no dated approval. Evidence for 11 could only be found in personal inboxes."
                }
              },
              {
                "who": "frank",
                "say": "The design is fine. We just can't show it operated."
              }
            ]
          },
          {
            "lv": 2,
            "q": "If audit samples 25 approvals tomorrow, can we show dated evidence that each got the reviews its tier required?",
            "note": "Tests operating effectiveness before audit does.",
            "outcome": "Your L2 question tested operating effectiveness and fixed the evidence gaps. But it never asked whether the inventory was complete, and audit found AI the program didn't know about.",
            "branch": [
              {
                "who": "sophie",
                "say": "Let me pull 25 now. Some of the evidence is going to be patchy."
              },
              {
                "cap": "The team finds the gaps, backfills what it can into a shared folder, and tightens the process."
              },
              {
                "cap": "During fieldwork, audit runs its own completeness test.",
                "action": {
                  "aid": "complete",
                  "label": "Show audit's completeness test",
                  "note": true,
                  "a": "Completeness test: network and expense data show 23 AI-enabled tools in use that never went through intake, including 4 vendor apps with embedded AI that touch customer data."
                }
              },
              {
                "who": "frank",
                "say": "Your controls work on what you know about. What about what you don't?"
              }
            ]
          },
          {
            "lv": 3,
            "q": "How do we know the AI inventory is complete, and can we show dated evidence that each approval got the reviews its tier required?",
            "note": "Starts with completeness, then evidence.",
            "outcome": "Your L3 question started where an auditor starts, with completeness, then evidence. The gaps were found and fixed before audit, and evidence now comes from the workflow.",
            "branch": [
              {
                "who": "sophie",
                "say": "Honestly, we only count what comes through intake."
              },
              {
                "who": "you",
                "say": "Then let's reconcile the inventory against vendor records, expense data and network signals before audit does, and re-check a sample of approvals at the same time.",
                "action": {
                  "aid": "recon",
                  "label": "Show the reconciliation",
                  "note": true,
                  "a": "Reconciliation: 23 AI-enabled tools found outside intake, now added and scheduled for scoping. Sample of 25 approvals re-checked: 9 evidence gaps fixed. Approvals moved into the GRC platform, so evidence is captured as each one happens."
                }
              },
              {
                "who": "frank",
                "say": "That's the conversation I want to have: you found the gap, you know its size, and the evidence is in the workflow."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "An auditor's first question is completeness: how do you know your AI inventory is complete? Then: what's the control, and what evidence shows it operated consistently through the period? Build evidence into the workflow so it exists before anyone asks.",
        "terms": [
          "Inventory completeness",
          "Operating effectiveness",
          "Audit evidence"
        ],
        "sec": 2
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "Someone describes a control",
      "q": "What is the control, who performs it, and how often?",
      "sec": 3
    },
    {
      "lv": 1,
      "when": "A review is being planned",
      "q": "Which line are we: owning the risk, overseeing it, or giving independent assurance?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "AI governance comes up",
      "q": "How do we know the AI inventory is complete?",
      "sec": 2
    },
    {
      "lv": 2,
      "when": "A process is described as working",
      "q": "What evidence shows it operated through the whole period, not just once?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "Someone offers assurance",
      "q": "Who is independent of the work being assessed?",
      "sec": 0
    },
    {
      "lv": 2,
      "when": "A finding is being drafted",
      "q": "What are the condition, criteria, cause, effect and recommendation?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "You're preparing for an audit",
      "q": "If audit sampled 25 AI approvals tomorrow, what would they find?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "A material change has happened",
      "q": "Is there a change log and a reassessment record?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "Evidence lives in email",
      "q": "How can the workflow produce the evidence automatically?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "Audit plans to use AI tools",
      "q": "Who governs the AI used in audit work itself?",
      "sec": 4
    }
  ],
  cando: {
    1: ["I can describe the Three Lines Model.", "I can define design vs. operating effectiveness."],
    2: ["I can explain the audit lifecycle as applied to AI.", "I can explain why inventory completeness is the first AI audit question."],
    3: ["I can write a control statement with its expected evidence for an AI governance step.", "I can read a process and predict likely audit findings."],
    4: ["I can design an AI governance process that is audit-ready by construction.", "I can advise leadership on AI assurance strategy and credential paths."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d13-1a",
      "lv": 1,
      "q": "In the Three Lines Model, what is the third line?",
      "opts": [
        "Business owners who manage AI risk day to day",
        "Risk and compliance functions that set frameworks and monitor",
        "Internal audit, independent of management, giving assurance to the governing body",
        "The board itself"
      ],
      "a": 2,
      "term": "Three Lines Model",
      "def": "First line owns and manages risk; second line sets frameworks, challenges and monitors; third line (internal audit) gives independent assurance.",
      "sec": 0,
      "card": "Three Lines Model",
      "why": "The first two options are the first and second lines. The board is the governing body that the lines serve.",
      "twin": {
        "q": "A team that reports to the board's audit committee, not to the business, checks whether AI controls actually work. Which line is it?",
        "opts": [
          "The business that runs the AI",
          "The independent assurance line",
          "The risk team that sets the rules",
          "The AI vendor"
        ],
        "a": 1,
        "why": "Independent assurance reporting to the board is the third line: internal audit."
      }
    },
    {
      "id": "d13-1b",
      "lv": 1,
      "q": "What is operating effectiveness?",
      "opts": [
        "Whether a control would work if it were performed",
        "How efficiently the AI system runs",
        "Whether the system makes a profit",
        "Whether a control was actually performed, consistently, throughout the period"
      ],
      "a": 3,
      "term": "Operating effectiveness",
      "def": "Whether a control was performed consistently over the period being audited.",
      "sec": 1,
      "card": "Operating effectiveness",
      "why": "The first option is design effectiveness. Operating effectiveness asks whether it really happened, every time, across the period.",
      "twin": {
        "q": "A policy says every AI approval needs a risk review. The auditor pulls 25 approvals from across the year to see whether each one actually had that review. What's being tested?",
        "opts": [
          "Whether the control actually happened, consistently",
          "Whether the policy is well written",
          "Whether the AI is accurate",
          "Whether reviewers are qualified"
        ],
        "a": 0,
        "why": "Checking that the control was really performed across the period tests operating effectiveness."
      }
    },
    {
      "id": "d13-1c",
      "lv": 1,
      "q": "In an AI audit, what does \"inventory completeness\" mean?",
      "opts": [
        "Every inventory record has every field filled in",
        "Confidence that the AI inventory includes all AI in use, including embedded AI in vendor apps",
        "The inventory has been printed and signed",
        "All hardware assets have been counted"
      ],
      "a": 1,
      "term": "Inventory completeness",
      "def": "Confidence that the AI inventory captures all AI in use, including embedded AI in vendor apps.",
      "sec": 2,
      "card": "Inventory completeness",
      "why": "Completeness is about coverage, not tidy records. AI that isn't in the inventory isn't covered by any control."
    },
    {
      "id": "d13-1d",
      "lv": 1,
      "q": "What are the elements of a well-formed audit finding?",
      "opts": [
        "Condition, criteria, cause, effect and recommendation",
        "Cost, coverage, controls, compliance and closure",
        "Planning, scoping, fieldwork, testing and reporting",
        "Context, choice, consequence, cost and conclusion"
      ],
      "a": 0,
      "term": "Finding (5 Cs)",
      "def": "Condition, criteria, cause, effect and recommendation.",
      "sec": 1,
      "card": "Finding (5 Cs)",
      "why": "The third option is the audit lifecycle. A finding states what was found, against what standard, why, so what, and what to do."
    },
    {
      "id": "d13-2a",
      "lv": 2,
      "q": "What's the difference between design effectiveness and operating effectiveness?",
      "opts": [
        "They're the same",
        "Design is for IT controls; operating is for business controls",
        "Design asks whether the control would work if performed; operating asks whether it was performed consistently over the period",
        "Operating effectiveness is always tested first"
      ],
      "a": 2,
      "term": "Design effectiveness",
      "def": "Whether a control, as designed, would achieve its objective if performed.",
      "sec": 1,
      "card": "Design effectiveness",
      "why": "A well-designed control that people skip fails on operating effectiveness. Both are needed."
    },
    {
      "id": "d13-2b",
      "lv": 2,
      "q": "Why is \"How do you know your AI inventory is complete?\" usually an auditor's first AI question?",
      "opts": [
        "It's the easiest question to answer",
        "If AI isn't identified, especially embedded AI in vendor apps, every downstream control has a blind spot",
        "Auditors prefer lists",
        "Regulators require a count"
      ],
      "a": 1,
      "term": "Inventory completeness",
      "def": "Confidence that the AI inventory captures all AI in use, including embedded AI in vendor apps.",
      "sec": 2,
      "card": "Inventory completeness",
      "why": "Every other control (tiering, testing, monitoring) only applies to AI you know about. Completeness comes first."
    },
    {
      "id": "d13-2c",
      "lv": 2,
      "q": "Why must the third line stay independent?",
      "opts": [
        "To save money",
        "To avoid extra meetings",
        "Because every country requires it by law",
        "Assurance only means something if the people giving it aren't the ones doing or owning the work"
      ],
      "a": 3,
      "term": "Three Lines Model",
      "def": "First line owns risk; second line oversees; third line gives independent assurance.",
      "sec": 0,
      "card": "Three Lines Model",
      "why": "The model favors collaboration, but the third line's independence is non-negotiable: you can't assure your own work."
    },
    {
      "id": "d13-2d",
      "lv": 2,
      "q": "What's the difference between auditing AI and auditing with AI?",
      "opts": [
        "Auditing AI means assurance over AI systems and governance; auditing with AI means using AI in audit work, which itself needs governance",
        "They mean the same thing",
        "Auditing with AI isn't allowed",
        "Auditing AI only applies to vendors"
      ],
      "a": 0,
      "term": "Auditing AI vs. with AI",
      "def": "Auditing AI: assurance over AI systems and governance. Auditing with AI: using AI tools in audit work.",
      "sec": 4,
      "why": "Both are growing fast. When audit uses AI, that use needs the same governance audit expects of everyone else."
    },
    {
      "id": "d13-3a",
      "lv": 3,
      "q": "A team says, \"Our AI approval process is well designed. Here's the procedure.\" What evidence would an auditor ask for to test operating effectiveness?",
      "opts": [
        "A copy of the written procedure",
        "A sample of approvals from across the period, each with a dated intake record, the reviews its tier required, and the approval",
        "Screenshots of the intake tool",
        "A letter from the team lead"
      ],
      "a": 1,
      "term": "Audit evidence",
      "def": "Records that show a control operated, such as dated intake records, tier-matched reviews and approvals.",
      "sec": 3,
      "card": "Audit evidence",
      "why": "A procedure shows design. Only a sample of real, dated records across the period shows the control operated."
    },
    {
      "id": "d13-3b",
      "lv": 3,
      "q": "Audit finds 23 AI-enabled tools in use that never went through intake. In audit terms, what's the issue?",
      "opts": [
        "The company uses too many tools",
        "A budget overrun",
        "Only a training problem",
        "An inventory completeness gap: the controls only cover the AI the company knows about"
      ],
      "a": 3,
      "term": "Inventory completeness",
      "def": "Confidence that the AI inventory captures all AI in use, including embedded AI in vendor apps.",
      "sec": 2,
      "card": "Inventory completeness",
      "why": "Each of the 23 tools sits outside every control. The fix starts with reconciling the inventory against other sources."
    },
    {
      "id": "d13-3c",
      "lv": 3,
      "q": "The risk team helped design the AI controls. Someone suggests a risk analyst also gives the formal assurance opinion on those controls. What's the problem?",
      "opts": [
        "None, since the analyst knows the controls best",
        "Independence: the second line designed the controls, so assurance must come from the independent third line",
        "Analysts aren't allowed to write opinions",
        "It would take too long"
      ],
      "a": 1,
      "term": "Three Lines Model",
      "def": "First line owns risk; second line oversees; third line gives independent assurance.",
      "sec": 0,
      "card": "Three Lines Model",
      "why": "Familiarity isn't independence. The line that designs or oversees a control can't also assure it."
    },
    {
      "id": "d13-3d",
      "lv": 3,
      "q": "Evidence of AI approvals lives in email threads and meeting notes. What's the most durable fix before the next audit?",
      "opts": [
        "Build the approval workflow into a GRC platform, so evidence is captured automatically with each approval",
        "Ask people to save the emails in a shared folder",
        "Write a memo describing the process",
        "Approve fewer use cases"
      ],
      "a": 0,
      "term": "Audit evidence",
      "def": "Records that show a control operated, such as dated intake records, tier-matched reviews and approvals.",
      "sec": 3,
      "card": "Audit evidence",
      "why": "Evidence that depends on people remembering to save it goes missing. Evidence created by the workflow itself is there when audit asks."
    }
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
