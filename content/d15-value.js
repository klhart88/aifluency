// D15 content. Loaded after js/core.js, before js/app.js.
// ---------- Curriculum part 5: Lead + practice + applied track ----------
DOMAINS.push({
  id: "value", code: "D15", phase: "E", title: "Value, Economics & Portfolio",
  roles: ["sm", "cy", "gr"], nist: ["GOVERN", "MANAGE"],
  why: "Leaders get asked \"is this worth it?\" as often as \"is this safe?\". Fluency in AI economics lets governance be positioned as an enabler of value.",
  primer: [
    { h: "Choosing use cases", body: `
<p>Prioritize on <b>value × feasibility × risk</b>.</p>
<ul>
<li><b>Value</b>: a measurable business outcome (cycle time, cost, revenue, risk reduction), not "productivity" in general.</li>
<li><b>Feasibility</b>: data availability and quality, integration effort, eval-ability, user readiness.</li>
<li><b>Risk</b>: the tier, which sets control cost and time to approval.</li>
</ul>
<p>Write a <b>value hypothesis</b> up front: "If we do X, metric Y moves by Z within N months, measured by M."</p>` },
    { h: "The cost model", body: `
<ul>
<li><b>Usage</b>: tokens per task × tasks × price. Agents and reasoning models can use many times the tokens of a simple call.</li>
<li><b>Licenses</b>: per-seat copilots, often bought broadly and adopted narrowly.</li>
<li><b>Infrastructure</b>: vector stores, gateways, monitoring, hosting for self-run models.</li>
<li><b>People</b>: engineering, evaluation, SMEs, governance reviews.</li>
<li><b>Governance cost</b>: assessments, testing, monitoring. It scales with risk tier.</li>
</ul>
<p>Pilots are cheap; production is where costs appear. Ask for <b>cost per task at production volume</b>.</p>` },
    { h: "Build, buy or extend", body: `
<ul>
<li><b>Extend</b>: switch on AI in platforms you already own. Fastest, and you inherit the vendor's design.</li>
<li><b>Buy</b>: a point solution for a specific problem. Adds vendor risk and integration work.</li>
<li><b>Build</b>: on model APIs for differentiating or deeply integrated needs. Most control, most ownership burden.</li>
</ul>
<p>A <b>model portfolio</b> avoids lock-in: route simple tasks to small, cheap models and hard ones to frontier models, through an abstraction such as a gateway.</p>` },
    { h: "Measuring value honestly", body: `<p>Separate <b>usage metrics</b> (logins, prompts) from <b>outcome metrics</b> (cycle time, error rates, cost per case). Use baselines and, where possible, control groups. Self-reported time savings consistently overstate impact.</p>` },
    { h: "Governance as a value lever", body: `<p>Time to approval is itself a business metric. Tiered governance that moves low-risk use cases in days protects value and reduces shadow AI. This is a strong framing for an Audit/Risk product owner.</p>` }
  ],
  // "In practice" scene (v2 template).
  scene: {
    "title": "The copilot renewal",
    "product": "Copilot dashboard",
    "idle": "Copilot dashboard: annual renewal",
    "intro": "The company bought 5,000 AI copilot seats a year ago. The renewal is due in three weeks, and today is the renewal review. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "greg",
        "name": "Greg",
        "role": "IT director",
        "tone": "c1"
      },
      {
        "id": "amara",
        "name": "Amara",
        "role": "Finance business partner",
        "tone": "c2"
      },
      {
        "id": "you",
        "name": "You",
        "role": "AI governance & value",
        "tone": "c3"
      }
    ],
    "beats": [
      {
        "intro": true
      },
      {
        "who": "greg",
        "say": "Everyone loves it, and usage is through the roof. I want to renew all 5,000 seats. The vendor's offering a discount if we sign for three years.",
        "action": {
          "aid": "usage",
          "label": "Open the usage dashboard",
          "note": true,
          "a": "Copilot usage this year: 1.2 million prompts. Time saved (self-reported survey): 4.5 hours per user per week. Active users in the last 30 days: 1,650 of 5,000 seats."
        }
      },
      {
        "who": "amara",
        "say": "At $30 a seat a month, that's $1.8 million a year."
      },
      {
        "who": "you",
        "think": "1.2 million prompts. But what actually changed for the business?"
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "How many people actually use it?",
            "note": "Checks adoption.",
            "outcome": "Your L1 question right-sized the seats, but adoption isn't value. Six months on, nobody could say what the money bought.",
            "branch": [
              {
                "who": "greg",
                "say": "1,650 were active in the last month."
              },
              {
                "who": "amara",
                "say": "Then trim to 2,000 seats and renew for three years."
              },
              {
                "cap": "The renewal goes through at 2,000 seats. Six months later, the CFO asks a simple question.",
                "action": {
                  "aid": "cfo",
                  "label": "Show the CFO's question",
                  "note": true,
                  "a": "CFO: \"What did $720,000 a year buy us?\" Evidence available: prompt counts, logins and a self-reported survey. No baseline and no outcome metric."
                }
              },
              {
                "who": "amara",
                "say": "We cut the cost, and we still can't say what it's worth."
              }
            ]
          },
          {
            "lv": 2,
            "q": "Are we measuring usage or outcomes? What actually improved: cycle time, error rates, cost per case?",
            "note": "Separates usage from outcomes.",
            "outcome": "Your L2 question measured value honestly, but the result didn't shape the decision. All 5,000 seats were renewed for three years anyway.",
            "branch": [
              {
                "who": "greg",
                "say": "All we have is the usage dashboard and the survey."
              },
              {
                "who": "amara",
                "say": "Let's measure two teams against their own past numbers before we decide.",
                "action": {
                  "aid": "measure",
                  "label": "Show the measurement",
                  "note": true,
                  "a": "Contracts team: drafting cycle time down 22%. Service team: no measurable change in handling time. Self-reported savings were three times higher than measured savings."
                }
              },
              {
                "who": "greg",
                "say": "Good enough. The three-year discount is too good to miss. Let's renew all 5,000."
              },
              {
                "who": "amara",
                "say": "We proved value in one team, and bought it for everyone."
              }
            ]
          },
          {
            "lv": 3,
            "q": "What's the value hypothesis for each team, measured against a baseline, and should we renew only where outcomes move, while keeping flexibility on seats?",
            "note": "Ties the renewal to measured outcomes and keeps options open.",
            "outcome": "Your L3 question tied the renewal to measured outcomes: seats only where value was proven, a shorter term, and options kept open.",
            "branch": [
              {
                "who": "amara",
                "say": "I'll pull the baselines for every team that uses it.",
                "action": {
                  "aid": "options",
                  "label": "Show the renewal analysis",
                  "note": true,
                  "a": "Measured against baselines: contracts drafting -22%, legal review -15%, service handling no change. Proposal: renew 1,200 seats in teams with measured outcomes ($432,000 a year), on a one-year term with the option to add seats, and an outcome review at six months."
                }
              },
              {
                "who": "greg",
                "say": "We lose the three-year discount."
              },
              {
                "who": "you",
                "say": "We save $1.4 million a year, keep our options open, and can show the CFO exactly what each seat buys."
              },
              {
                "who": "amara",
                "say": "That's a renewal I can defend."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "Usage isn't value. Write a value hypothesis, measure outcomes against a baseline (self-reported savings overstate impact), know the cost per task at production volume, and keep the flexibility to scale what works.",
        "terms": [
          "Value hypothesis",
          "Outcome metric",
          "Vendor lock-in"
        ],
        "sec": 3
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "A new AI idea is pitched",
      "q": "What's the value hypothesis, and how will we measure it?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "Someone shows a usage dashboard",
      "q": "Are we measuring usage, or outcomes?",
      "sec": 3
    },
    {
      "lv": 1,
      "when": "A vendor quotes a price",
      "q": "What's the cost per task at production volume?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "A tool is being chosen",
      "q": "Extend, buy or build, and why?",
      "sec": 2
    },
    {
      "lv": 2,
      "when": "A survey says the AI saves hours",
      "q": "What do a baseline or a control group show?",
      "sec": 3
    },
    {
      "lv": 2,
      "when": "Several ideas compete for budget",
      "q": "How does each score on value, feasibility and risk?",
      "sec": 0
    },
    {
      "lv": 3,
      "when": "Costs rise as usage scales",
      "q": "Can we route simple tasks to smaller, cheaper models?",
      "sec": 2
    },
    {
      "lv": 3,
      "when": "A long contract is on offer",
      "q": "What lock-in are we accepting, and how do we keep our options open?",
      "sec": 2
    },
    {
      "lv": 3,
      "when": "Governance is called a blocker",
      "q": "How long does approval take for this tier, and is that proportionate?",
      "sec": 4
    },
    {
      "lv": 3,
      "when": "Leadership asks whether AI is worth it",
      "q": "Which outcomes moved, by how much, against what baseline?",
      "sec": 3
    }
  ],
  cando: {
    1: ["I can describe value × feasibility × risk prioritization.", "I can name the components of AI cost."],
    2: ["I can explain why pilot costs mislead and what changes at scale.", "I can explain build vs. buy vs. extend trade-offs."],
    3: ["I can challenge an ROI claim that relies on usage or self-reported time savings.", "I can compare options on total cost including governance."],
    4: ["I can shape an enterprise AI portfolio and investment case.", "I can position governance speed as a measurable value driver."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d15-1a",
      "lv": 1,
      "q": "What is a value hypothesis?",
      "opts": [
        "A vendor's estimate of return on investment",
        "A testable statement: if we do X, metric Y moves by Z within N months, measured by M",
        "A prediction about future AI capabilities",
        "The budget approved for a project"
      ],
      "a": 1,
      "term": "Value hypothesis",
      "def": "\"If we do X, metric Y moves by Z within N months, measured by M.\"",
      "sec": 0,
      "card": "Value hypothesis",
      "why": "It's written before you start, so success is defined by a measurable outcome rather than by enthusiasm afterwards.",
      "twin": {
        "q": "Before starting, a team writes: \"If we add AI drafting, contract turnaround drops from 10 days to 7 within six months, measured in the contracts system.\" What did they write?",
        "opts": [
          "A project budget",
          "A vendor quote",
          "A testable prediction of the business outcome",
          "A job description"
        ],
        "a": 2,
        "why": "A specific, measurable prediction of the outcome, written up front, is a value hypothesis."
      }
    },
    {
      "id": "d15-1b",
      "lv": 1,
      "q": "What is an outcome metric?",
      "opts": [
        "A count of logins or prompts",
        "A survey of how users feel about the tool",
        "The number of licenses bought",
        "A measure of business results, such as cycle time, error rate or cost per case"
      ],
      "a": 3,
      "term": "Outcome metric",
      "def": "A measure of business results (cycle time, error rate, cost per case), as opposed to usage.",
      "sec": 3,
      "card": "Outcome metric",
      "why": "Logins and prompts are usage metrics. They show activity, not whether the business got better.",
      "twin": {
        "q": "Which of these shows whether an AI tool actually changed the business?",
        "opts": [
          "Average time to resolve a case fell from 3 days to 2",
          "Users sent 1.2 million prompts",
          "80% of staff say they like it",
          "All 5,000 seats were activated"
        ],
        "a": 0,
        "why": "Only a change in a business result shows impact. The others measure activity or sentiment."
      }
    },
    {
      "id": "d15-1c",
      "lv": 1,
      "q": "What is cost per task?",
      "opts": [
        "The full cost of one unit of AI-assisted work, including usage, licenses, infrastructure, people and governance",
        "The price of one license",
        "The cost of running the pilot",
        "The vendor's list price"
      ],
      "a": 0,
      "term": "Cost per task",
      "def": "The full cost of one unit of AI-assisted work at production volume.",
      "sec": 1,
      "card": "Cost per task",
      "why": "It's the number that matters at scale. Agents and reasoning models can use many times the tokens of a simple call."
    },
    {
      "id": "d15-1d",
      "lv": 1,
      "q": "What is model routing?",
      "opts": [
        "Connecting a model to the internet",
        "Moving a model between data centers",
        "Sending simple tasks to small, cheap models and hard ones to frontier models, through something like a gateway",
        "Choosing which employees get AI access"
      ],
      "a": 2,
      "term": "Model routing",
      "def": "Sending each task to the cheapest model that can handle it, usually through a gateway.",
      "sec": 2,
      "card": "Model routing",
      "why": "Routing keeps costs down and avoids depending on a single model."
    },
    {
      "id": "d15-2a",
      "lv": 2,
      "q": "Why can a successful pilot give a misleading picture of AI costs?",
      "opts": [
        "Pilots are always free",
        "Pilots are cheap; the costs show up at production volume, through usage, infrastructure, people and governance",
        "Vendors always raise prices after a pilot",
        "Pilots use better models"
      ],
      "a": 1,
      "term": "Cost per task",
      "def": "The full cost of one unit of AI-assisted work at production volume.",
      "sec": 1,
      "card": "Cost per task",
      "why": "A pilot runs a small volume with a few enthusiasts. Ask for the cost per task at production volume before you scale."
    },
    {
      "id": "d15-2b",
      "lv": 2,
      "q": "Why should self-reported time savings be treated with caution?",
      "opts": [
        "People deliberately lie on surveys",
        "Surveys aren't allowed at work",
        "Time savings can't be measured at all",
        "They consistently overstate the real impact, which baselines and control groups measure more honestly"
      ],
      "a": 3,
      "term": "Outcome metric",
      "def": "A measure of business results, as opposed to usage or sentiment.",
      "sec": 3,
      "card": "Outcome metric",
      "why": "It's not dishonesty: people overestimate. Compare against a baseline, ideally with a control group."
    },
    {
      "id": "d15-2c",
      "lv": 2,
      "q": "What's the trade-off between extending, buying and building AI?",
      "opts": [
        "Extending is fastest but you inherit the vendor's design; buying solves a specific problem but adds vendor risk; building gives the most control and the most ownership burden",
        "There's no real difference",
        "Building is always cheapest",
        "Buying is always safest"
      ],
      "a": 0,
      "term": "Build / buy / extend",
      "def": "Extend: switch on AI in platforms you own. Buy: a point solution. Build: on model APIs, for differentiating needs.",
      "sec": 2,
      "card": "Build / buy / extend",
      "why": "Each option trades speed, control and burden differently. Pick per use case, not as a blanket policy."
    },
    {
      "id": "d15-2d",
      "lv": 2,
      "q": "Why can governance itself be a value lever?",
      "opts": [
        "Time to approval is a business metric: tiered governance that moves low-risk use cases in days protects value and reduces shadow AI",
        "Governance always adds cost",
        "It removes the need for reviews",
        "It lets the company charge more"
      ],
      "a": 0,
      "term": "Governance as a value lever",
      "def": "Fast, tiered approval as a business benefit: value arrives sooner and shadow AI shrinks.",
      "sec": 4,
      "why": "Slow approval delays value and pushes people to unapproved tools. Proportionate governance does the opposite."
    },
    {
      "id": "d15-3a",
      "lv": 3,
      "q": "A copilot renewal pitch shows 1.2 million prompts and 4.5 \"hours saved\" per user per week, from a survey. What's the most useful question before renewing?",
      "opts": [
        "Can we get a bigger discount?",
        "How many prompts does each user send?",
        "Which business outcomes moved against a baseline, in which teams, and what does that mean for how many seats we need?",
        "Do people like it?"
      ],
      "a": 2,
      "term": "Outcome metric",
      "def": "A measure of business results, as opposed to usage or sentiment.",
      "sec": 3,
      "card": "Outcome metric",
      "why": "Prompts and survey hours are usage and sentiment. Outcomes by team tell you where the value is, and how many seats to keep."
    },
    {
      "id": "d15-3b",
      "lv": 3,
      "q": "A team proposes an agent that uses a frontier reasoning model for every customer email, including simple \"Where's my order?\" questions. At production volume, the costs look high. What's the best design lever?",
      "opts": [
        "Cancel the project",
        "Model routing: send simple questions to a small, cheap model, and only hard ones to the frontier model",
        "Only negotiate a bigger discount",
        "Limit how many emails customers can send"
      ],
      "a": 1,
      "term": "Model routing",
      "def": "Sending each task to the cheapest model that can handle it, usually through a gateway.",
      "sec": 2,
      "card": "Model routing",
      "why": "Most volume is usually simple. Routing it to a small model cuts cost per task without hurting the hard cases."
    },
    {
      "id": "d15-3c",
      "lv": 3,
      "q": "Three AI ideas are competing for one budget. What's the strongest way to prioritize?",
      "opts": [
        "Pick the most impressive demo",
        "Pick the cheapest",
        "Let the most senior sponsor decide",
        "Score each on value, feasibility and risk, with a written value hypothesis"
      ],
      "a": 3,
      "term": "Value hypothesis",
      "def": "\"If we do X, metric Y moves by Z within N months, measured by M.\"",
      "sec": 0,
      "card": "Value hypothesis",
      "why": "Value × feasibility × risk, with a measurable hypothesis, makes the choice comparable and checkable later."
    },
    {
      "id": "d15-3d",
      "lv": 3,
      "q": "A business unit wants a niche AI tool that does what your existing CRM's new AI feature already offers. What's the most useful framing?",
      "opts": [
        "Buy both to compare them",
        "Compare extending against buying: extending the CRM is fastest and adds no new vendor, while buying adds vendor risk and integration work, so it needs a clear advantage",
        "Always build your own instead",
        "Ask the vendor which is better"
      ],
      "a": 1,
      "term": "Build / buy / extend",
      "def": "Extend: switch on AI in platforms you own. Buy: a point solution. Build: on model APIs, for differentiating needs.",
      "sec": 2,
      "card": "Build / buy / extend",
      "why": "Buying adds a vendor, a contract and an integration. That's justified only if the niche tool clearly beats what you already own."
    }
  ],
  scenarios: [
    { title: "The copilot renewal", setup: "Finance asks whether to renew 3,000 enterprise copilot seats. The vendor reports \"92% of users say it saves them time\". Actual weekly active use is 31%.", ask: "How do you frame the recommendation?", points: [
      "Separate sentiment (92%) from adoption (31% active) and from outcomes (not measured).",
      "Right-size: renew for active users/roles with demonstrated use; pool or reclaim the rest.",
      "Define outcome metrics for target roles and measure against a baseline.",
      "Check governance: oversharing remediation done? Data exposure accepted?",
      "Invest in enablement for high-value roles rather than broad seats.",
      "Set a re-review date with explicit criteria."
    ] }
  ],
  pitches: [
    { claim: "Customers see 10x ROI within 90 days.", translate: "Selected case studies with favorable assumptions.", missing: ["What was measured, against what baseline?", "Which costs were included (people, governance, integration)?", "How comparable are those customers to us?", "Can we speak to a reference customer's finance team?"] }
  ],
  terms: [
    { t: "Value hypothesis", d: "A testable statement of the outcome an AI initiative will move, by how much, and how it's measured." },
    { t: "Cost per task", d: "Total cost (usage, infrastructure, people) divided by tasks completed." },
    { t: "Build / buy / extend", d: "Three sourcing options: custom build, point solution, or enabling AI in existing platforms." },
    { t: "Model routing", d: "Sending each task to the most cost-effective model capable of it." },
    { t: "Outcome metric", d: "A measure of business results rather than activity." },
    { t: "Vendor lock-in", d: "Dependence that makes switching providers costly." }
  ],
  refs: []
});
