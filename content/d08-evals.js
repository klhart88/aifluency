// D08 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "evals", code: "D08", phase: "B", title: "Evaluation, Testing & Monitoring",
  roles: ["sm", "cy", "gr"], nist: ["MEASURE"],
  why: "Your organization's AI testing requirement lives here. Evaluation is how anyone, including auditors, knows an AI system works and keeps working.",
  primer: [
    { h: "Types of evaluation", body: `
<ul>
<li><b>Offline evals</b>: run the system against a golden dataset before release.</li>
<li><b>Human review</b>: domain experts grade samples. Slow, but the ground truth.</li>
<li><b>LLM-as-judge</b>: a model grades outputs against a rubric. Scalable, and it must itself be calibrated against human judgments.</li>
<li><b>Red teaming</b>: deliberate adversarial testing for jailbreaks, injection, harmful output and data leakage.</li>
<li><b>Online monitoring</b>: production metrics, user feedback, drift detection and sampled reviews.</li>
<li><b>A/B tests</b>: compare versions on real outcomes.</li>
</ul>
<p>NIST uses the umbrella term <b>TEVV</b>: test, evaluation, verification and validation.</p>` },
    { h: "What to measure", body: `
<ul>
<li><b>Quality</b>: accuracy, groundedness/faithfulness to sources, relevance, completeness.</li>
<li><b>Safety and security</b>: harmful output rate, PII disclosure, injection resistance, refusal behavior.</li>
<li><b>Fairness</b>: performance differences across groups where decisions affect people.</li>
<li><b>Operational</b>: latency, cost per task, availability.</li>
<li><b>Agent-specific</b>: tool-call correctness, trajectory quality (did it take sensible steps?), task completion, and unauthorized action attempts.</li>
</ul>` },
    { h: "Benchmarks vs. your evals", body: `<p>Public benchmarks measure general model capability. They say little about performance on <i>your</i> documents, users and edge cases. A vendor citing benchmark scores has not shown fitness for your use case.</p>` },
    { h: "Change and drift", body: `
<ul>
<li><b>Model deprecation and updates</b>: providers retire and update model versions on their own schedules. Each change requires regression testing.</li>
<li><b>Data drift</b>: the content or questions change over time and quality degrades.</li>
<li><b>Thresholds and incidents</b>: define in advance what metric drop counts as an incident and who responds.</li>
</ul>` },
    { h: "Evidence for governance", body: `<p>For risk and audit, evaluation produces evidence: the eval set and its provenance, results by version, red-team findings and remediation, sign-off, and monitoring records. If results aren't recorded per version, the testing can't be relied on in an audit.</p>` }
  ],
  // "In practice" scene (v2 template).
  scene: {
    "title": "96% on whose test?",
    "product": "ClaimAssist",
    "idle": "ClaimAssist: claims questions answered",
    "intro": "ClaimAssist is a vendor's AI assistant that would answer customers' questions about their insurance claims. Today the vendor presents its test results, and claims operations wants to sign. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "elena",
        "name": "Elena",
        "role": "Claims operations manager",
        "tone": "c1"
      },
      {
        "id": "kai",
        "name": "Kai",
        "role": "Vendor solutions engineer",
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
        "who": "kai",
        "say": "ClaimAssist is the best-tested assistant on the market. Here's our test report.",
        "action": {
          "aid": "report",
          "label": "Open the vendor's test report",
          "note": true,
          "a": "ClaimAssist test report. Public benchmark score: 89%. Quality score: 96% \"correct and helpful\", graded by our AI judge on 50 sample claims written by our team."
        }
      },
      {
        "who": "elena",
        "say": "Ninety-six percent. That's better than some of my newer adjusters."
      },
      {
        "who": "you",
        "think": "Impressive numbers. But whose test, on whose claims, graded by what?"
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Is that score from a public benchmark, or from tests on claims like ours?",
            "note": "Separates general capability from fitness for your use.",
            "outcome": "Your L1 question separated the benchmark from the use-case test, but stopped there. Nobody checked who wrote those 50 claims or how the judge was validated.",
            "branch": [
              {
                "who": "kai",
                "say": "The 89% is a public benchmark. The 96% is from 50 claims scenarios we built ourselves."
              },
              {
                "who": "elena",
                "say": "Fifty claims, 96%. Good enough for me. Let's sign."
              },
              {
                "cap": "ClaimAssist goes live. Two months later, complaints start to arrive.",
                "action": {
                  "aid": "complaints",
                  "label": "Show the complaints summary",
                  "note": true,
                  "a": "Complaints summary: 140 customers were told their claim was likely covered when their policy excluded it. Exclusions appeared in only 2 of the vendor's 50 test claims."
                }
              },
              {
                "who": "elena",
                "say": "Their test barely covered the cases that matter most to us."
              }
            ]
          },
          {
            "lv": 2,
            "q": "How was your AI judge checked against human reviewers, and what red-teaming have you done?",
            "note": "Tests the grader and the attack resistance.",
            "outcome": "Your L2 question exposed an unvalidated judge and got red-teaming done. But the test still wasn't on your claims, results weren't recorded per version, and nothing triggered re-testing.",
            "branch": [
              {
                "who": "kai",
                "say": "The judge hasn't been compared with human reviewers yet, and no red-teaming so far."
              },
              {
                "who": "elena",
                "say": "Fine, run a red team before launch and we'll sign."
              },
              {
                "cap": "The red team finds and fixes a prompt-injection problem, and ClaimAssist launches. Three months later, the vendor updates the model behind it.",
                "action": {
                  "aid": "audit",
                  "label": "Show the audit request",
                  "note": true,
                  "a": "Internal audit: please provide test results for the current model version. Response: none recorded. The vendor's model update was not re-tested, and the original results were never stored per version."
                }
              },
              {
                "who": "elena",
                "say": "We tested once, for a model we're no longer running."
              }
            ]
          },
          {
            "lv": 3,
            "q": "Can we test it on a representative set of our own claims, graded by our adjusters, with red-teaming, results recorded per version, and re-testing whenever the model changes?",
            "note": "Builds evidence that holds up now and after every change.",
            "outcome": "Your L3 question replaced the vendor's showcase number with evidence: your own claims, graded by your adjusters, red-teamed, recorded per version, and re-tested on change.",
            "branch": [
              {
                "who": "kai",
                "say": "We can run that as a four-week pilot evaluation.",
                "action": {
                  "aid": "pilot",
                  "label": "Show the pilot evaluation",
                  "note": true,
                  "a": "Pilot evaluation: 400 real, anonymized claims graded by 3 adjusters. 91% correct. Coverage errors on exclusions: 6%. The AI judge agreed with the adjusters 78% of the time. Red team: 2 injection findings."
                }
              },
              {
                "who": "elena",
                "say": "So it's 91%, not 96, and it gets exclusions wrong."
              },
              {
                "who": "you",
                "say": "Then the vendor fixes exclusions and the injection findings, we re-test against our threshold, record the results for this model version, and re-test every time the model changes."
              },
              {
                "who": "kai",
                "say": "Fair. That's the version we'd want to stand behind anyway."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "A score is only as good as its test. Benchmarks show general ability, not fitness for your work. Insist on your own representative cases, a validated judge, red-teaming, results recorded per version, and re-testing whenever anything changes.",
        "terms": [
          "LLM-as-judge",
          "Red teaming",
          "Regression testing (AI)"
        ],
        "sec": 4
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "Someone quotes a test score",
      "q": "What was it tested on, and who graded it?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "A launch is close",
      "q": "What red-teaming has been done?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "A vendor shows benchmark results",
      "q": "How does it perform on our own documents and users?",
      "sec": 2
    },
    {
      "lv": 2,
      "when": "A team uses a model to grade outputs",
      "q": "How was the LLM judge validated against human reviewers?",
      "sec": 0
    },
    {
      "lv": 2,
      "when": "The provider announces a model update",
      "q": "What triggers re-testing: model updates, prompt changes, new data sources?",
      "sec": 3
    },
    {
      "lv": 2,
      "when": "An agent is being tested",
      "q": "Are we checking its steps and tool calls, or only its final answers?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "An eval set is presented",
      "q": "What's in it, who built it, and is it representative of real use?",
      "sec": 4
    },
    {
      "lv": 3,
      "when": "Red-team findings come back",
      "q": "Were the findings fixed, and was the fix re-tested?",
      "sec": 4
    },
    {
      "lv": 3,
      "when": "Monitoring is being set up",
      "q": "What metric drop counts as an incident, and who responds?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "Audit asks how we know it works",
      "q": "Where are results recorded per version, with sign-off?",
      "sec": 4
    }
  ],
  cando: {
    1: ["I can name the main types of AI evaluation.", "I can define red teaming, drift and LLM-as-judge."],
    2: ["I can explain why benchmarks don't prove fitness for our use case.", "I can explain what agent evals measure beyond answer quality."],
    3: ["I can review a test plan and identify missing coverage or evidence.", "I can define re-test triggers for a deployed AI system."],
    4: ["I can design an enterprise AI testing standard tiered by risk.", "I can specify what evaluation evidence risk and audit should require."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d08-1a",
      "lv": 1,
      "q": "What is \"LLM-as-judge\"?",
      "opts": [
        "A model that grades another system's outputs against a rubric",
        "A legal ruling about AI liability",
        "A person who reviews AI outputs",
        "A benchmark that ranks models"
      ],
      "a": 0,
      "term": "LLM-as-judge",
      "def": "Using a model to grade outputs against a rubric. Scalable, but it must be calibrated against human judgments.",
      "sec": 0,
      "card": "LLM-as-judge",
      "why": "It's a scalable way to grade, but it's only as trustworthy as its agreement with expert human reviewers.",
      "twin": {
        "q": "To grade 5,000 chatbot answers quickly, a team gives another AI model a scoring guide and has it mark each answer. What is the team using?",
        "opts": [
          "A panel of human experts",
          "An AI model acting as the grader",
          "A public benchmark",
          "Customer satisfaction surveys"
        ],
        "a": 1,
        "why": "Using a model to grade answers against a guide is LLM-as-judge."
      }
    },
    {
      "id": "d08-1b",
      "lv": 1,
      "q": "What is red teaming for an AI system?",
      "opts": [
        "The team that owns the system in production",
        "Deliberate adversarial testing for jailbreaks, prompt injection, harmful output and data leakage",
        "Reviewing the system's budget",
        "Marking failed tests in red"
      ],
      "a": 1,
      "term": "Red teaming",
      "def": "Deliberate adversarial testing for jailbreaks, injection, harmful output and data leakage.",
      "sec": 0,
      "card": "Red teaming",
      "why": "Red teaming tries to make the system misbehave on purpose, which ordinary quality testing doesn't do.",
      "twin": {
        "q": "Before launch, a group spends a week trying to trick a chatbot into revealing customer data or ignoring its rules. What are they doing?",
        "opts": [
          "Training new users",
          "Writing the user guide",
          "Attacking it on purpose to find weaknesses before others do",
          "Measuring response speed"
        ],
        "a": 2,
        "why": "Deliberately attacking the system to find weaknesses is red teaming."
      }
    },
    {
      "id": "d08-1c",
      "lv": 1,
      "q": "What does \"groundedness\" (or faithfulness) measure?",
      "opts": [
        "How fast the system responds",
        "Whether answers stick to what the supplied sources actually say",
        "How many users trust the system",
        "Whether the model runs on approved hardware"
      ],
      "a": 1,
      "term": "Groundedness / faithfulness",
      "def": "Whether an answer is supported by the sources it was given.",
      "sec": 1,
      "card": "Groundedness / faithfulness",
      "why": "A grounded answer is backed by its sources. An answer can sound right, and even cite a source, without being faithful to it."
    },
    {
      "id": "d08-1d",
      "lv": 1,
      "q": "What is drift, in AI monitoring?",
      "opts": [
        "A slow server",
        "A model moving to a new vendor",
        "Quality degrading over time as the content or questions change",
        "Users switching to another tool"
      ],
      "a": 2,
      "term": "Drift",
      "def": "Quality degrading over time as content, questions or behavior change.",
      "sec": 3,
      "card": "Drift",
      "why": "Nothing in the system has to break for drift to happen. The world changes around it, so monitoring has to keep checking."
    },
    {
      "id": "d08-2a",
      "lv": 2,
      "q": "A vendor cites strong public benchmark scores. Why doesn't that show the system fits your use case?",
      "opts": [
        "Benchmarks measure general capability, not performance on your documents, users and edge cases",
        "Benchmarks are always faked",
        "Benchmarks only test speed",
        "Your use case is too simple for benchmarks"
      ],
      "a": 0,
      "term": "Benchmark",
      "def": "A public test of general model capability. It says little about fitness for your specific use.",
      "sec": 2,
      "why": "A high benchmark score is like a strong exam result: it shows general ability, not how the system will do on your work."
    },
    {
      "id": "d08-2b",
      "lv": 2,
      "q": "Why must an LLM judge be calibrated against human judgments?",
      "opts": [
        "Models can't read rubrics",
        "If you don't know how often the judge agrees with expert reviewers, you can't trust its scores",
        "Human review is always faster",
        "Regulators ban automated grading"
      ],
      "a": 1,
      "term": "LLM-as-judge",
      "def": "Using a model to grade outputs against a rubric. It must be calibrated against human judgments.",
      "sec": 0,
      "card": "LLM-as-judge",
      "why": "The judge's score is only as good as its agreement with the people whose judgment it stands in for."
    },
    {
      "id": "d08-2c",
      "lv": 2,
      "q": "Why does a model update from the provider require regression testing?",
      "opts": [
        "Updates always make models worse",
        "It's required by every contract",
        "Providers retire and update models on their own schedules, and each change can shift your system's behavior",
        "Regression testing makes the new model faster"
      ],
      "a": 2,
      "term": "Regression testing (AI)",
      "def": "Re-running evaluations after any change (model, prompt, data) to catch quality drops.",
      "sec": 3,
      "card": "Regression testing (AI)",
      "why": "You don't control when the provider changes the model, so re-testing has to be triggered by their changes, not just your own."
    },
    {
      "id": "d08-2d",
      "lv": 2,
      "q": "For an AI agent, what does trajectory evaluation check that answer-only testing misses?",
      "opts": [
        "Whether the agent took sensible steps, called the right tools, and attempted anything it wasn't allowed to",
        "How long the final answer is",
        "Whether the agent has a friendly tone",
        "How many users the agent served"
      ],
      "a": 0,
      "term": "Trajectory evaluation",
      "def": "Assessing the steps an agent took, including tool calls and attempted actions, not just its final answer.",
      "sec": 1,
      "card": "Trajectory evaluation",
      "why": "An agent can reach a correct answer through risky or unauthorized steps. Trajectory evaluation checks the path, not just the destination."
    },
    {
      "id": "d08-3a",
      "lv": 3,
      "q": "A vendor's test report for a claims assistant shows a 96% score from its own LLM judge, on 50 sample claims the vendor wrote. What's the most revealing question?",
      "opts": [
        "Can you round the score to 100%?",
        "How was the judge checked against human reviewers, and how does it perform on a representative set of our real claims?",
        "Which benchmark did you use?",
        "How many other insurers use it?"
      ],
      "a": 1,
      "term": "LLM-as-judge",
      "def": "Using a model to grade outputs against a rubric. It must be calibrated against human judgments.",
      "sec": 0,
      "card": "LLM-as-judge",
      "why": "Both parts of the score are weak: an unvalidated judge, grading 50 claims the vendor chose. Ask about the judge's calibration and a representative set of your own cases."
    },
    {
      "id": "d08-3b",
      "lv": 3,
      "q": "Internal audit asks for evidence that your AI system was tested before its last two model updates. The team says it tested, but kept no records. What's the problem?",
      "opts": [
        "None: the team's word is enough",
        "Audit can't ask about AI",
        "If results aren't recorded per version, the testing can't be relied on in an audit",
        "The model updates should have been refused"
      ],
      "a": 2,
      "term": "Eval evidence",
      "def": "The eval set and its provenance, results by version, red-team findings and fixes, sign-off and monitoring records.",
      "sec": 4,
      "why": "Untracked testing can't be relied on. Results recorded per version are what turn testing into assurance."
    },
    {
      "id": "d08-3c",
      "lv": 3,
      "q": "A support assistant's accuracy on weekly sampled reviews has slipped from 94% to 86% over three months, and nobody was alerted. What should have been in place?",
      "opts": [
        "A thresholds-and-incidents rule: a defined metric drop that counts as an incident, with a named responder",
        "A bigger model from the start",
        "Fewer weekly reviews",
        "A rule that only users report problems"
      ],
      "a": 0,
      "term": "Drift",
      "def": "Quality degrading over time as content, questions or behavior change.",
      "sec": 3,
      "card": "Drift",
      "why": "Monitoring without a threshold is just watching. Decide in advance what drop counts as an incident and who responds."
    },
    {
      "id": "d08-3d",
      "lv": 3,
      "q": "An AI feature affects which customers get fast-tracked for loan reviews. The test report shows excellent overall accuracy. What's missing from the evaluation?",
      "opts": [
        "A latency test",
        "A cost-per-task estimate",
        "A user satisfaction survey",
        "Fairness: performance compared across customer groups, because decisions affect people"
      ],
      "a": 3,
      "term": "Fairness (evaluation)",
      "def": "Checking for performance differences across groups where decisions affect people.",
      "sec": 1,
      "why": "A strong average can hide much worse results for some groups. Where decisions affect people, fairness has to be measured explicitly."
    }
  ],
  scenarios: [
    { title: "Reading a test report", setup: "A team submits evidence for the AI testing requirement: \"We tested 50 questions, 47 were correct (94%). Approved by the dev lead.\"", ask: "What would you ask before accepting this as evidence?", points: [
      "Who wrote the 50 questions? Are they representative of real use, including edge cases?",
      "Who judged 'correct', and against what criteria? Was a domain SME involved?",
      "Is there adversarial/red-team coverage (injection, PII leakage, out-of-scope requests)?",
      "Which model, prompt and retrieval version was tested? Is it the version going to production?",
      "What threshold was pre-agreed, and what happens to the 3 failures (severity)?",
      "Independence: approval by the dev lead alone is weak; who signs off?",
      "What monitoring continues after release?"
    ] }
  ],
  pitches: [
    { claim: "Our model is 99% accurate.", translate: "A single headline metric on an unspecified test set.", missing: ["Accurate on what data, and how was it built?", "How is 'accurate' defined and judged?", "What happens in the 1%, and how severe is it?", "How does accuracy hold up on your content and over time?"] }
  ],
  terms: [
    { t: "Eval (evaluation)", d: "A systematic test of whether an AI system does its job well, scored over a dataset." },
    { t: "LLM-as-judge", d: "Using a model to grade outputs against a rubric. It needs calibration against humans." },
    { t: "Red teaming", d: "Adversarial testing designed to make a system fail or misbehave." },
    { t: "Groundedness / faithfulness", d: "Whether output is supported by the supplied sources." },
    { t: "TEVV", d: "Test, evaluation, verification and validation: NIST's umbrella term for AI assurance testing." },
    { t: "Drift", d: "Degradation in performance as data, usage or context changes over time." },
    { t: "Regression testing (AI)", d: "Re-running evals after a change to confirm quality didn't drop." },
    { t: "Trajectory evaluation", d: "Assessing the sequence of steps and tool calls an agent took." }
  ],
  refs: []
});
