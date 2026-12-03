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
  // "In practice" scene (v2 template).
  scene: {
    "title": "Two intakes",
    "product": "Overlap map",
    "idle": "Overlap map: AI intake",
    "intro": "Cyber's AI governance team and your Fraud & Risk team have both started building AI intake questions. Leadership has asked you to sort it out. Today is your first meeting with Cyber's AI governance product owner. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "hugo",
        "name": "Hugo",
        "role": "Head of Fraud & Risk",
        "tone": "c1"
      },
      {
        "id": "diane",
        "name": "Diane",
        "role": "Cyber AI governance PO",
        "tone": "c2"
      },
      {
        "id": "you",
        "name": "You",
        "role": "Risk & GRC lead",
        "tone": "c3"
      }
    ],
    "beats": [
      {
        "intro": true
      },
      {
        "who": "diane",
        "say": "Cyber owns technical AI governance. Your intake questions overlap with ours. Honestly, it feels like you're building a parallel process."
      },
      {
        "who": "hugo",
        "say": "Our onboarding already catches every app. AI scoping belongs there.",
        "action": {
          "aid": "overlap",
          "label": "Open the overlap map",
          "note": true,
          "a": "Overlap map: Fraud/Risk intake asks 14 AI questions; Cyber's AI review asks 22. 9 overlap. Neither defines who accepts residual risk. Last quarter, 3 apps were reviewed twice and 5 were reviewed by neither team."
        }
      },
      {
        "who": "you",
        "think": "Nobody actually disagrees about the goal. Nobody's written down who decides."
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Which team owns AI intake?",
            "note": "Asks for a single owner.",
            "outcome": "Your L1 question framed ownership as win or lose. The escalation picked a winner, the relationship suffered, and embedded AI from onboarding stopped reaching Cyber.",
            "branch": [
              {
                "who": "diane",
                "say": "Cyber, for anything involving AI."
              },
              {
                "who": "hugo",
                "say": "Fraud & Risk. It's onboarding, and onboarding is ours."
              },
              {
                "cap": "Neither side moves, so the question goes to the CIO, who decides by decree. A quarter later, the results are in.",
                "action": {
                  "aid": "esc",
                  "label": "Show the quarter's results",
                  "note": true,
                  "a": "Decision: Cyber owns AI intake; Fraud & Risk is removed from it. Next quarter: 4 vendor apps with embedded AI were missed, because onboarding no longer flagged them for Cyber. Relationship between the teams: strained."
                }
              },
              {
                "who": "hugo",
                "say": "Nobody won anything, and the gaps got worse."
              }
            ]
          },
          {
            "lv": 2,
            "q": "What does each of us need from AI intake to do our job?",
            "note": "Leads with their problem, not your role.",
            "outcome": "Your L2 question built goodwill and a shared question set. But nobody wrote down who decides and who accepts risk, so high-risk decisions stalled.",
            "branch": [
              {
                "who": "diane",
                "say": "Technical detail on autonomy, grounding and models, so we can test."
              },
              {
                "who": "hugo",
                "say": "One intake for business submitters, so they don't fill in two forms."
              },
              {
                "cap": "The teams agree a shared question set. Goodwill improves, but nobody writes down who decides what.",
                "action": {
                  "aid": "next",
                  "label": "Show the next quarter",
                  "note": true,
                  "a": "Next quarter: shared question set in use. Still undefined: who accepts residual risk. 2 high-risk apps waited six weeks for a decision while each team assumed the other would sign."
                }
              },
              {
                "who": "diane",
                "say": "We agree on the questions, not on who decides."
              }
            ]
          },
          {
            "lv": 3,
            "q": "Can we keep Cyber's ownership of technical AI governance, run one intake that routes to Cyber, write a RACI for who recommends, decides and accepts risk, and pilot it on the next five apps?",
            "note": "Preserves ownership, clarifies decision rights, and asks for a small next step.",
            "outcome": "Your L3 question preserved Cyber's ownership, made decision rights explicit, and asked for a small pilot, turning a turf dispute into a joint proposal.",
            "branch": [
              {
                "who": "diane",
                "say": "If Cyber keeps testing and technical sign-off, I can support one intake."
              },
              {
                "who": "you",
                "say": "Then let's draft it together now.",
                "action": {
                  "aid": "raci",
                  "label": "Show the draft RACI",
                  "note": true,
                  "a": "Draft RACI. Intake and business risk scoring: Fraud & Risk (responsible). Technical AI testing and sign-off: Cyber (responsible and accountable). Residual risk acceptance: business owner (accountable). Legal: consulted. Internal Audit: informed; provides assurance. Pilot: next 5 apps, reviewed after 30 days."
                }
              },
              {
                "who": "hugo",
                "say": "One form for submitters, and everything routes where it should."
              },
              {
                "who": "you",
                "say": "And we take it to leadership together, as one joint proposal."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "Most AI governance friction is unclear decision rights, not disagreement. Lead with the other side's problem, preserve their ownership, write down who recommends, decides and accepts risk, and ask for a small, specific next step.",
        "terms": [
          "RACI",
          "Influence without authority",
          "Hub-and-spoke"
        ],
        "sec": 1
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "A governance dispute starts",
      "q": "Who decides, who accepts the risk, and is that written down?",
      "sec": 1
    },
    {
      "lv": 1,
      "when": "The org chart shows a central AI team",
      "q": "Which operating model are we actually running, whatever the chart says?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "Training is being planned",
      "q": "What literacy does each audience need?",
      "sec": 2
    },
    {
      "lv": 2,
      "when": "You need another team's support",
      "q": "What does this stakeholder need to be true to say yes?",
      "sec": 3
    },
    {
      "lv": 2,
      "when": "Two teams claim the same process",
      "q": "Can we write a RACI: who recommends, decides, accepts risk, is consulted, is informed?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "AI is now drafting the work",
      "q": "How do the human roles change: reviewing, judging, handling exceptions?",
      "sec": 2
    },
    {
      "lv": 3,
      "when": "You're preparing for the executive committee",
      "q": "What decision am I asking leadership to make?",
      "sec": 4
    },
    {
      "lv": 3,
      "when": "You're presenting findings",
      "q": "Have I clearly separated facts from hypotheses?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "You're looking for a mandate",
      "q": "What's the smallest specific next step I can ask for?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "AI delivery is spreading to business units",
      "q": "Which parts of governance must stay central: taxonomy, inventory, risk method?",
      "sec": 0
    }
  ],
  cando: {
    1: ["I can describe CoE, hub-and-spoke and federated models.", "I can explain why AI literacy is tiered by audience."],
    2: ["I can explain how unclear decision rights create governance friction.", "I can describe the main causes of failed AI adoption."],
    3: ["I can draft a RACI for an AI governance lifecycle and spot overlaps.", "I can tailor an AI risk message for an executive audience."],
    4: ["I can design an AI operating model and literacy program for an enterprise.", "I can lead cross-functional alignment between Cyber, Risk, Audit and the business."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d16-1a",
      "lv": 1,
      "q": "What is a RACI?",
      "opts": [
        "A risk scoring model",
        "A chart of who is Responsible, Accountable, Consulted and Informed for each decision or task",
        "A way of evaluating AI models",
        "A project budget template"
      ],
      "a": 1,
      "term": "RACI",
      "def": "A chart of who is Responsible, Accountable, Consulted and Informed for each decision or task.",
      "sec": 1,
      "card": "RACI",
      "why": "A RACI turns \"who decides?\" from an argument into a document.",
      "twin": {
        "q": "A one-page grid lists each AI governance decision and, for each one, who does the work, who signs off, who gives input, and who just needs to know. What is it?",
        "opts": [
          "An organization chart",
          "A responsibility chart for decisions",
          "A budget",
          "A risk register"
        ],
        "a": 1,
        "why": "A grid of who does, signs off, advises and is told, per decision, is a RACI."
      }
    },
    {
      "id": "d16-1b",
      "lv": 1,
      "q": "What is a hub-and-spoke operating model for AI?",
      "opts": [
        "One central team builds and governs everything",
        "Business units lead, with light central standards",
        "A central hub sets standards, platforms and governance, and spokes in the business units deliver",
        "AI is outsourced to a single vendor"
      ],
      "a": 2,
      "term": "Hub-and-spoke",
      "def": "A central hub sets standards, platforms and governance; business-unit spokes deliver.",
      "sec": 0,
      "card": "Hub-and-spoke",
      "why": "The first option is a centralized CoE and the second is federated. Hub-and-spoke is the most common mature model.",
      "twin": {
        "q": "A central AI team owns the standards, the platform and governance, while teams inside each business unit build their own AI solutions on top. What's that model?",
        "opts": [
          "One central team doing everything",
          "Each unit doing whatever it wants",
          "A vendor running it all",
          "A central hub with delivery spokes"
        ],
        "a": 3,
        "why": "Central standards with delivery in the business units is hub-and-spoke."
      }
    },
    {
      "id": "d16-1c",
      "lv": 1,
      "q": "In workforce terms, what is AI literacy?",
      "opts": [
        "The knowledge each audience needs to use, build, govern or lead with AI safely and well",
        "The ability to code AI models",
        "Keeping up with AI news",
        "A certification for engineers only"
      ],
      "a": 0,
      "term": "AI literacy",
      "def": "The knowledge each audience needs to use, build, govern or lead with AI safely and effectively.",
      "sec": 2,
      "card": "AI literacy",
      "why": "Literacy differs by audience: safe use for everyone, evals and security for builders, risk and value for leaders."
    },
    {
      "id": "d16-1d",
      "lv": 1,
      "q": "What does an executive sponsor do for an AI program?",
      "opts": [
        "Writes the code",
        "Runs the help desk",
        "Approves every prompt",
        "Provides senior backing, removes blockers and is accountable for the program's outcomes"
      ],
      "a": 3,
      "term": "Executive sponsor",
      "def": "A senior leader who backs a program, removes blockers and is accountable for its outcomes.",
      "sec": 4,
      "card": "Executive sponsor",
      "why": "A sponsor gives a cross-functional program the authority it doesn't have on its own."
    },
    {
      "id": "d16-2a",
      "lv": 2,
      "q": "Why does governance usually stay centralized even when AI delivery spreads out to business units?",
      "opts": [
        "Central teams want control",
        "One taxonomy, one inventory and one risk method keep governance consistent while delivery scales out",
        "Federated governance is illegal",
        "Business units refuse to do governance"
      ],
      "a": 1,
      "term": "Federated model",
      "def": "Business units lead AI delivery, with light central standards.",
      "sec": 0,
      "card": "Federated model",
      "why": "Delivery can federate safely only if everyone classifies, records and assesses AI the same way."
    },
    {
      "id": "d16-2b",
      "lv": 2,
      "q": "Why is most AI governance friction about decision rights rather than real disagreement?",
      "opts": [
        "Teams usually agree on goals but haven't written down who recommends, decides and accepts risk, so work stalls or gets done twice",
        "People always disagree about AI",
        "Decision rights don't matter much",
        "Executives decide everything anyway"
      ],
      "a": 0,
      "term": "RACI",
      "def": "A chart of who is Responsible, Accountable, Consulted and Informed for each decision or task.",
      "sec": 1,
      "card": "RACI",
      "why": "When nobody knows who decides, people defer, duplicate or escalate. Writing it down removes most of the conflict."
    },
    {
      "id": "d16-2c",
      "lv": 2,
      "q": "Why does AI adoption fail more often because of people and process than technology?",
      "opts": [
        "The technology is already perfect",
        "Users are unwilling to learn",
        "Vendors move too slowly",
        "Unclear use cases, fear, no time to learn and broken incentives stop adoption even when the tool works"
      ],
      "a": 3,
      "term": "Adoption (AI)",
      "def": "Getting people to use AI well. It depends on clear use cases, time to learn, trust and aligned incentives.",
      "sec": 2,
      "why": "A working tool nobody has time or reason to use delivers nothing. Change management is the real work."
    },
    {
      "id": "d16-2d",
      "lv": 2,
      "q": "When AI drafts the work, why should organizations redesign roles, not just tasks?",
      "opts": [
        "To reduce headcount",
        "Roles never really change",
        "The human job shifts to reviewing, judging and handling exceptions, so people need training for that",
        "AI ends up doing everything"
      ],
      "a": 2,
      "term": "Role redesign",
      "def": "Reshaping jobs around what people do when AI drafts: reviewing, judging and handling exceptions.",
      "sec": 2,
      "why": "Reviewing AI output is a skill. Without training for it, review turns into rubber-stamping."
    },
    {
      "id": "d16-3a",
      "lv": 3,
      "q": "You need Cyber's support for a change to AI intake, but you have no authority over Cyber. What's the strongest opening?",
      "opts": [
        "Escalate to Cyber's leadership",
        "Lead with their problem: show how the change helps their technical governance, preserve their ownership, and propose a small pilot",
        "Build it without them",
        "Send a long email with every detail"
      ],
      "a": 1,
      "term": "Influence without authority",
      "def": "Getting cross-functional buy-in by leading with others' problems, preserving their ownership, and asking for small steps.",
      "sec": 3,
      "card": "Influence without authority",
      "why": "People support changes that solve their problems and respect their ownership. A small pilot is easier to say yes to than a mandate."
    },
    {
      "id": "d16-3b",
      "lv": 3,
      "q": "You have five minutes with the executive committee on AI governance. What's the best structure?",
      "opts": [
        "A short history of AI",
        "A technical deep dive on models",
        "A list of every AI tool in use",
        "Lead with the answer: where AI is used and delivering value, what could go wrong and how we'd know, who's accountable, then the decision you need"
      ],
      "a": 3,
      "term": "Executive communication",
      "def": "Lead with the answer, quantify, show the trade-off, and ask for a decision.",
      "sec": 4,
      "why": "Executives want value, risk and accountability, then a clear ask. Detail comes only if they ask for it."
    },
    {
      "id": "d16-3c",
      "lv": 3,
      "q": "A central AI Center of Excellence has a six-month backlog, and business units have started building AI on their own. Which operating-model change fits best?",
      "opts": [
        "Move to hub-and-spoke: keep standards, platforms and governance central, and let business-unit spokes deliver",
        "Ban AI work in the business units",
        "Disband the CoE",
        "Hire 50 more CoE staff"
      ],
      "a": 0,
      "term": "Hub-and-spoke",
      "def": "A central hub sets standards, platforms and governance; business-unit spokes deliver.",
      "sec": 0,
      "card": "Hub-and-spoke",
      "why": "The bottleneck is central delivery, not central governance. Hub-and-spoke keeps the governance and releases the delivery."
    },
    {
      "id": "d16-3d",
      "lv": 3,
      "q": "The company needs to show it has supported staff AI literacy. What's the best approach?",
      "opts": [
        "One two-hour course for everyone",
        "Training for engineers only",
        "Tiered literacy: safe use for everyone, evals and security for builders, risk and value for leaders, and deeper content for specialists",
        "Emailing everyone the policy"
      ],
      "a": 2,
      "term": "AI literacy",
      "def": "The knowledge each audience needs to use, build, govern or lead with AI safely and effectively.",
      "sec": 2,
      "card": "AI literacy",
      "why": "One course can't serve everyone. Tiered literacy matches what each audience actually does with AI."
    }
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
