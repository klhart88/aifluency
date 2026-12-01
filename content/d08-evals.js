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
  keyQs: [
    "What's in the eval set, who built it, and is it representative?",
    "How was the LLM judge validated against human judgment?",
    "What red-teaming was done, and were findings fixed?",
    "What triggers re-testing: model updates, prompt changes, new data sources?",
    "Where are results recorded per version?"
  ],
  cando: {
    1: ["I can name the main types of AI evaluation.", "I can define red teaming, drift and LLM-as-judge."],
    2: ["I can explain why benchmarks don't prove fitness for our use case.", "I can explain what agent evals measure beyond answer quality."],
    3: ["I can review a test plan and identify missing coverage or evidence.", "I can define re-test triggers for a deployed AI system."],
    4: ["I can design an enterprise AI testing standard tiered by risk.", "I can specify what evaluation evidence risk and audit should require."]
  },
  quiz: [
    { q: "A vendor cites top scores on a public benchmark. What does that establish?", opts: ["Fitness for your use case", "General model capability, not performance on your data and users", "Regulatory compliance", "Security"], a: 1, why: "Benchmarks are general; you need evals on your own scenarios." },
    { q: "What must be done before trusting LLM-as-judge scores?", opts: ["Nothing", "Calibrate the judge against human expert ratings", "Use a smaller model", "Run it once"], a: 1, why: "Judge models have biases and must be validated against human judgment." },
    { q: "Which is an agent-specific evaluation?", opts: ["Spelling accuracy", "Tool-call correctness and trajectory quality", "Font size", "Benchmark rank"], a: 1, why: "Agents are judged on the actions they take, not just their text." },
    { q: "The provider announces retirement of the model version you use. What's required?", opts: ["Nothing", "Regression testing on the replacement before switching", "A new contract only", "Retraining your staff"], a: 1, why: "A new model version can change behavior and must be re-evaluated." }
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
