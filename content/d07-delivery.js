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
  keyQs: [
    "What's in the eval set, and what threshold defines done?",
    "What happens to quality when the vendor updates the model?",
    "Which governance steps are in our Definition of Done?",
    "What must be true for this pilot to go to production?",
    "Who is the domain expert who decides whether an answer is good?"
  ],
  cando: {
    1: ["I can explain why AI work has more uncertainty than typical software work.", "I can define eval-driven development and golden datasets."],
    2: ["I can explain why a successful demo isn't evidence of readiness.", "I can describe what belongs in an AI Definition of Done."],
    3: ["I can coach a team to write threshold-based acceptance criteria for an AI feature.", "I can spot pilot-purgatory risk and set production criteria early."],
    4: ["I can design an AI delivery framework that embeds governance evidence into the workflow.", "I can define portfolio-level delivery metrics for AI."]
  },
  quiz: [
    { q: "A chatbot answers 9 of 10 demo questions well. What does that show?", opts: ["Ready to ship", "Very little; it needs a representative eval set with a threshold", "It needs fine-tuning", "It's 90% accurate"], a: 1, why: "Ten curated questions are not a statistically meaningful or representative test." },
    { q: "The vendor silently updates the underlying model. What should catch regressions?", opts: ["User complaints", "Automated eval runs on prompt/model change", "The next audit", "Nothing; vendors guarantee quality"], a: 1, why: "Eval suites re-run on model changes catch regressions before users do." },
    { q: "Where should the risk assessment for an AI feature live in Scrum terms?", opts: ["Outside the backlog", "As enabler work with acceptance criteria, and in the Definition of Done", "Only at release", "Only in the retrospective"], a: 1, why: "Making governance explicit work prevents it from becoming a late blocker." },
    { q: "What is pilot purgatory?", opts: ["A failed model", "Pilots that never reach production because scaling criteria were never defined", "A testing environment", "A type of spike"], a: 1, why: "Without upfront production criteria, pilots stall." }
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
