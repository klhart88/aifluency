// D12 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "tprm", code: "D12", phase: "D", title: "Third-Party & Embedded AI Risk",
  roles: ["gr", "cy"], nist: ["MAP", "GOVERN"],
  why: "All application onboarding runs through Fraud/Risk. Most enterprise AI arrives through vendors, and much of it arrives after approval. This domain is the heart of the opportunity you're exploring.",
  primer: [
    { h: "From \"is it AI?\" to \"what AI exposure does it carry?\"", body: `
<p>Classifying applications as AI or non-AI is losing meaning. Use an <b>AI exposure taxonomy</b> instead (this is the one from your discovery brief):</p>
<div class="tbl"><table><thead><tr><th>Exposure type</th><th>Example</th></tr></thead><tbody>
<tr><td>Native AI</td><td>The product <i>is</i> an AI tool (a chatbot, an AI writing assistant)</td></tr>
<tr><td>Embedded AI</td><td>A conventional app with AI features (CRM with AI summaries)</td></tr>
<tr><td>External AI service / API</td><td>The app sends your data to a model provider</td></tr>
<tr><td>Grounding / RAG</td><td>AI can retrieve your enterprise data as context</td></tr>
<tr><td>Autonomous actions</td><td>AI can change records, send messages, execute transactions</td></tr>
<tr><td>Vendor feature updates</td><td>AI added or expanded after approval, often default-on</td></tr>
</tbody></table></div>` },
    { h: "Scoping dimensions for intake", body: `
<ul>
<li><b>AI functionality</b>: does it include, invoke or enable AI, including optional features?</li>
<li><b>Grounding / data access</b>: which repositories and records can AI retrieve?</li>
<li><b>Identity / permissions</b>: whose credentials govern retrieval and actions?</li>
<li><b>Data movement</b>: where are prompts, retrieved data and outputs processed, stored and retained?</li>
<li><b>Autonomy / impact</b>: does AI recommend, decide, execute, or change business records?</li>
<li><b>Third parties</b>: which model providers, connectors and subprocessors are involved?</li>
<li><b>Change triggers</b>: how will new AI features, models, connectors and grounding scopes be detected?</li>
</ul>
<p>Write questions so a business submitter can answer them, and so "I don't know" routes to a specialist instead of to "no AI".</p>` },
    { h: "Don't rely on declarations alone", body: `
<p>Vendors under-declare, and business submitters often don't know. Validation sources:</p>
<ul>
<li>Vendor trust centers, AI documentation and published subprocessor lists, where model providers often appear</li>
<li>Product release notes and admin console settings</li>
<li>Data processing agreements and AI addenda</li>
<li>Questionnaire content specifically on AI (industry questionnaires have added AI sections)</li>
<li>Technical signals: network traffic to known model-provider endpoints, OAuth scopes requested</li>
</ul>` },
    { h: "Contract terms that matter", body: `
<ul>
<li>No training or "product improvement" use of your data without consent</li>
<li>Retention limits for prompts and outputs</li>
<li>Disclosure of model providers and other subprocessors, with notice of changes</li>
<li><b>Notice of material AI changes</b>, and the ability to disable features before they go live</li>
<li>Data residency</li>
<li>Security incident notification, including AI-specific incidents</li>
<li>IP indemnification for outputs</li>
<li>Audit and assessment rights</li>
</ul>` },
    { h: "Fourth-party and continuous risk", body: `
<p>Your vendor's model provider is a <b>fourth party</b>. You inherit its outages, policy changes and data handling. An approval is a snapshot. AI risk needs <b>material-change triggers</b>: new AI features, model provider changes, new connectors or grounding scope, and contract renewals. Some organizations ask for an <b>AI bill of materials (AI-BOM)</b>: models, datasets and components used.</p>` }
  ],
  keyQs: [
    "Which of the six exposure types does this product carry, today and on its roadmap?",
    "Which model providers are subprocessors?",
    "Is any AI feature default-on, and can we disable it?",
    "What would tell us the vendor added or expanded AI after approval?",
    "Who validates the vendor's AI declaration, and how?"
  ],
  cando: {
    1: ["I can explain why 'AI vs. non-AI' classification is insufficient.", "I can define fourth-party risk and default-on features."],
    2: ["I can explain the six AI exposure types and seven scoping dimensions.", "I can list the key AI contract terms."],
    3: ["I can draft intake questions that capture AI exposure for non-technical submitters.", "I can identify how to validate vendor AI declarations."],
    4: ["I can design an AI-aware vendor lifecycle with reassessment triggers.", "I can propose a shared AI classification that Fraud/Risk and Cyber both use."]
  },
  quiz: [
    { q: "An approved note-taking app adds default-on AI summaries in a release. What's the right response?", opts: ["Nothing; it was approved", "Treat it as a material change and trigger reassessment", "Ban the app", "Wait for the annual review"], a: 1, why: "New AI functionality changes data flows and exposure after approval." },
    { q: "Where do model providers often appear in vendor documentation?", opts: ["Marketing brochure", "Published subprocessor lists", "Pricing page", "Careers page"], a: 1, why: "Model providers that process customer data are typically listed as subprocessors." },
    { q: "What is the best intake design for 'Does this product use AI?'", opts: ["Yes/No only", "Specific capability questions, with 'unsure' routed to a specialist", "Skip the question", "Ask only the vendor's sales rep"], a: 1, why: "Specific questions and specialist routing reduce false 'no AI' answers." },
    { q: "Your vendor uses a model provider who changes data retention terms. This is:", opts: ["Not your concern", "Fourth-party risk you inherit", "First-party risk", "Concentration only"], a: 1, why: "Your vendor's suppliers are fourth parties whose changes flow through to you." }
  ],
  scenarios: [
    { title: "The quiet upgrade", setup: "A ticketing platform approved two years ago as low-risk announces \"AI Resolve\": it reads all historical tickets (including attachments) to suggest and auto-apply fixes, powered by an external model provider. It's opt-out, enabled next month.", ask: "Walk through how your process should handle this, end to end.", points: [
      "Detection: how did we learn of it? (Release notes, admin notice.) Is there a reliable trigger?",
      "Exposure types: embedded AI + external model API + grounding over historical tickets + autonomous actions (auto-apply).",
      "Data: tickets and attachments may contain credentials, PII and security details, sent to a fourth party.",
      "Routing: Fraud/Risk reassessment with Cyber AI testing triggered by autonomy + grounding.",
      "Interim control: disable (opt out) until assessed; confirm admin setting.",
      "Contract: no-training terms, retention, subprocessor notice.",
      "Record outcome and evidence; update inventory and next review date."
    ] }
  ],
  pitches: [
    { claim: "Our AI features are optional and fully secure; there's nothing new for your risk team to review.", translate: "AI was added; the vendor would rather avoid a reassessment.", missing: ["Are features default-on or default-off?", "Which model providers process our data, under what terms?", "What data can the features retrieve?", "What notice will we get of future AI changes?"] }
  ],
  terms: [
    { t: "AI exposure taxonomy", d: "Classifying how an application carries AI risk: native, embedded, external API, grounding, autonomous actions, vendor updates." },
    { t: "Embedded AI", d: "AI features inside a product not marketed as AI." },
    { t: "Fourth-party risk", d: "Risk from your vendor's own suppliers, such as its model provider." },
    { t: "Subprocessor", d: "A third party your vendor uses to process your data." },
    { t: "Default-on feature", d: "Functionality enabled automatically unless an admin opts out." },
    { t: "Material change trigger", d: "An event (new AI feature, provider, data scope) that requires reassessment." },
    { t: "AI-BOM", d: "AI bill of materials: a record of models, datasets and components in a system." },
    { t: "Trust center", d: "A vendor's public portal for security, privacy and compliance documentation." },
    { t: "Vendor declaration", d: "The vendor's self-reported answers. They need validation for AI." }
  ],
  refs: []
});
