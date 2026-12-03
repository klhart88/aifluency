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
  // "In practice" scene (v2 template).
  scene: {
    "title": "Forty-seven questions",
    "product": "GRC platform",
    "idle": "GRC platform: AI intake (draft)",
    "intro": "Your team is adding AI exposure scoping to the GRC platform's intake workflow. Today is the sprint review of the draft questionnaire. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "olivia",
        "name": "Olivia",
        "role": "Fraud & Risk director",
        "tone": "c1"
      },
      {
        "id": "tariq",
        "name": "Tariq",
        "role": "GRC platform admin",
        "tone": "c2"
      },
      {
        "id": "you",
        "name": "You",
        "role": "GRC product owner",
        "tone": "c3"
      }
    ],
    "beats": [
      {
        "intro": true
      },
      {
        "who": "olivia",
        "say": "Cyber, Privacy and Legal have each sent their AI questions. Let's add all of them, so we're covered."
      },
      {
        "who": "tariq",
        "say": "Here's the draft with everything in.",
        "action": {
          "aid": "draft",
          "label": "Show the draft questionnaire",
          "note": true,
          "a": "Draft AI section: 47 questions. Duplicates: 11. Written in technical terms: 19. Questions that change the routing or the score: 9. \"I don't know\" option: none."
        }
      },
      {
        "who": "tariq",
        "say": "Submitters already take 40 minutes on the current form."
      },
      {
        "who": "you",
        "think": "Forty-seven questions, and only nine change anything."
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Who asked for each of these questions?",
            "note": "Finds out who owns each question.",
            "outcome": "Your L1 question found the owners, but not what each question was for. Every question stayed, and bloat made the data worse and let risky apps slip through.",
            "branch": [
              {
                "who": "tariq",
                "say": "Cyber, Privacy and Legal, roughly a third each."
              },
              {
                "who": "olivia",
                "say": "Then they all stay. Each team needs its questions."
              },
              {
                "cap": "All 47 questions go live. A month later, the product metrics come in.",
                "action": {
                  "aid": "m1",
                  "label": "Show the first-month metrics",
                  "note": true,
                  "a": "First month: intake cycle time up from 6 to 14 days. Submitter rework rate 38%. 61% of AI questions answered \"No\", the fastest way through. Cyber AI testing requests: 2 (about 15 expected)."
                }
              },
              {
                "who": "olivia",
                "say": "More questions, worse data, and the risky apps are slipping past Cyber."
              }
            ]
          },
          {
            "lv": 2,
            "q": "Can we rewrite the questions in plain language, and add an \"I don't know\" option?",
            "note": "Fixes how the questions read.",
            "outcome": "Your L2 question made the questions answerable, which helped. But without asking what decision each one drives, the form stayed long and \"I don't know\" swamped the specialists.",
            "branch": [
              {
                "who": "tariq",
                "say": "I can do that this sprint. All 47, in plain language, each with \"I don't know\"."
              },
              {
                "cap": "The rewritten form goes live. Answers get more honest, and every \"I don't know\" routes to a specialist."
              },
              {
                "cap": "A month later, the product metrics come in.",
                "action": {
                  "aid": "m2",
                  "label": "Show the first-month metrics",
                  "note": true,
                  "a": "First month: cycle time 11 days. Rework rate 20%. Specialist queue: 140 open \"I don't know\" follow-ups. Questions that change any decision: still 9 of 47."
                }
              },
              {
                "who": "olivia",
                "say": "Clearer, but still long, and the specialists are drowning."
              }
            ]
          },
          {
            "lv": 3,
            "q": "What decision does each question drive? Can we keep the ones that change routing or the score, map them to the scoping dimensions, and route key answers like autonomy, grounding or \"I don't know\" to Cyber?",
            "note": "Designs for decision value and routing.",
            "outcome": "Your L3 question designed for decision value: a short form where every question changes routing or the score, and the right apps reach Cyber.",
            "branch": [
              {
                "who": "tariq",
                "say": "That gets us to 14 questions, each tied to a routing rule or a score weight.",
                "action": {
                  "aid": "v2",
                  "label": "Show the revised design",
                  "note": true,
                  "a": "Revised AI section: 14 plain-language questions across 7 scoping dimensions. Routing: autonomy = yes, grounding = yes, or \"I don't know\" sends the request to Cyber AI review. Score weights approved by Olivia. Specialist-only questions move to follow-ups that run only when routed."
                }
              },
              {
                "who": "olivia",
                "say": "A shorter form, and the right apps reach Cyber."
              },
              {
                "who": "you",
                "say": "And we'll track cycle time by tier, the rework rate, and the share of risk records with linked Cyber evidence."
              },
              {
                "who": "tariq",
                "say": "Cyber, Privacy and Legal still get their questions, just only when they matter."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "A GRC platform is a data model plus workflows. Every question has a cost, so ask what decision each answer drives. Keep the questions that change routing or scoring, write them so submitters can answer, and measure cycle time, rework and linked evidence.",
        "terms": [
          "Questionnaire bloat",
          "Conditional routing",
          "Risk scoring model"
        ],
        "sec": 2
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "A new intake question is proposed",
      "q": "What decision does this answer drive?",
      "sec": 2
    },
    {
      "lv": 1,
      "when": "A risk comes up in discussion",
      "q": "Is it in the risk register, and linked to its controls?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "Leadership wants visibility of AI risk",
      "q": "Which KRIs would show AI risk rising?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "You're designing the intake workflow",
      "q": "Which answers trigger which specialist reviews?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "Two teams classify AI differently",
      "q": "Can we agree one shared AI taxonomy?",
      "sec": 2
    },
    {
      "lv": 2,
      "when": "Submitters struggle with the form",
      "q": "What is our rework rate telling us about unclear questions?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "Evidence lives in another team's system",
      "q": "How does it link back to the risk record?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "Someone proposes a scoring change",
      "q": "Who owns the risk scoring model and approves changes to it?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "A team needs to launch before its review ends",
      "q": "Is there a tracked exception with an owner, compensating controls and an expiry date?",
      "sec": 0
    },
    {
      "lv": 3,
      "when": "You're presenting the platform to leadership",
      "q": "What will it show leadership that they can't see today?",
      "sec": 3
    }
  ],
  cando: {
    1: ["I can name the core objects a GRC platform manages.", "I can define KRI, risk register and control library."],
    2: ["I can describe the end-to-end application risk workflow and its design decisions.", "I can explain conditional routing and risk scoring models."],
    3: ["I can write user stories and acceptance criteria for a GRC workflow change.", "I can spot questionnaire bloat and redesign for decision value."],
    4: ["I can own a GRC product roadmap balancing stakeholders, evidence and usability.", "I can define product metrics that show governance is working and fast."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d14-1a",
      "lv": 1,
      "q": "What is a KRI (key risk indicator)?",
      "opts": [
        "A sales performance target",
        "A metric that signals rising risk, reported to leadership",
        "A single entry in the risk register",
        "The result of a control test"
      ],
      "a": 1,
      "term": "KRI",
      "def": "Key risk indicator: a metric that signals rising risk, reported to leadership.",
      "sec": 1,
      "card": "KRI",
      "why": "KPIs track performance; KRIs give early warning that risk is growing.",
      "twin": {
        "q": "Leadership's dashboard shows \"AI apps without completed scoping: 18%, up from 9%\" as an early warning. What kind of measure is that?",
        "opts": [
          "A sales target",
          "A control description",
          "An audit opinion",
          "An indicator that risk is rising"
        ],
        "a": 3,
        "why": "An early-warning metric for growing risk is a key risk indicator."
      }
    },
    {
      "id": "d14-1b",
      "lv": 1,
      "q": "What is conditional routing in an intake workflow?",
      "opts": [
        "Specific answers automatically trigger specific reviews",
        "Assigning reviewers at random",
        "Sending requests around by email",
        "Skipping reviews for urgent requests"
      ],
      "a": 0,
      "term": "Conditional routing",
      "def": "Workflow rules where specific answers automatically trigger specific reviews.",
      "sec": 1,
      "card": "Conditional routing",
      "why": "For example, an answer saying the AI can take actions routes the request to Cyber AI testing, with no manual triage.",
      "twin": {
        "q": "On an intake form, answering \"Yes\" to \"Can the AI change records or send messages?\" automatically sends the request to Cyber's AI testing team. What is that feature?",
        "opts": [
          "Random reviewer assignment",
          "Answers automatically triggering the right review",
          "An email reminder",
          "A reporting dashboard"
        ],
        "a": 1,
        "why": "Answers that trigger the right review automatically are conditional routing."
      }
    },
    {
      "id": "d14-1c",
      "lv": 1,
      "q": "In a GRC platform, what is a control library?",
      "opts": [
        "A list of software licenses",
        "The company's policy documents",
        "A catalog of controls that risks are mapped to",
        "A shelf of published standards"
      ],
      "a": 2,
      "term": "Control library",
      "def": "A catalog of controls that risks map to, with their tests and evidence.",
      "sec": 0,
      "card": "Control library",
      "why": "Risks live in the risk register; controls live in the control library. The links between them are where the value is."
    },
    {
      "id": "d14-1d",
      "lv": 1,
      "q": "What is questionnaire bloat?",
      "opts": [
        "Questionnaires with very large file sizes",
        "Questionnaires with too few questions",
        "Sending questionnaires to too many vendors",
        "Questionnaires growing with questions that don't drive any decision, costing submitter time and data quality"
      ],
      "a": 3,
      "term": "Questionnaire bloat",
      "def": "Questionnaires growing with questions that don't drive decisions, costing time and data quality.",
      "sec": 2,
      "card": "Questionnaire bloat",
      "why": "Every question has a cost. Questions that don't change routing, scoring or a decision should go."
    },
    {
      "id": "d14-2a",
      "lv": 2,
      "q": "Why is most of a GRC platform's value in the relationships between its objects?",
      "opts": [
        "Linking vendors, apps, risks, controls and evidence gives the traceability that reporting and audit depend on",
        "Relationships make the interface look better",
        "More objects cost more",
        "Relationships replace the need for controls"
      ],
      "a": 0,
      "term": "GRC",
      "def": "Governance, risk and compliance: the platforms and practices for managing them as one system.",
      "sec": 0,
      "card": "GRC",
      "why": "\"This vendor, these apps, these risks, these controls, this evidence\" is a chain an auditor can follow. Isolated records can't give that."
    },
    {
      "id": "d14-2b",
      "lv": 2,
      "q": "Why is \"what decision does this answer drive?\" a good test for an intake question?",
      "opts": [
        "It always makes forms shorter",
        "Regulators require it",
        "Questions should earn their place by changing routing, scoring or a decision; otherwise they cost time and lower data quality",
        "It removes every optional question"
      ],
      "a": 2,
      "term": "Questionnaire bloat",
      "def": "Questionnaires growing with questions that don't drive decisions, costing time and data quality.",
      "sec": 2,
      "card": "Questionnaire bloat",
      "why": "A question that changes nothing still costs submitter time, and tired submitters answer the important questions worse."
    },
    {
      "id": "d14-2c",
      "lv": 2,
      "q": "Why should Fraud/Risk and Cyber share one AI classification?",
      "opts": [
        "To save on licenses",
        "Competing definitions cause gaps and duplicate reviews; one shared taxonomy keeps routing and reporting consistent",
        "Because Cyber owns all definitions",
        "Taxonomies are optional anyway"
      ],
      "a": 1,
      "term": "Shared AI taxonomy",
      "def": "One AI classification owned jointly by the functions that route and report on AI.",
      "sec": 2,
      "why": "If one team's \"embedded AI\" is another's \"no AI\", requests fall between them. A shared taxonomy closes that gap."
    },
    {
      "id": "d14-2d",
      "lv": 2,
      "q": "Why is the submitter rework rate a useful metric for a GRC product?",
      "opts": [
        "It measures reviewer speed",
        "It counts vendors",
        "It shows budget spend",
        "A high rate signals unclear questions that submitters answer wrongly or incompletely"
      ],
      "a": 3,
      "term": "GRC product metrics",
      "def": "Cycle time by tier, scoping completion, change-triggered reassessments, overdue items, linked evidence and rework rate.",
      "sec": 3,
      "why": "Rework means the form didn't get a good answer the first time, usually because the question wasn't clear."
    },
    {
      "id": "d14-3a",
      "lv": 3,
      "q": "Cyber's AI testing results live in its own tool, outside the GRC platform. What's the key design need?",
      "opts": [
        "Move Cyber's work into the GRC platform immediately",
        "A reliable link from the risk record to Cyber's test outcome and evidence",
        "Ignore testing results in the risk record",
        "Copy Cyber's whole framework into the platform"
      ],
      "a": 1,
      "term": "Integration (GRC)",
      "def": "Linking the GRC platform to procurement, the CMDB, ticketing and other teams' tools, so evidence connects to the risk record.",
      "sec": 1,
      "why": "Linking preserves Cyber's ownership of its process while giving the risk record its evidence. Forced migration and duplication both create friction."
    },
    {
      "id": "d14-3b",
      "lv": 3,
      "q": "Which is the strongest user story for capturing AI grounding scope at intake?",
      "opts": [
        "Add a grounding field to the form",
        "Make intake better for AI",
        "As a developer, I want a new database table",
        "As a risk analyst, I need AI grounding scope captured at intake so I can route to Cyber testing, with acceptance criteria tied to evidence"
      ],
      "a": 3,
      "term": "User story (GRC)",
      "def": "A backlog item written in the user's language: who needs what, and why, with testable acceptance criteria.",
      "sec": 2,
      "why": "It names the user, the need and the purpose, and its acceptance criteria can be tested against evidence."
    },
    {
      "id": "d14-3c",
      "lv": 3,
      "q": "A business team asks to launch an AI feature before its review finishes. How should the GRC platform handle it?",
      "opts": [
        "As a tracked exception, with an owner, compensating controls and an expiry date",
        "Approve it informally by email",
        "Reject every waiver request",
        "Let it launch with no record"
      ],
      "a": 0,
      "term": "Exception / waiver",
      "def": "An approved, time-limited departure from a requirement, with an owner, compensating controls and an expiry date.",
      "sec": 0,
      "card": "Exception / waiver",
      "why": "Exceptions happen. Tracking them with owners and expiry dates stops temporary from becoming permanent."
    },
    {
      "id": "d14-3d",
      "lv": 3,
      "q": "Three different people have tweaked the risk scoring model this quarter, and the tier counts keep shifting. What's missing?",
      "opts": [
        "More scoring weights",
        "A new GRC platform",
        "Ownership and change control: a named owner who approves scoring changes, with versioned rules",
        "Fewer tiers"
      ],
      "a": 2,
      "term": "Risk scoring model",
      "def": "The rules that turn intake answers into an inherent risk score and a tier.",
      "sec": 1,
      "card": "Risk scoring model",
      "why": "The scoring model decides review depth for everything. Changes need an owner, approval and version history, like any other control."
    }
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
