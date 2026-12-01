// D04 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "data", code: "D04", phase: "A", title: "Data, Grounding & RAG",
  roles: ["cy", "gr"], nist: ["MAP", "MEASURE"],
  why: "This is your Fraud/Risk Director's core concern. Source grounding is how AI exposure spreads into ordinary applications. What AI can retrieve defines what it can leak.",
  primer: [
    { h: "How RAG works", body: `
<ol>
<li><b>Ingest</b>: connect to sources (SharePoint, Drive, CRM, ticketing, wikis).</li>
<li><b>Chunk</b>: split documents into passages.</li>
<li><b>Embed</b>: convert each passage to a vector that captures its meaning.</li>
<li><b>Index</b>: store vectors in a vector database or search index.</li>
<li><b>Retrieve</b>: at question time, find the most relevant passages.</li>
<li><b>Generate</b>: give those passages to the model to write an answer, ideally with citations.</li>
</ol>
<p>Each step creates a governance question. Which sources? Who can see what was indexed? Where is the index stored? How long is it kept?</p>` },
    { h: "Permissions decide exposure", body: `
<p>The critical question is whether retrieval respects each user's existing access (<b>permission trimming</b>) or runs through a service account that can see everything.</p>
<ul>
<li><b>Permission-aware</b>: users only get answers drawn from content they could already open. Risk is bounded by your existing access model.</li>
<li><b>Service-account retrieval</b>: the AI can surface content the user should never see.</li>
</ul>
<p>Even permission-aware AI exposes <b>oversharing</b>. Files that were technically accessible but practically hidden, such as an "everyone" link on a salary spreadsheet, become one question away. Enterprise copilots turn old access hygiene debt into live exposure.</p>` },
    { h: "Why grounding changes an application's risk profile", body: `
<p>Your existing intake asks whether an application is AI. The better question is what information an AI feature can reach. A conventional HR, CRM or ticketing system that adds "ask anything about your data" now has:</p>
<ul>
<li>a new copy of data in an embedding index, possibly at a vendor or its model provider;</li>
<li>a new access path that may not follow the app's original role model;</li>
<li>outputs that blend sources and can be wrong while citing real documents;</li>
<li>a scope that can grow every time someone adds a connector.</li>
</ul>
<p>Grounding reduces hallucination but does not guarantee correctness. Models can misread or over-generalize retrieved text.</p>` },
    { h: "Data readiness", body: `<p>AI quality is capped by data quality. Duplicate, outdated or contradictory documents produce confident, wrong answers. Data classification, labeling, retention and ownership are prerequisites, and usually the real bottleneck in AI programs.</p>` }
  ],
  keyQs: [
    "What sources can it retrieve from, and who decides when new ones are added?",
    "Does retrieval run as the user or as a service account?",
    "Where are embeddings and prompts stored, by whom, and for how long?",
    "How do we know the sources are current and authoritative?",
    "What would happen if it answered from an overshared file?"
  ],
  cando: {
    1: ["I can describe what RAG is.", "I can define grounding, embeddings and a vector database."],
    2: ["I can walk through the RAG pipeline and the governance question at each step.", "I can explain permission trimming vs. service-account retrieval."],
    3: ["I can assess a vendor's 'ask your data' feature for exposure and ask the right scoping questions.", "I can explain why enterprise copilots surface oversharing risk."],
    4: ["I can design intake questions that capture grounding scope and data exposure.", "I can recommend prerequisites (access hygiene, classification) before enabling grounded AI broadly."]
  },
  quiz: [
    { q: "What is the main new risk when enabling an enterprise copilot across existing file shares?", opts: ["The model will be slower", "It surfaces overshared content that users technically had access to", "It deletes old files", "It disables SSO"], a: 1, why: "Permission-aware AI makes existing oversharing instantly discoverable." },
    { q: "Retrieval runs under a single service account with read access to all HR documents. What is the concern?", opts: ["Higher token costs", "Users may receive answers drawn from documents they're not entitled to see", "Embeddings will be inaccurate", "None if the model is accurate"], a: 1, why: "Service-account retrieval bypasses per-user entitlements." },
    { q: "Does grounding guarantee correct answers?", opts: ["Yes, always", "No; models can still misread or blend sources", "Only with fine-tuning", "Only for short documents"], a: 1, why: "Grounding reduces hallucination but doesn't eliminate misinterpretation." },
    { q: "Which is a change trigger that should prompt reassessment of a grounded AI feature?", opts: ["A new user joins", "A new data connector or repository is added to its retrieval scope", "The logo changes", "A user asks a new question"], a: 1, why: "Expanding retrieval scope changes data exposure materially." }
  ],
  scenarios: [
    { title: "\"Ask anything about your people\"", setup: "Your HR platform vendor announces an AI assistant, default-on next quarter, that answers employee and manager questions grounded in \"all your HR documents and records\".", ask: "What do you need to know to scope the exposure?", points: [
      "Exact retrieval scope: which repositories and record types (compensation, performance, medical/leave)?",
      "Permission model: does it honor HR role-based access per record, or a service identity?",
      "Where are prompts, embeddings and outputs processed and stored, and which model provider (fourth party) is involved?",
      "Retention and training: are your data or prompts used to train or improve models?",
      "Can admins restrict scope or disable it; is it default-on?",
      "Treat as a material change to an approved app and trigger reassessment.",
      "Evidence needed: vendor documentation, admin console settings, contract terms."
    ] }
  ],
  pitches: [
    { claim: "Our AI is fully grounded in your data, so it never hallucinates.", translate: "Uses RAG; reduces but does not eliminate wrong answers.", missing: ["What retrieval scope, and does it respect per-user permissions?", "What are measured groundedness and accuracy rates on your content?", "How are citations shown so users can verify?", "Where are indexes stored and who can access them?"] }
  ],
  terms: [
    { t: "RAG (retrieval-augmented generation)", d: "Retrieving relevant content at question time and supplying it to the model to generate an answer." },
    { t: "Grounding", d: "Tying model output to supplied, verifiable sources." },
    { t: "Embedding", d: "A numeric vector representing the meaning of text, used for semantic search." },
    { t: "Vector database", d: "A store optimized for searching embeddings. It often holds sensitive copies of content." },
    { t: "Chunking", d: "Splitting documents into passages for indexing and retrieval." },
    { t: "Permission trimming", d: "Filtering retrieval results to what the requesting user is entitled to see." },
    { t: "Oversharing", d: "Content accessible to more people than intended. AI search makes it easy to find." },
    { t: "Connector", d: "An integration that lets an AI system read from or act on another system." },
    { t: "Data lineage", d: "Tracing where data came from and how it moved and changed." }
  ],
  refs: []
});
