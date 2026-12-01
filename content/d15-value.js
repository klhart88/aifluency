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
  keyQs: [
    "What's the value hypothesis and how will we measure it?",
    "What does this cost per task at production volume?",
    "Are we measuring usage or outcomes?",
    "Extend, buy or build, and why?",
    "How long does governance take for this tier, and is that proportionate?"
  ],
  cando: {
    1: ["I can describe value × feasibility × risk prioritization.", "I can name the components of AI cost."],
    2: ["I can explain why pilot costs mislead and what changes at scale.", "I can explain build vs. buy vs. extend trade-offs."],
    3: ["I can challenge an ROI claim that relies on usage or self-reported time savings.", "I can compare options on total cost including governance."],
    4: ["I can shape an enterprise AI portfolio and investment case.", "I can position governance speed as a measurable value driver."]
  },
  quiz: [
    { q: "Which is an outcome metric?", opts: ["Number of prompts per user", "Average claim cycle time", "Licenses assigned", "Logins per week"], a: 1, why: "Cycle time measures business results; the others measure activity." },
    { q: "Why might an agent cost far more per task than a simple prompt?", opts: ["Agents are licensed differently", "Agents loop through many model calls and tool results, using many more tokens", "Agents can't use APIs", "Agents always use open-weight models"], a: 1, why: "Multi-step loops multiply token usage." },
    { q: "What is a main benefit of 'extend' (enabling AI in existing platforms)?", opts: ["Full design control", "Speed, with existing contracts and integration", "No vendor risk", "Lowest governance need"], a: 1, why: "Extend is fastest, though you inherit vendor design and risk." },
    { q: "Self-reported time savings from AI tools tend to:", opts: ["Understate impact", "Overstate impact", "Be precise", "Match finance figures"], a: 1, why: "Self-reports are optimistic; use measured baselines." }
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
