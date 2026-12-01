// D02 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "stack", code: "D02", phase: "A", title: "The Enterprise AI Stack",
  roles: ["sm", "cy", "gr"], nist: ["MAP", "GOVERN"],
  why: "When someone says \"we're doing AI\", the first question is which layer they mean. The stack is the map that keeps cross-functional conversations from talking past each other.",
  primer: [
    { h: "Six layers", body: `
<ol>
<li><b>Models.</b> The reasoning engines and how you access them: consumer app, enterprise license, API, cloud platform (AWS Bedrock, Azure AI Foundry, Google Vertex) or self-hosted.</li>
<li><b>Data & knowledge.</b> What the model can see: documents, databases, systems of record, retrieval indexes.</li>
<li><b>Integration & orchestration.</b> How models connect to tools and systems and who controls the sequence of steps: workflows, agents, connectors, MCP servers.</li>
<li><b>Applications.</b> What people touch: chat assistants, copilots inside existing apps, agents, automations.</li>
<li><b>Controls.</b> Security, guardrails, evaluation, monitoring, logging and governance.</li>
<li><b>Operating model.</b> People, process, funding, skills and adoption.</li>
</ol>` },
    { h: "Embedded AI collapses the stack", body: `
<p>When a SaaS vendor adds an AI feature, all of the lower layers (model provider, data flows, retrieval, orchestration) move inside the vendor's product. You inherit them without seeing them. This is why your Fraud/Risk Director's point matters: an application approved as "non-AI" can silently acquire every layer of the stack in a release.</p>
<p>The governance question shifts from "is this an AI app?" to "which layers of AI does this product now contain, and which of our data reaches them?"</p>` },
    { h: "Common control points", body: `
<ul>
<li><b>AI gateway / LLM gateway.</b> A central proxy that all internal model calls pass through. It handles routing, logging, data loss prevention, rate limits and cost tracking. It is one of the strongest control points an enterprise can build.</li>
<li><b>Guardrails.</b> Input and output filters that check prompts and responses against policy (PII, toxicity, injection patterns, topic limits).</li>
<li><b>Observability.</b> Tracing of prompts, retrieved context, tool calls and outputs so incidents can be investigated.</li>
<li><b>Identity layer.</b> Who the AI acts as when it touches data and systems.</li>
</ul>` },
    { h: "Who usually owns what", body: `
<p>In most enterprises, platform or architecture teams own layers 1–3, product and business teams own layer 4, and controls (layer 5) are split: Cybersecurity owns technical controls and testing, Risk/GRC owns business risk assessment and acceptance, Legal/Compliance owns regulatory interpretation, and Internal Audit provides independent assurance. Layer 6 is often nobody's job until a center of excellence exists.</p>` }
  ],
  keyQs: [
    "Which layer are we talking about?",
    "Is this something we build on a model, or a vendor feature that hides the model?",
    "Does traffic go through a central gateway where we can see and control it?",
    "Who owns the controls at each layer?"
  ],
  cando: {
    1: ["I can name the six layers of the enterprise AI stack.", "I can say which layer a given product or team sits in."],
    2: ["I can explain how embedded AI in SaaS changes what we inherit.", "I can explain what an AI gateway and guardrails do."],
    3: ["I can map a proposed AI solution to the layers and spot where controls are missing.", "I can tell when two stakeholders are talking about different layers and redirect the conversation."],
    4: ["I can recommend where an enterprise should place central control points.", "I can design an ownership split across Cyber, Risk, Legal and Audit by layer."]
  },
  quiz: [
    { q: "What does an AI gateway primarily provide?", opts: ["A faster model", "A central control point for routing, logging, policy enforcement and cost tracking", "A replacement for identity management", "A training pipeline"], a: 1, why: "Gateways centralize visibility and control over model traffic. They do not change model capability." },
    { q: "A SaaS vendor adds an AI summarizer to an approved product. Which statement is most accurate?", opts: ["Nothing changed; the app was already approved", "Only the user interface changed", "New model providers, data flows and retrieval may now exist inside the vendor product", "It only matters if the vendor markets it as AI"], a: 2, why: "Embedded AI introduces hidden model, data and orchestration layers that the original assessment never covered." },
    { q: "Which layer does 'who owns funding, skills and adoption' belong to?", opts: ["Controls", "Applications", "Operating model", "Integration"], a: 2, why: "People, process and funding make up the operating model layer." },
    { q: "Where do guardrails typically sit?", opts: ["Inside the model weights", "Around the model, filtering inputs and outputs", "Only in the user's browser", "In the procurement contract"], a: 1, why: "Guardrails are a control layer wrapped around model calls." }
  ],
  scenarios: [
    { title: "Two meetings, one word", setup: "In one week you hear: (a) the CIO says \"we're standardizing on one AI platform\", (b) a business unit says \"our AI platform is live\", and (c) Cyber says \"the AI platform needs a pen test\". It turns out they mean three different things.", ask: "How would you untangle this, and what would you put in front of leadership?", points: [
      "Map each statement to a layer: model access platform, business application, or the integration/orchestration layer.",
      "Name the specific product behind each usage of 'platform'.",
      "Identify the control owner and assessment needed per layer.",
      "Propose shared vocabulary (a one-page stack diagram) for future intake and steering conversations.",
      "Check whether intake captures which layers a request touches."
    ] }
  ],
  pitches: [
    { claim: "Our end-to-end AI platform handles everything, from models to apps to governance.", translate: "A bundle covering several layers, usually strong in one and thin in others.", missing: ["Which model providers sit underneath, and can you choose?", "Does its 'governance' mean logging, or real policy enforcement and evidence?", "How does it integrate with your existing identity, DLP and GRC tools?", "What is the exit plan if you need to switch?"] }
  ],
  terms: [
    { t: "AI gateway", d: "A central proxy for model calls providing routing, logging, policy, DLP and cost control." },
    { t: "Guardrails", d: "Input and output checks around a model that enforce policy, such as PII filtering or topic limits." },
    { t: "Copilot", d: "An AI assistant embedded in an existing application that helps a human who stays in control." },
    { t: "Model provider", d: "The company supplying the underlying model, often a fourth party behind your SaaS vendor." },
    { t: "Observability (AI)", d: "Tracing prompts, retrieved context, tool calls and outputs to monitor and investigate AI behavior." },
    { t: "Embedded AI", d: "AI capability built into a product that is not marketed as an AI product." },
    { t: "Inference endpoint", d: "The network address where an application sends requests to a model." }
  ],
  refs: []
});
