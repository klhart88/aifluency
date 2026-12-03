// D07 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "delivery", code: "D07", phase: "B", title: "Delivering AI with Agile",
  roles: ["sm"], nist: ["MEASURE", "MANAGE"],
  why: "As a Scrum Master you shape how AI work gets planned, accepted and shipped. Building governance into the Definition of Done is where delivery and risk meet.",
  primer: [
    { h: "Why AI work is different", body: `
<ul>
<li><b>Uncertainty is higher.</b> You often don't know whether an approach will reach acceptable quality until you try it. Plan time-boxed <b>spikes</b> and experiments with explicit go/no-go criteria.</li>
<li><b>"Done" is statistical.</b> A feature isn't done because the demo worked; it's done when it meets a quality threshold on a representative evaluation set.</li>
<li><b>Behavior changes without code changes.</b> Prompt edits, model version updates by the vendor, or new data can change outputs. Prompts and model versions need version control and regression testing like code.</li>
<li><b>Data dependencies</b> on other teams often set the pace.</li>
</ul>` },
    { h: "Eval-driven development", body: `
<p>The AI equivalent of test-driven development: build the evaluation set first, then iterate prompts, retrieval and models against it.</p>
<ul>
<li>A <b>golden dataset</b> of representative inputs with expected outputs or grading criteria, including edge cases and adversarial examples.</li>
<li>Acceptance criteria written as thresholds, for example "≥ 95% of answers grounded in cited sources on the eval set; zero PII disclosures in red-team set".</li>
<li>Evals re-run in CI whenever prompts, models or retrieval change.</li>
</ul>` },
    { h: "A Definition of Done for AI features", body: `
<ul>
<li>Evaluation thresholds met and results recorded</li>
<li>Red-team or adversarial testing complete (including the Cyber AI testing requirement where triggered)</li>
<li>Risk assessment and intake complete; risk tier recorded</li>
<li>Human oversight designed and documented</li>
<li>Monitoring, logging and alerting in place</li>
<li>Model/system card or documentation updated</li>
<li>Rollback plan and owner identified</li>
</ul>
<p>This is "shift-left governance": compliance evidence is produced as a byproduct of delivery, not chased at the end.</p>` },
    { h: "Backlog and roles", body: `
<p>Governance and control work belong in the backlog as <b>enabler stories</b> with owners and acceptance criteria, not as hidden overhead. Typical roles on AI teams: product owner, AI/ML engineer, data engineer, software engineer, UX, a risk or security partner, and a domain SME who owns evaluation judgments.</p>
<p>Avoid <b>pilot purgatory</b>, where pilots never scale because no one defined production criteria up front. Define "what must be true to go to production" in the first sprint.</p>` },
    { h: "Metrics that matter", body: `<p>Velocity tells you little about AI value. Track eval scores over time, cost per task, latency, adoption and retention of users, human override rates, and business outcomes tied to the value hypothesis.</p>` }
  ],
  // "In practice" scene (v2 template).
  scene: {
    "title": "Just a text change",
    "product": "ContractLens",
    "idle": "ContractLens: supplier contract summaries",
    "intro": "ContractLens summarizes supplier contracts for the procurement team, and it has been live for a month. Today is sprint planning. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "nina",
        "name": "Nina",
        "role": "Product owner",
        "tone": "c1"
      },
      {
        "id": "sam",
        "name": "Sam",
        "role": "AI engineer",
        "tone": "c2"
      },
      {
        "id": "you",
        "name": "You",
        "role": "Scrum Master",
        "tone": "c3"
      }
    ],
    "beats": [
      {
        "intro": true
      },
      {
        "who": "nina",
        "say": "Procurement says the summaries are too long. Can we make them shorter today?"
      },
      {
        "who": "sam",
        "say": "Easy. It's one line in the prompt, and I can change it straight in the admin console. No deploy needed.",
        "action": {
          "aid": "diff",
          "label": "Show the prompt change",
          "note": true,
          "a": "Prompt change. Before: \"Summarize every key clause.\" After: \"Summarize the contract in five bullet points or fewer.\""
        }
      },
      {
        "who": "nina",
        "say": "Perfect. Let's just do it now."
      },
      {
        "who": "you",
        "think": "It's one line. But what else might it change?"
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Is the prompt under version control?",
            "note": "Checks that the change can be tracked.",
            "outcome": "Your L1 question made the change trackable, but nobody tested what it did, so a costly omission went unnoticed until it was too late.",
            "branch": [
              {
                "who": "sam",
                "say": "The console keeps a history, so yes, we can see every version."
              },
              {
                "who": "nina",
                "say": "Then we're covered. Ship it."
              },
              {
                "cap": "The shorter prompt goes live. Five weeks later, procurement misses something.",
                "action": {
                  "aid": "renewal",
                  "label": "Show the procurement incident",
                  "note": true,
                  "a": "Incident: a supplier contract auto-renewed for $180,000. The new five-bullet summary left out the auto-renewal clause and its 60-day notice deadline."
                }
              },
              {
                "who": "nina",
                "say": "We could see exactly which version did it. We just never checked what it would drop."
              }
            ]
          },
          {
            "lv": 2,
            "q": "How will we know the summaries are still good after the change?",
            "note": "Asks about quality, not just tracking.",
            "outcome": "Your L2 question asked about quality, but a quick look at five contracts isn't a test. Without an eval set and a threshold, the gap slipped through.",
            "branch": [
              {
                "who": "sam",
                "say": "I'll try it on five contracts and eyeball the results."
              },
              {
                "cap": "Sam tries five contracts. The summaries look fine, and the change ships."
              },
              {
                "cap": "A month later, the procurement team spot-checks the summaries against the full contracts.",
                "action": {
                  "aid": "spot",
                  "label": "Show the spot-check",
                  "note": true,
                  "a": "Spot-check of 30 summaries: 5 left out the auto-renewal clause. Two of those contracts renew within 90 days."
                }
              },
              {
                "who": "nina",
                "say": "Five contracts looked fine. Thirty didn't."
              }
            ]
          },
          {
            "lv": 3,
            "q": "Can we run the change against our golden set of contracts first, ship only if it meets the threshold in our Definition of Done, and keep the old prompt ready to roll back?",
            "note": "Treats the prompt change like code: versioned, tested and reversible.",
            "outcome": "Your L3 question treated a prompt change like code: tested against the golden set, held to the Definition of Done threshold, and ready to roll back.",
            "branch": [
              {
                "who": "sam",
                "say": "We have the 120-contract golden set from the build. I'll run both versions now.",
                "action": {
                  "aid": "eval",
                  "label": "Run the golden set",
                  "note": true,
                  "a": "Golden set, 120 contracts. Current prompt: 97% of key clauses captured. Shorter prompt: 84%. The auto-renewal clause was missed in 19 of 120."
                }
              },
              {
                "who": "nina",
                "say": "Shorter, but it drops the clause that costs us money."
              },
              {
                "who": "you",
                "say": "So let's keep it short but require renewal and termination clauses, re-run the set, and ship when it's back above 95%."
              },
              {
                "who": "sam",
                "say": "That's a day's work. And the old prompt stays one click away."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "In AI, behavior changes without code changes. Treat prompts and model versions like code: version them, test every change against the golden dataset, hold it to the Definition of Done threshold, and keep a rollback ready.",
        "terms": [
          "Prompt versioning",
          "Golden dataset",
          "Definition of Done (AI)"
        ],
        "sec": 0
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "Someone shows an impressive AI demo",
      "q": "What's in the eval set, and what threshold defines done?",
      "sec": 1
    },
    {
      "lv": 1,
      "when": "Nobody knows yet if an approach will work",
      "q": "Can we run a time-boxed spike with go/no-go criteria first?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "A pilot is being planned",
      "q": "What must be true for this to go to production?",
      "sec": 3
    },
    {
      "lv": 2,
      "when": "Someone wants to change a prompt",
      "q": "Is the prompt versioned, and will the change be tested against the eval set?",
      "sec": 0
    },
    {
      "lv": 2,
      "when": "The vendor announces a model update",
      "q": "What happens to our quality scores when the model changes, and when do we re-run the evals?",
      "sec": 0
    },
    {
      "lv": 2,
      "when": "Governance work keeps appearing at the end",
      "q": "Can these steps go in the backlog as enabler stories with owners?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "The team is defining done for an AI feature",
      "q": "Which governance steps are in our Definition of Done: evals, red-teaming, risk tier, oversight, monitoring, rollback?",
      "sec": 2
    },
    {
      "lv": 3,
      "when": "Quality is being judged by gut feel",
      "q": "Who is the domain expert who decides whether an answer is good?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "Leadership asks if the AI is worth it",
      "q": "What are the eval trend, cost per task, override rate and business outcome against the value hypothesis?",
      "sec": 4
    },
    {
      "lv": 3,
      "when": "A pilot has run for months without going live",
      "q": "Which production criteria are still unmet, and who owns each one?",
      "sec": 3
    }
  ],
  cando: {
    1: ["I can explain why AI work has more uncertainty than typical software work.", "I can define eval-driven development and golden datasets."],
    2: ["I can explain why a successful demo isn't evidence of readiness.", "I can describe what belongs in an AI Definition of Done."],
    3: ["I can coach a team to write threshold-based acceptance criteria for an AI feature.", "I can spot pilot-purgatory risk and set production criteria early."],
    4: ["I can design an AI delivery framework that embeds governance evidence into the workflow.", "I can define portfolio-level delivery metrics for AI."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d07-1a",
      "lv": 1,
      "q": "What is a golden dataset?",
      "opts": [
        "The training data the vendor used to build the model",
        "A set of representative inputs with expected outputs or grading criteria, used to evaluate an AI feature",
        "The company's most valuable customer data",
        "A backup of the production database"
      ],
      "a": 1,
      "term": "Golden dataset",
      "def": "A set of representative inputs with expected outputs or grading criteria, including edge cases, used to evaluate an AI feature.",
      "sec": 1,
      "card": "Golden dataset",
      "why": "It's your test set, not the vendor's training data. It decides whether the feature is good enough for your use.",
      "twin": {
        "q": "Before changing anything, a team writes down 150 real questions customers ask, along with what a correct answer must contain. Every change is checked against that list. What is the list?",
        "opts": [
          "A set of test cases with known good answers",
          "The model's training data",
          "A list of customer complaints",
          "The product roadmap"
        ],
        "a": 0,
        "why": "A fixed set of representative questions with known good answers is a golden dataset."
      }
    },
    {
      "id": "d07-1b",
      "lv": 1,
      "q": "What is \"pilot purgatory\"?",
      "opts": [
        "A pilot that failed its tests",
        "A sandbox environment for experiments",
        "A type of research spike",
        "Pilots that never reach production because nobody defined what had to be true to scale them"
      ],
      "a": 3,
      "term": "Pilot purgatory",
      "def": "Pilots that never scale because production criteria were never defined up front.",
      "sec": 3,
      "card": "Pilot purgatory",
      "why": "The fix is to define \"what must be true to go to production\" in the first sprint.",
      "twin": {
        "q": "An AI pilot has been \"almost ready\" for eight months. Nobody can say what results would let it go live, so it keeps being extended. What's the underlying problem?",
        "opts": [
          "The model is too small",
          "Nobody agreed up front what would count as ready for production",
          "The team works too slowly",
          "The pilot has too many users"
        ],
        "a": 1,
        "why": "Without agreed production criteria, a pilot has no finish line."
      }
    },
    {
      "id": "d07-1c",
      "lv": 1,
      "q": "In Scrum terms, what is an enabler story?",
      "opts": [
        "Backlog work that isn't a user feature but enables one, such as governance or control work, with an owner and acceptance criteria",
        "A story that unblocks another team",
        "A story written by the product owner",
        "A user story with no estimate"
      ],
      "a": 0,
      "term": "Enabler story",
      "def": "Backlog work that enables features, such as governance, controls or infrastructure, with an owner and acceptance criteria.",
      "sec": 3,
      "card": "Enabler story",
      "why": "Putting governance work in the backlog as enabler stories makes it visible and planned, instead of hidden overhead that blocks the release at the end."
    },
    {
      "id": "d07-1d",
      "lv": 1,
      "q": "What is a spike?",
      "opts": [
        "A sudden jump in usage",
        "A defect that appears in production",
        "A time-boxed experiment with explicit go/no-go criteria, used when you don't yet know if an approach will work",
        "A burst of work at the end of a sprint"
      ],
      "a": 2,
      "term": "Spike",
      "def": "A time-boxed experiment with explicit go/no-go criteria.",
      "sec": 0,
      "card": "Spike",
      "why": "AI work carries more uncertainty than typical software. Spikes buy information cheaply before committing to a build."
    },
    {
      "id": "d07-2a",
      "lv": 2,
      "q": "Why isn't an AI feature \"done\" when the demo works?",
      "opts": [
        "Demos are always staged",
        "Done is statistical: it means meeting a quality threshold on a representative evaluation set, not passing a handful of examples",
        "AI features are never done",
        "The product owner must approve every demo"
      ],
      "a": 1,
      "term": "Definition of Done (AI)",
      "def": "Done includes meeting evaluation thresholds, testing, risk steps, oversight, monitoring and a rollback plan.",
      "sec": 0,
      "card": "Definition of Done (AI)",
      "why": "A demo shows what's possible on chosen examples. Done means it meets the threshold across the cases it will really face."
    },
    {
      "id": "d07-2b",
      "lv": 2,
      "q": "Why do prompts and model versions need version control and regression testing, like code?",
      "opts": [
        "Auditors require every file to be versioned",
        "Prompts are long",
        "A prompt edit or a vendor's model update can change outputs without any code changing",
        "Version control makes the model faster"
      ],
      "a": 2,
      "term": "Prompt versioning",
      "def": "Keeping prompts and model versions under version control, so changes can be tested and rolled back.",
      "sec": 0,
      "card": "Prompt versioning",
      "why": "Behavior can change without a code change. If prompts aren't versioned and tested, you can't tell what changed or roll it back."
    },
    {
      "id": "d07-2c",
      "lv": 2,
      "q": "What is eval-driven development?",
      "opts": [
        "Building the evaluation set first, then improving prompts, retrieval and models against it",
        "Evaluating developers on how many features they ship",
        "Testing only after the feature is finished",
        "Asking users to rate each release"
      ],
      "a": 0,
      "term": "Eval-driven development",
      "def": "The AI equivalent of test-driven development: build the evaluation set first, then iterate against it.",
      "sec": 1,
      "card": "Eval-driven development",
      "why": "Like writing tests before code, the eval set defines \"good\" before you start tuning, so progress can be measured."
    },
    {
      "id": "d07-2d",
      "lv": 2,
      "q": "What does \"shift-left governance\" mean for an AI team?",
      "opts": [
        "Moving governance to a separate team",
        "Doing governance only after go-live",
        "Letting developers skip risk steps",
        "Building governance steps into the Definition of Done, so compliance evidence is produced as part of delivery rather than chased at the end"
      ],
      "a": 3,
      "term": "Shift-left governance",
      "def": "Producing compliance evidence as a byproduct of delivery, by building governance steps into the Definition of Done.",
      "sec": 2,
      "card": "Shift-left governance",
      "why": "Evidence built in during the sprint is cheaper and more reliable than evidence reconstructed before release."
    },
    {
      "id": "d07-3a",
      "lv": 3,
      "q": "In sprint planning, the product owner asks to tweak an AI feature's prompt directly in production today: \"It's just a text change, no deploy needed.\" What's the best response?",
      "opts": [
        "Agree: text changes are low risk",
        "Version the prompt change, run it against the golden dataset, and ship only if it meets the threshold, with the old version ready to roll back",
        "Refuse all prompt changes until the next release",
        "Ask the vendor to make the change"
      ],
      "a": 1,
      "term": "Prompt versioning",
      "def": "Keeping prompts and model versions under version control, so changes can be tested and rolled back.",
      "sec": 0,
      "card": "Prompt versioning",
      "why": "A prompt change is a behavior change. Treat it like code: version it, test it against the eval set, and keep a rollback."
    },
    {
      "id": "d07-3b",
      "lv": 3,
      "q": "Your team is writing acceptance criteria for an AI policy assistant. Which one is strongest?",
      "opts": [
        "Answers should be accurate and helpful",
        "The demo questions all pass",
        "At least 95% of answers on the golden dataset are grounded in cited sources, with zero personal data disclosed in the red-team set",
        "Users say they like it"
      ],
      "a": 2,
      "term": "Golden dataset",
      "def": "A set of representative inputs with expected outputs or grading criteria, used to evaluate an AI feature.",
      "sec": 1,
      "card": "Golden dataset",
      "why": "Thresholds on a defined eval set are testable and repeatable. \"Accurate and helpful\" can't fail."
    },
    {
      "id": "d07-3c",
      "lv": 3,
      "q": "A pilot has run for six months with good feedback, but it never moves to production. As Scrum Master, what's the most useful thing to put in place?",
      "opts": [
        "Production criteria agreed with the sponsor: the eval thresholds, risk steps and operating owner that must be in place to go live",
        "Another three months of pilot to collect more feedback",
        "A bigger model",
        "A new product owner"
      ],
      "a": 0,
      "term": "Pilot purgatory",
      "def": "Pilots that never scale because production criteria were never defined up front.",
      "sec": 3,
      "card": "Pilot purgatory",
      "why": "Good feedback isn't a production criterion. Without agreed criteria, the pilot has no finish line; with them, it becomes a plan."
    },
    {
      "id": "d07-3d",
      "lv": 3,
      "q": "The team tracks velocity for its AI assistant, and leadership asks whether it's actually delivering value. What should the team report?",
      "opts": [
        "Story points completed per sprint",
        "Number of prompts written",
        "Hours spent on the feature",
        "Eval scores over time, cost per task, adoption and retention, human override rates, and business outcomes tied to the value hypothesis"
      ],
      "a": 3,
      "term": "AI delivery metrics",
      "def": "Eval scores, cost per task, latency, adoption, override rates and business outcomes, rather than velocity alone.",
      "sec": 4,
      "why": "Velocity measures the team's output, not whether the AI works or is worth it. Override rates and outcomes show real value."
    }
  ],
  scenarios: [
    { title: "Ship it next sprint", setup: "At sprint review, a policy Q&A bot answers every demo question well. The sponsor wants it in production next sprint for 4,000 employees.", ask: "As Scrum Master, how do you respond and what do you put in the backlog?", points: [
      "Acknowledge progress; reframe 'done' as threshold-based on a representative eval set.",
      "Backlog: build golden dataset with SMEs (incl. edge and adversarial questions); define thresholds.",
      "Risk intake and tiering; trigger the Cyber AI testing requirement if applicable.",
      "Check retrieval permissions and source freshness (outdated policies = wrong answers).",
      "Monitoring, feedback capture, and an owner for answer quality.",
      "Propose staged rollout: pilot group → expand on metrics, rather than a full launch."
    ] }
  ],
  pitches: [
    { claim: "Our AI dev platform lets your team ship AI features 10x faster.", translate: "Tooling for prompts, retrieval and deployment; speed often from skipping evaluation and controls.", missing: ["Does it include evaluation, versioning and regression testing?", "How does it produce governance evidence?", "What lock-in comes with its abstractions?", "Faster to demo, or faster to a production that passes risk review?"] }
  ],
  terms: [
    { t: "Eval-driven development", d: "Building the evaluation set first and iterating the AI system against it." },
    { t: "Golden dataset", d: "A curated set of representative inputs with expected outputs or grading criteria." },
    { t: "Spike", d: "A time-boxed experiment to reduce uncertainty before committing to an approach." },
    { t: "Definition of Done (AI)", d: "Completion criteria for AI work, including eval thresholds and governance evidence." },
    { t: "Prompt versioning", d: "Tracking prompt changes like code so behavior changes can be traced and tested." },
    { t: "Enabler story", d: "Backlog work that enables delivery or compliance rather than direct user features." },
    { t: "Pilot purgatory", d: "Pilots that never scale to production." },
    { t: "Shift-left governance", d: "Building risk and compliance checks into early delivery stages so evidence is a byproduct." }
  ],
  refs: []
});
