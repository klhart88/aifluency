// D06 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "robotics", code: "D06", phase: "B", title: "Intelligent Automation & Robotics",
  roles: ["sm", "cy"], nist: ["MAP", "MANAGE"],
  why: "Your team sits at the point where RPA, AI and agentic automation meet. Knowing when each fits, and how bot governance carries over to agents, is a differentiator.",
  primer: [
    { h: "Three generations of automation", body: `
<div class="tbl"><table><thead><tr><th></th><th>RPA</th><th>Intelligent automation</th><th>Agentic automation</th></tr></thead><tbody>
<tr><td>How it works</td><td>Scripted steps, often through the UI</td><td>RPA or workflow plus AI for documents, classification and extraction</td><td>A model plans and acts with tools toward a goal</td></tr>
<tr><td>Handles</td><td>Structured, stable, rule-based tasks</td><td>Semi-structured inputs such as invoices and forms</td><td>Ambiguous, variable, judgment-heavy tasks</td></tr>
<tr><td>Predictability</td><td>High</td><td>High, with confidence thresholds</td><td>Lower</td></tr>
<tr><td>Typical failure</td><td>Breaks when screens change</td><td>Low-confidence extraction</td><td>Plausible but wrong actions; manipulation</td></tr>
</tbody></table></div>
<p>The mature position is not "agents replace RPA". Use the least autonomous approach that handles the variability. Many "agent" use cases are better served by intelligent document processing (IDP) plus a deterministic workflow.</p>` },
    { h: "Bot governance carries forward", body: `
<p>Robotics teams already have disciplines that agent programs often lack:</p>
<ul>
<li><b>Bot inventory</b> with business owner, process, systems touched and credentials.</li>
<li><b>Credential vaulting</b> and dedicated bot identities.</li>
<li><b>Segregation of duties</b>: a bot that can both create and approve a vendor payment breaks SoD just as a person would.</li>
<li><b>Change control</b> and regression testing when target applications change.</li>
<li><b>Exception queues</b> where humans handle what the bot can't.</li>
<li><b>Attended vs. unattended</b>: running on a user's desktop with them present vs. on a server alone.</li>
</ul>
<p>Each maps directly to agents. An agent is an unattended bot whose script is written at run time, so the same controls apply, plus defenses against manipulation.</p>` },
    { h: "Process discovery", body: `<p><b>Process mining</b> reconstructs how processes really run from system event logs. <b>Task mining</b> observes desktop activity. Both help pick automation candidates and set baselines for value measurement.</p>` },
    { h: "Physical robotics and embodied AI", body: `
<p>If your remit touches physical robots: AI increasingly drives perception (vision models) and planning in industrial and collaborative robots (<b>cobots</b>). Risk becomes cyber-physical, where a compromised or wrong model can cause physical harm. Safety standards such as ISO 10218 (industrial robot safety) and ISO/TS 15066 (collaborative robots) apply alongside AI governance. Under the EU AI Act, AI that serves as a safety component in regulated products falls in the product-linked high-risk category.</p>` }
  ],
  // "In practice" scene (v2 template).
  scene: {
    "title": "Create and approve",
    "product": "APFlow",
    "idle": "APFlow: accounts payable automation",
    "intro": "APFlow is the bot that processes supplier invoices for accounts payable. It breaks whenever the supplier portal changes. Today's design review is about replacing it. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "jen",
        "name": "Jen",
        "role": "Accounts payable manager",
        "tone": "c1"
      },
      {
        "id": "marco",
        "name": "Marco",
        "role": "Robotics lead",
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
        "who": "marco",
        "say": "I want to replace the brittle bot with an AI agent that does the whole job: reads invoices, sets up new suppliers and pays them.",
        "action": {
          "aid": "design",
          "label": "Show the agent design",
          "note": true,
          "a": "APFlow agent. Identity: svc-apflow (one account). Rights: create suppliers, edit bank details, approve and release payments up to $50,000. Human review: none planned."
        }
      },
      {
        "who": "jen",
        "say": "That would clear our backlog in a week."
      },
      {
        "who": "you",
        "think": "One account that can create a supplier, change its bank details and pay it. Who checks that?"
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Is this RPA, intelligent automation or an agent?",
            "note": "Names the type of automation.",
            "outcome": "Your L1 question named the type of automation, but not the control gap. One identity could change bank details and release payments with no second check.",
            "branch": [
              {
                "who": "marco",
                "say": "An agent. That's the point: no more brittle scripts."
              },
              {
                "who": "jen",
                "say": "Great, let's build it."
              },
              {
                "cap": "Three months after go-live, an email that appears to come from a supplier asks to update its bank details.",
                "action": {
                  "aid": "fraud",
                  "label": "Show the fraud report",
                  "note": true,
                  "a": "Fraud report: APFlow updated a supplier's bank details from a spoofed email and released $46,800 to the new account. No second person reviewed the change or the payment."
                }
              },
              {
                "who": "jen",
                "say": "One account did all of it, and nobody saw a thing."
              }
            ]
          },
          {
            "lv": 2,
            "q": "Does this need an agent at all, or could IDP read the invoices and a fixed workflow do the rest?",
            "note": "Picks the least autonomous approach that fits.",
            "outcome": "Your L2 question picked the right design: IDP plus a workflow. But it still ran under one identity that could create and pay suppliers, so the control gap remained.",
            "branch": [
              {
                "who": "marco",
                "say": "Fair point. The invoices vary, but the steps don't. IDP plus a workflow would do it."
              },
              {
                "cap": "The team builds IDP plus a workflow, which is far more predictable. It still runs under one account that can create suppliers and approve payments."
              },
              {
                "cap": "At the next internal audit, the auditors look at what APFlow's account can do.",
                "action": {
                  "aid": "audit",
                  "label": "Show the audit finding",
                  "note": true,
                  "a": "Audit finding: svc-apflow can create suppliers, change bank details and approve payments. Segregation of duties is not enforced. Rated high."
                }
              },
              {
                "who": "jen",
                "say": "Right design, same old control gap."
              }
            ]
          },
          {
            "lv": 3,
            "q": "Can we split it so no single identity can both create a supplier and approve its payment, and put it in the bot inventory with an owner, a vaulted credential and an exception queue?",
            "note": "Carries proven bot governance over to the new design.",
            "outcome": "Your L3 question carried proven bot governance into the new design: separated duties, an owner, a vaulted credential and an exception queue.",
            "branch": [
              {
                "who": "marco",
                "say": "We can. One identity prepares payments, a separate step approves them, and bank-detail changes go to Jen's team to verify."
              },
              {
                "who": "jen",
                "say": "And anything the AI isn't sure about?"
              },
              {
                "who": "you",
                "say": "It lands in the exception queue for your team, and APFlow gets a named owner in the bot inventory."
              },
              {
                "who": "marco",
                "say": "And we'll use IDP plus a workflow rather than a free-roaming agent. Less to go wrong.",
                "action": {
                  "aid": "v2",
                  "label": "Show the revised design",
                  "note": true,
                  "a": "APFlow v2. IDP reads invoices; a fixed workflow prepares payments. svc-apflow-prep can create drafts only. AP staff approve anything over $5,000. Bank-detail changes verified by phone. Owner: J. Rivera. Credential vaulted. Exceptions go to the AP queue."
                }
              },
              {
                "who": "jen",
                "say": "Faster than today, and nobody can pay themselves."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "Bot governance carries forward: an agent is an unattended bot whose script is written at run time. Use the least autonomous approach that fits, and never let one identity both create and approve.",
        "terms": [
          "Segregation of duties (SoD)",
          "IDP",
          "Exception queue"
        ],
        "sec": 1
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "Someone proposes \"an agent\" for a process",
      "q": "Is this RPA, intelligent automation or agentic, and which one does it need?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "A bot or agent is mentioned",
      "q": "Is it in the bot inventory, with a named owner?",
      "sec": 1
    },
    {
      "lv": 1,
      "when": "A process involves messy documents",
      "q": "Could IDP read these, so the rest stays a fixed workflow?",
      "sec": 0
    },
    {
      "lv": 2,
      "when": "A process is a candidate for an agent",
      "q": "What variability does it really have: judgment, or just extraction?",
      "sec": 0
    },
    {
      "lv": 2,
      "when": "A bot or agent touches payments or approvals",
      "q": "Does it break segregation of duties?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "An automation is about to go live",
      "q": "What lands in the exception queue, and who works it?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "An application that bots use is changing",
      "q": "What's our change control and regression testing for every bot and agent that uses it?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "An agent is replacing a bot",
      "q": "Which bot controls carry over (inventory, vaulted credential, SoD, exceptions), and what do we add against manipulation?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "We're picking processes to automate",
      "q": "Have we used process mining to see how it really runs, and set a baseline for value?",
      "sec": 2
    },
    {
      "lv": 3,
      "when": "AI will guide a physical robot",
      "q": "Which robot safety standards apply alongside our AI governance?",
      "sec": 3
    }
  ],
  cando: {
    1: ["I can distinguish RPA, intelligent automation and agentic automation.", "I can define attended vs. unattended bots and IDP."],
    2: ["I can explain which kinds of process fit each approach.", "I can explain how bot governance controls map to agents."],
    3: ["I can challenge a proposal to replace a bot with an agent when a workflow suffices.", "I can spot SoD and credential issues in an automation design."],
    4: ["I can define a unified governance model for bots and agents.", "I can build an automation portfolio strategy across RPA, IDP and agents."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d06-1a",
      "lv": 1,
      "q": "What is RPA (robotic process automation)?",
      "opts": [
        "Physical robots working on a factory floor",
        "AI that plans its own steps toward a goal",
        "Scripted software bots that follow fixed steps, often by clicking through the user interface",
        "Software that maps how processes run from event logs"
      ],
      "a": 2,
      "term": "RPA",
      "def": "Robotic process automation: scripted software bots that follow fixed steps, often through the user interface.",
      "sec": 0,
      "card": "RPA",
      "why": "Despite the name, RPA bots are software. The last option is process mining, and the second describes agentic automation.",
      "twin": {
        "q": "Every night a piece of software logs into the finance system, copies figures into a spreadsheet and emails it, clicking through the same screens in the same order each time. What is it?",
        "opts": [
          "An AI agent deciding what to do next",
          "A scripted software bot repeating fixed steps",
          "A physical robot",
          "A person working the night shift"
        ],
        "a": 1,
        "why": "Repeating the same fixed steps through the screens is classic RPA."
      }
    },
    {
      "id": "d06-1b",
      "lv": 1,
      "q": "What is IDP (intelligent document processing)?",
      "opts": [
        "AI that reads semi-structured documents such as invoices and forms, and extracts and classifies their information",
        "An identity provider used for single sign-on",
        "A system for storing and versioning documents",
        "A managed printing service"
      ],
      "a": 0,
      "term": "IDP",
      "def": "Intelligent document processing: AI that extracts and classifies data from semi-structured documents.",
      "sec": 0,
      "card": "IDP",
      "why": "Don't confuse IDP with an IdP (identity provider). IDP is the \"intelligent\" part of intelligent automation.",
      "twin": {
        "q": "A tool reads thousands of invoices in different layouts, pulls out the supplier, amount and due date, and flags the ones it's unsure about. What is it doing?",
        "opts": [
          "Signing users in to the finance system",
          "Storing documents for later",
          "Using AI to read documents and pull out their data",
          "Turning paper into images only"
        ],
        "a": 2,
        "why": "Reading varied documents and extracting their data is what IDP does."
      }
    },
    {
      "id": "d06-1c",
      "lv": 1,
      "q": "What is an exception queue in automation?",
      "opts": [
        "A list of errors in the bot's code",
        "A queue of bots waiting their turn to run",
        "Approved exceptions to company policy",
        "Where cases the bot or agent can't handle go, for a person to work"
      ],
      "a": 3,
      "term": "Exception queue",
      "def": "Where cases an automation can't handle are routed for a person to resolve.",
      "sec": 1,
      "card": "Exception queue",
      "why": "Every automation has cases it can't handle. The exception queue is the designed path to a human, and it needs an owner."
    },
    {
      "id": "d06-1d",
      "lv": 1,
      "q": "What is an unattended bot?",
      "opts": [
        "A bot that runs on a server by itself, with no person present",
        "A bot with no named owner",
        "A bot that has stopped working",
        "A bot that can only read data"
      ],
      "a": 0,
      "term": "Unattended bot",
      "def": "A bot that runs alone on a server, with no person present.",
      "sec": 1,
      "card": "Unattended bot",
      "why": "Attended bots run on someone's desktop while they're there. Unattended bots act alone, which is why they need their own controlled identity."
    },
    {
      "id": "d06-2a",
      "lv": 2,
      "q": "Why is \"use the least autonomous approach that handles the variability\" good advice?",
      "opts": [
        "Autonomy is always bad",
        "More autonomy means less predictability, so if IDP plus a workflow can handle the variation, it's easier to test and control than an agent",
        "Agents are always more expensive",
        "RPA is the newest approach"
      ],
      "a": 1,
      "term": "IDP",
      "def": "Intelligent document processing: AI that extracts and classifies data from semi-structured documents.",
      "sec": 0,
      "card": "IDP",
      "why": "Match the tool to the variability. Many \"agent\" use cases only need messy documents read; the steps themselves are fixed."
    },
    {
      "id": "d06-2b",
      "lv": 2,
      "q": "Why does a bot that can both create a supplier and approve its payment break segregation of duties?",
      "opts": [
        "Bots aren't allowed to make payments",
        "It runs faster than a person",
        "Segregation of duties only applies to people",
        "One identity controls both steps, so nothing independent checks the payment, exactly as if one person did both"
      ],
      "a": 3,
      "term": "Segregation of duties (SoD)",
      "def": "No single person or identity should control every step of a sensitive process, such as creating and paying a supplier.",
      "sec": 1,
      "card": "Segregation of duties (SoD)",
      "why": "SoD is about identities and steps, not whether the actor is human. A bot holding both rights breaks it just as a person would."
    },
    {
      "id": "d06-2c",
      "lv": 2,
      "q": "How is an AI agent like an unattended bot, and how is it different?",
      "opts": [
        "Both act alone under their own credentials, so the same controls apply; but an agent writes its script at run time, so it also needs defenses against manipulation",
        "They're identical",
        "Agents always need a person present",
        "Bots can't use credentials"
      ],
      "a": 0,
      "term": "Unattended bot",
      "def": "A bot that runs alone on a server, with no person present.",
      "sec": 1,
      "card": "Unattended bot",
      "why": "Bot governance carries straight over to agents. What's new is that an agent decides its steps as it goes, so it can also be talked into the wrong ones."
    },
    {
      "id": "d06-2d",
      "lv": 2,
      "q": "What's the difference between process mining and task mining?",
      "opts": [
        "They're two names for the same thing",
        "Task mining is for robots; process mining is for people",
        "Process mining rebuilds how a process really runs from system event logs; task mining observes activity on people's desktops",
        "Process mining searches documents for keywords"
      ],
      "a": 2,
      "term": "Process mining",
      "def": "Reconstructing how a process really runs from system event logs.",
      "sec": 2,
      "card": "Process mining",
      "why": "Both help pick automation candidates and set a baseline for measuring value. They differ in where the evidence comes from."
    },
    {
      "id": "d06-3a",
      "lv": 3,
      "q": "An invoice bot breaks every time the supplier portal changes, and the robotics team wants to replace it with an \"AI agent\". Invoice layouts vary, but the processing steps never change. What should they evaluate first?",
      "opts": [
        "An agent, because it's the newest approach",
        "IDP to read the varied invoices, plus a deterministic workflow for the fixed steps",
        "Keep patching the existing bot",
        "Hire more staff to process invoices"
      ],
      "a": 1,
      "term": "IDP",
      "def": "Intelligent document processing: AI that extracts and classifies data from semi-structured documents.",
      "sec": 0,
      "card": "IDP",
      "why": "The variability is in the documents, not the steps. IDP handles the documents, and a fixed workflow keeps everything else predictable and testable."
    },
    {
      "id": "d06-3b",
      "lv": 3,
      "q": "An agent will onboard new suppliers and pay their first invoices. It runs under one account with rights to create suppliers and approve payments. What's the key control gap?",
      "opts": [
        "Its model is too small",
        "It needs a friendlier interface",
        "It should only run during business hours",
        "Segregation of duties: split creating and approving across separate identities, or require human approval for payments"
      ],
      "a": 3,
      "term": "Segregation of duties (SoD)",
      "def": "No single person or identity should control every step of a sensitive process.",
      "sec": 1,
      "card": "Segregation of duties (SoD)",
      "why": "One identity that can create a supplier and pay it is a fraud path, whether a person or an agent holds it."
    },
    {
      "id": "d06-3c",
      "lv": 3,
      "q": "Audit asks for a list of every bot and agent, with owners, the systems they touch and their credentials. The bots are in an inventory, but the new AI agents aren't. What's the fix?",
      "opts": [
        "Add the agents to the same inventory, with owners, systems touched, vaulted credentials and change control",
        "Agents don't need an inventory",
        "Start a separate AI list sometime later",
        "Tell audit the agents are experimental"
      ],
      "a": 0,
      "term": "Bot inventory",
      "def": "A register of every bot and agent, with its business owner, process, systems touched and credentials.",
      "sec": 1,
      "card": "Bot inventory",
      "why": "An agent is an unattended bot whose script is written at run time. It belongs in the same inventory, under the same controls."
    },
    {
      "id": "d06-3d",
      "lv": 3,
      "q": "An AI vision model will guide a collaborative robot working alongside people in a warehouse. What changes about the risk?",
      "opts": [
        "Nothing: it's just another AI model",
        "It's lower risk because it's physical",
        "Risk becomes cyber-physical: a wrong or compromised model can cause physical harm, so robot safety standards apply alongside AI governance",
        "Only the cost changes"
      ],
      "a": 2,
      "term": "Cobot",
      "def": "A collaborative robot designed to work alongside people.",
      "sec": 3,
      "card": "Cobot",
      "why": "When a model drives a physical machine, errors can injure people. Standards such as ISO 10218 and ISO/TS 15066 apply on top of AI governance."
    }
  ],
  scenarios: [
    { title: "Replace the brittle bot", setup: "An accounts-payable RPA bot breaks every time the ERP screens change. A vendor proposes replacing it with an AI agent that \"figures out the screens itself\".", ask: "How do you evaluate the proposal?", points: [
      "Diagnose the brittleness: it's UI dependence, not judgment. Could an API or integration replace screen scraping?",
      "AP is SOX-relevant: determinism, audit trail and SoD matter more than flexibility.",
      "An agent navigating the UI adds unpredictability and new failure modes (wrong field, wrong vendor).",
      "If AI is used, constrain it: confidence thresholds, human approval on payments, a regression eval set.",
      "Bot identity, vaulted credentials and change control still apply.",
      "Compare total cost: maintenance of current bot vs. agent run cost plus added controls."
    ] }
  ],
  pitches: [
    { claim: "Agentic automation makes RPA obsolete; our agents adapt to any process automatically.", translate: "An LLM-driven automation layer, flexible but less predictable than scripted bots.", missing: ["How are actions constrained and approved in financially material processes?", "What evidence trail does it produce for auditors?", "How does it behave when confidence is low?", "What does it cost per transaction vs. current bots?"] }
  ],
  terms: [
    { t: "RPA", d: "Robotic process automation: software bots that execute scripted, rule-based steps, often through user interfaces." },
    { t: "IDP", d: "Intelligent document processing: AI-based extraction and classification of documents." },
    { t: "Attended bot", d: "A bot that runs on a user's desktop, triggered by and alongside the user." },
    { t: "Unattended bot", d: "A bot that runs on its own on a server, on a schedule or trigger." },
    { t: "Process mining", d: "Analyzing system event logs to reconstruct how processes actually run." },
    { t: "Exception queue", d: "Where items an automation can't handle are routed for human processing." },
    { t: "Cobot", d: "A collaborative robot designed to work safely alongside people." },
    { t: "Segregation of duties (SoD)", d: "Splitting conflicting tasks so no single identity, human or bot, controls a whole sensitive process." },
    { t: "Bot inventory", d: "A register of every bot and agent, with its business owner, process, systems touched and credentials." }
  ],
  refs: []
});
