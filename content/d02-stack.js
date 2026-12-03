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
</ol>
<p><b>Why the access route matters.</b> The same model can be reached in very different ways, and each comes with different terms. A free consumer app may keep conversations and use them for training. An enterprise license or API usually comes with contract terms on retention, training and security, plus admin controls. A cloud platform adds your cloud provider's controls and contracts. Self-hosting keeps data in-house, but you own the security and operations. So "we use GPT" isn't enough to assess: always ask through which route.</p>` },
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
  // "In practice" scene (v2 template), approved 2 Dec 2026 in the D02 review doc.
  scene: {
    title: "Not an AI app",
    product: "HelpDesk Pro",
    intro: "HelpDesk Pro is the ticketing system your support agents use every day. It was approved two years ago as a non-AI app. Today is its renewal check-in, which is usually a formality. Watch what happens, and at one point you'll choose what to ask.",
    cast: [
      { id: "dana", name: "Dana", role: "Business owner", tone: "c1" },
      { id: "raj", name: "Raj", role: "Security architect", tone: "c2" },
      { id: "you", name: "You", role: "Risk & governance", tone: "c3" }
    ],
    beats: [
      { intro: true },
      { who: "dana", say: "Quick one today. HelpDesk Pro renewal. It's not an AI app, so it's a standard renewal.", screen: { idle: "HelpDesk Pro: renewal due this month" } },
      { cap: "Before signing off, you open the vendor's latest release notes.",
        action: { aid: "notes", label: "Open the release notes", note: true, a: "New: Smart Reply drafts responses to customer tickets. On by default." } },
      { cap: "Smart Reply has been switched on for all 200 support agents for six weeks." },
      { who: "raj", say: "Smart Reply drafts text. Something in there is calling a model." },
      { who: "you", think: "Our records say non-AI. So what's inside it now?" },
      { pause: true, prompt: "What would you ask here?", options: [
        { lv: 1, q: "Is Smart Reply actually AI, or just templates?",
          note: "Confirms whether there's AI at all.",
          outcome: "Your L1 question confirmed there was AI, but stopped there. Nobody asked where the data went, so an audit found it six months later.",
          branch: [
            { who: "dana", say: "The vendor calls it AI-assisted." },
            { who: "dana", say: "Fine, I'll note \"AI-assisted\" on the record and we'll renew." },
            { cap: "Six months later, an audit sample checks what Smart Reply sends out.",
              action: { aid: "audit", label: "Show the audit finding", note: true, a: "Finding: customer account numbers appear in ticket text sent to an outside model provider that keeps data for 30 days." } },
            { who: "raj", say: "So customer data has been going to a fourth party nobody assessed, for eight months." }
          ] },
        { lv: 2, q: "Which layers does this add: a model provider, new data flows, retrieval?",
          note: "Names what the product now contains.",
          outcome: "Your L2 question named the layers, but not which of your data reaches them or what controls them. The risk was written down, not managed.",
          branch: [
            { who: "raj", say: "At least a model provider behind it, and a new flow of ticket text out to that provider. Maybe retrieval over past tickets." },
            { who: "dana", say: "Can we just add a line to the risk record and renew?" },
            { cap: "The record is updated to \"contains embedded AI\", and the renewal goes through." },
            { cap: "The risk is now documented, but nothing controls it. Customer details keep flowing out with every drafted reply." },
            { who: "raj", say: "We know it's there. We just haven't done anything about it." }
          ] },
        { lv: 3, q: "Which model provider is behind Smart Reply, which of our data reaches it, and can we control or turn it off?",
          note: "Goes from \"is it AI?\" to exposure and control.",
          outcome: "Your L3 question turned a hidden AI feature into a controlled decision: renew the product, hold one feature until its provider is assessed.",
          branch: [
            { who: "dana", say: "I'll ask the vendor now.",
              action: { aid: "vendor", label: "Ask the vendor", note: true, a: "Powered by a third-party model provider via API. Ticket text, including customer details, is sent. Admins can turn it off per team. Data is kept 30 days." } },
            { who: "raj", say: "So customer data goes to a fourth party we've never assessed." },
            { who: "you", say: "Let's renew with Smart Reply off until we've assessed the provider, and add a clause requiring notice of new AI features." },
            { who: "dana", say: "So the renewal goes ahead, and only one feature waits?" },
            { who: "you", say: "Exactly. Two weeks for one feature, not the whole contract." }
          ] }
      ] },
      { end: true, takeaway: "An approved app can gain every layer of the AI stack in a single release. The question isn't \"is this an AI app?\" but \"which layers of AI does it now contain, and which of our data reaches them?\"", terms: ["Embedded AI", "Model provider (fourth party)", "AI gateway"], sec: 1 }
    ]
  },
  keyQs: [
    { lv: 1, when: "Someone says \"we're doing AI\"", q: "Which layer do you mean: the model, the data, the integration, or the app people use?", sec: 0 },
    { lv: 1, when: "Someone mentions \"the AI platform\"", q: "Which product do you mean by 'platform'?", sec: 0 },
    { lv: 1, when: "A product comes up in a review", q: "Is this something we build on a model, or a vendor feature that hides the model?", sec: 1 },
    { lv: 2, when: "An approved app announces an AI feature", q: "Which layers of AI does this product now contain, and which of our data reaches them?", sec: 1 },
    { lv: 2, when: "A team says \"we use GPT\"", q: "Through which route: the consumer app, an enterprise license, an API, or a cloud platform?", sec: 0 },
    { lv: 2, when: "Someone proposes a new model integration", q: "Does the traffic go through a central gateway where we can see and control it?", sec: 2 },
    { lv: 3, when: "A new AI use case reaches intake", q: "Which layers does it touch, and which of those has no control point?", sec: 2 },
    { lv: 3, when: "Nobody in a steering meeting owns an AI risk", q: "Who owns the controls at each layer: Cyber, Risk, Legal or Audit?", sec: 3 },
    { lv: 3, when: "An AI feature causes an incident", q: "Can we trace the prompt, the retrieved context, the tool calls and the output?", sec: 2 },
    { lv: 3, when: "A vendor pitches an \"end-to-end AI platform\"", q: "Which layer is it strongest in, and which does it only claim to cover?", sec: 0 }
  ],
  cando: {
    1: ["I can name the six layers of the enterprise AI stack.", "I can say which layer a given product or team sits in."],
    2: ["I can explain how embedded AI in SaaS changes what we inherit.", "I can explain what an AI gateway and guardrails do."],
    3: ["I can map a proposed AI solution to the layers and spot where controls are missing.", "I can tell when two stakeholders are talking about different layers and redirect the conversation."],
    4: ["I can recommend where an enterprise should place central control points.", "I can design an ownership split across Cyber, Risk, Legal and Audit by layer."]
  },
  // Leveled bank approved 2 Dec 2026. 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    { id: "d02-1a", lv: 1, q: "What is an AI gateway?", opts: ["A cloud platform that hosts models, such as AWS Bedrock", "The network address an application sends its model requests to", "A central proxy that all internal model calls pass through, for routing, logging, data loss prevention and cost tracking", "A firewall that blocks employees from public chatbots"], a: 2,
      term: "AI gateway", def: "A central proxy for model calls providing routing, logging, policy, DLP and cost control.", sec: 2, card: "AI gateway",
      why: "The first option is a model access route and the second is an inference endpoint, both real terms that get confused with a gateway. A gateway is a control point, not a model host.",
      twin: { q: "Your company wants one place where every internal call to an AI model is logged, checked for sensitive data and charged to the right team. What is that place?", opts: ["Each team's own monitoring dashboard", "A central checkpoint that all AI traffic passes through", "The model provider's admin console", "The contract with the AI vendor"], a: 1,
        why: "Only a single shared checkpoint sees all traffic. Team dashboards and a provider's console each see only part of it." } },
    { id: "d02-1b", lv: 1, q: "What are guardrails?", opts: ["Rules built into the model's weights during training", "Input and output checks around a model that enforce policy, such as blocking personal data or off-topic requests", "The acceptable-use terms in the vendor contract", "Rate limits that cap how many requests a team can send"], a: 1,
      term: "Guardrails", def: "Input and output checks around a model that enforce policy, such as PII filtering or topic limits.", sec: 2, card: "Guardrails",
      why: "Guardrails sit around the model, not inside it. Rate limits are a gateway feature, not a guardrail.",
      twin: { q: "A support chatbot blocks a credit card number before it reaches the model, and stops any reply that mentions a competitor before the customer sees it. What are these?", opts: ["Changes to how the model was trained", "Clauses in the vendor contract", "Filters that check what goes into the model and what comes out", "The chatbot's screen design"], a: 2,
        why: "Checking what goes in and what comes out is exactly what guardrails do." } },
    { id: "d02-1c", lv: 1, q: "Which layer of the stack is about what the model can see, such as documents, databases and retrieval indexes?", opts: ["Integration & orchestration", "Applications", "Controls", "Data & knowledge"], a: 3,
      term: "Data & knowledge layer", def: "What the model can see: documents, databases, systems of record and retrieval indexes.", sec: 0, card: "Data & knowledge layer",
      why: "Integration is about how the model connects to tools and who controls the steps; data & knowledge is what it can see." },
    { id: "d02-1d", lv: 1, q: "What is \"embedded AI\"?", opts: ["AI built into a product that isn't marketed as an AI product", "AI that runs on a device instead of in the cloud", "A model a company trains and hosts itself", "A chatbot added to the company intranet"], a: 0,
      term: "Embedded AI", def: "AI capability built into a product that is not marketed as an AI product.", sec: 1, card: "Embedded AI",
      why: "The defining feature is that it's hidden inside something sold as \"not AI\", which is why it slips past intake." },

    { id: "d02-2a", lv: 2, q: "An HR system approved two years ago as \"non-AI\" adds an AI r\u00e9sum\u00e9 summarizer in a routine release. Why does that matter?", opts: ["It doesn't: the original approval covers future releases", "Only the user interface changed", "The product may now contain a model provider, new data flows and retrieval that the original assessment never covered", "It only matters if the vendor markets the feature as AI"], a: 2,
      term: "Embedded AI", def: "AI capability built into a product that is not marketed as an AI product.", sec: 1, card: "Embedded AI",
      why: "When AI is embedded, the lower layers of the stack move inside the vendor's product. You inherit them without seeing them." },
    { id: "d02-2b", lv: 2, q: "What's the difference between an AI gateway and guardrails?", opts: ["They're two names for the same thing", "Gateways are for outside vendors; guardrails are for internal apps", "Guardrails live inside the model; gateways live in the network", "A gateway is the single point all model traffic passes through; guardrails are the checks on what goes in and comes out"], a: 3,
      term: "AI gateway vs. guardrails", def: "A gateway is the central checkpoint for model traffic. Guardrails are the input and output checks, often applied at the gateway.", sec: 2, card: "AI gateway",
      why: "They work together, and a gateway is often where guardrails are applied. One is the checkpoint; the other is the inspection done there." },
    { id: "d02-2c", lv: 2, q: "A team says \"we use GPT\". Why does it matter whether that's the consumer app, an enterprise license, an API or a cloud platform?", opts: ["Each route comes with different data terms, controls and visibility, so the same model can carry very different risk", "It doesn't matter: it's the same model either way", "Only the price is different", "Cloud-platform versions are weaker copies of the model"], a: 0,
      term: "Access route", def: "How you reach a model: consumer app, enterprise license, API, cloud platform or self-hosted. Each carries its own terms and controls.", sec: 0, card: "Access route",
      why: "The model's name says nothing about retention, training on your data, or admin controls; the route does." },
    { id: "d02-2d", lv: 2, q: "In most enterprises, who owns the controls layer?", opts: ["Cybersecurity owns all of it", "It's split: Cyber owns technical controls and testing, Risk/GRC owns risk assessment and acceptance, Legal interprets regulation, and Internal Audit gives independent assurance", "The product team that built the application", "The model provider"], a: 1,
      term: "Controls layer", def: "Security, guardrails, evaluation, monitoring, logging and governance.", sec: 3, card: "Controls layer",
      why: "No single team owns controls. Knowing the split is how you route a question to the right owner instead of to whoever is in the room." },

    { id: "d02-3a", lv: 3, q: "In one week the CIO says \"we're standardizing on one AI platform\", a business unit says \"our AI platform is live\", and Cyber says \"the AI platform needs a pen test\". What's the best first move?", opts: ["Schedule the pen test, since security comes first", "Tell leadership the company has three competing platforms", "Ask each person which product they mean, and map each one to a layer: model access, business application, or integration", "Ask the main vendor for its platform architecture diagram"], a: 2,
      term: "Six layers", def: "Models, data & knowledge, integration & orchestration, applications, controls, operating model.", sec: 0,
      why: "\"Platform\" here likely means three different layers. Until each is named and placed, any action (a pen test, an escalation) may land on the wrong thing." },
    { id: "d02-3b", lv: 3, q: "A renewal questionnaire for an approved CRM asks \"Does the product use AI? Y/N\". The vendor ticks No, but the release notes mention \"smart email drafting\". What's the most revealing follow-up?", opts: ["Which model provider is behind the drafting feature, and which of our data reaches it?", "Accept the No: the vendor has attested to it", "Ask the vendor to remove the feature before renewal", "Rate the vendor high risk straight away"], a: 0,
      term: "Model provider", def: "The company supplying the underlying model, often a fourth party behind your SaaS vendor.", sec: 1, card: "Model provider",
      why: "Drafting text means a model is being called somewhere. A yes/no question can't catch embedded AI; asking which layers it contains and what data reaches them can. Removing the feature or rating it high risk acts before you know anything." },
    { id: "d02-3c", lv: 3, q: "Three teams call three different model providers directly from their apps, each with its own API key. Leadership asks how much is being spent and whether customer data is being sent. What's the strongest structural fix?", opts: ["Ask each team for a monthly usage spreadsheet", "Standardize everyone on a single model provider", "Add guardrails inside each team's app", "Route all model calls through a central AI gateway that logs them, checks for sensitive data and tracks cost"], a: 3,
      term: "AI gateway", def: "A central proxy for model calls providing routing, logging, policy, DLP and cost control.", sec: 2, card: "AI gateway",
      why: "Spreadsheets aren't evidence and per-app guardrails stay fragmented. Even one provider doesn't give you central visibility. A gateway answers both of leadership's questions in one place." },
    { id: "d02-3d", lv: 3, q: "A project team says, \"Don't worry, we're using ChatGPT Enterprise, not the free one.\" What's the most precise follow-up for your review?", opts: ["Great: enterprise versions are approved by default", "Which of our data will go into it, what do the enterprise terms say about retention and training, and is it connected to any of our systems?", "Is ChatGPT generative or agentic?", "Could we use a different provider instead?"], a: 1,
      term: "Access route", def: "How you reach a model. Each route carries its own terms and controls.", sec: 0, card: "Access route",
      why: "\"Enterprise\" names the route but doesn't settle the risk. The route's terms, the data going in and any connections to your systems do." }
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
    { t: "Inference endpoint", d: "The network address where an application sends requests to a model." },
    { t: "Access route", d: "How you reach a model: consumer app, enterprise license, API, cloud platform or self-hosted. Each carries its own data terms and controls." },
    { t: "Data & knowledge layer", d: "What the model can see: documents, databases, systems of record and retrieval indexes." },
    { t: "Controls layer", d: "Security, guardrails, evaluation, monitoring, logging and governance. Ownership is split across Cyber, Risk/GRC, Legal and Audit." }
  ],
  refs: []
});
