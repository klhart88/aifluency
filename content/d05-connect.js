// D05 content. Loaded after js/core.js, before js/app.js.
// ---------- Curriculum part 2: Build & operate ----------
DOMAINS.push({
  id: "connect", code: "D05", phase: "B", title: "Connectivity, Identity & Deployment",
  roles: ["cy", "gr"], nist: ["MAP", "MANAGE"],
  why: "Your IAM background is an advantage here. In AI, the decisive control question is usually identity: who the AI acts as, and with what reach.",
  primer: [
    { h: "Levels of connectivity", body: `
<div class="tbl"><table><thead><tr><th>Level</th><th>What it looks like</th><th>Key risk question</th></tr></thead><tbody>
<tr><td>0</td><td>Public consumer AI tools</td><td>Is company data leaking? (shadow AI)</td></tr>
<tr><td>1</td><td>Enterprise-licensed AI: SSO, no training on your data, retention controls</td><td>Are contract terms and settings right?</td></tr>
<tr><td>2</td><td>Connected to enterprise data through connectors or RAG</td><td>Does it respect existing permissions?</td></tr>
<tr><td>3</td><td>Embedded via API into your own applications and processes</td><td>Is quality monitored at scale?</td></tr>
<tr><td>4</td><td>Agents with write/action access across systems</td><td>What is the blast radius if it's wrong or manipulated?</td></tr>
<tr><td>5</td><td>Multi-agent and cross-organization agent-to-agent</td><td>Who is accountable? How is identity verified?</td></tr>
</tbody></table></div>` },
    { h: "Deployment models", body: `
<ul>
<li><b>Vendor SaaS / direct API</b>: fastest, with data processed at the vendor.</li>
<li><b>Through your cloud provider</b> (AWS Bedrock, Azure, Google Vertex): uses existing contracts, regions and network controls.</li>
<li><b>Private networking</b>: model endpoints reached over private links rather than the public internet.</li>
<li><b>Self-hosted open-weight models</b>: maximum control, maximum burden (patching, scaling, security of the model itself).</li>
</ul>
<p>Contract features to know: <b>no training on customer data</b>, <b>zero data retention</b> options, <b>data residency</b> (where processing happens), and subprocessor lists.</p>` },
    { h: "Identity: the decisive control", body: `
<ul>
<li><b>User-delegated access</b> (for example OAuth on-behalf-of): the AI acts as the signed-in user with only that user's rights. Exposure is bounded by existing entitlements.</li>
<li><b>Service account / app identity</b>: the AI acts under its own broad credentials. Convenient, and it can bypass per-user controls.</li>
<li><b>Non-human identities (NHI)</b>: agents, bots and service accounts now outnumber people in many environments. They need owners, least privilege, credential rotation, access reviews and deprovisioning, the same lifecycle you apply to people.</li>
<li><b>Token scope</b>: what an OAuth grant actually allows. Broad scopes such as "read all mail" deserve scrutiny.</li>
<li><b>Secrets</b>: API keys for model providers must live in a vault, not in code or bot scripts.</li>
</ul>` },
    { h: "Shadow AI", body: `<p>Unapproved AI use includes consumer chatbots, browser extensions, meeting bots joining calls, and personal API keys. Detection comes from network and CASB logs, expense reports, OAuth grant reviews and SaaS discovery. Policy alone does not find it; telemetry does.</p>` }
  ],
  keyQs: [
    "Does the AI act as the user or as a service identity?",
    "What OAuth scopes were granted, and who approved them?",
    "Is this instance enterprise-licensed with no-training and retention terms?",
    "Where is data processed, and through which subprocessors?",
    "Who owns this non-human identity and reviews its access?"
  ],
  cando: {
    1: ["I can describe levels of AI connectivity from consumer use to multi-agent.", "I can define shadow AI and non-human identity."],
    2: ["I can explain user-delegated vs. service-account access and why it matters.", "I can explain the main deployment models and their trade-offs."],
    3: ["I can assess an integration's identity design and flag over-broad scopes.", "I can identify which connectivity level a request sits at and the right review depth."],
    4: ["I can define enterprise standards for AI identities and their access reviews.", "I can propose a shadow AI detection and enablement approach."]
  },
  quiz: [
    { q: "Why does user-delegated access generally reduce AI data exposure?", opts: ["It's faster", "The AI can only reach what that user is already entitled to", "It removes the need for logging", "It encrypts the model"], a: 1, why: "Delegation bounds AI reach to the user's existing entitlements." },
    { q: "Which is the best example of a non-human identity?", opts: ["A contractor", "A service account used by an AI agent", "A shared mailbox's human owner", "An SSO login page"], a: 1, why: "Agent and bot credentials are non-human identities needing lifecycle governance." },
    { q: "What does 'zero data retention' typically mean in an AI contract?", opts: ["The model forgets its training", "The provider doesn't store prompts or outputs beyond processing the request", "No logs are kept by you", "Data is deleted after a year"], a: 1, why: "ZDR means the provider doesn't keep request content after processing, subject to the specific terms." },
    { q: "Which source is most useful for discovering shadow AI?", opts: ["The acceptable use policy", "Network/CASB logs and OAuth grant reviews", "The org chart", "Vendor marketing"], a: 1, why: "Telemetry reveals actual use; policy only states intent." }
  ],
  scenarios: [
    { title: "The meeting bot", setup: "Staff have started inviting a free AI note-taker to Teams meetings. It joins as a participant, records, and emails summaries to all attendees, including external guests.", ask: "How do you assess and respond?", points: [
      "Shadow AI at level 0–1: consumer terms, unknown retention and training use.",
      "Recording consent obligations (some US states require all-party consent) and external attendee exposure.",
      "OAuth grants: did users connect calendars or mailboxes? Review and revoke scopes.",
      "Data: confidential discussions now sit with a third party; check its terms and subprocessors.",
      "Response: block or restrict, but offer an approved alternative so you don't just drive it further underground.",
      "Route through vendor intake if there's a business need."
    ] }
  ],
  pitches: [
    { claim: "Our assistant connects securely to all your systems with a single click.", translate: "Broad OAuth grants or a service account, set up quickly.", missing: ["What scopes does that one click grant?", "Does it act as each user or as a shared identity?", "How are tokens stored and rotated?", "Can admins restrict which systems it connects to?"] }
  ],
  terms: [
    { t: "Non-human identity (NHI)", d: "A credential used by software (a bot, agent or service account) rather than a person." },
    { t: "OAuth on-behalf-of", d: "A delegation pattern where an app acts with the signed-in user's permissions." },
    { t: "Token scope", d: "The specific permissions an access token grants." },
    { t: "Shadow AI", d: "AI tools used without organizational approval or visibility." },
    { t: "Zero data retention (ZDR)", d: "A provider commitment not to store request content after processing." },
    { t: "Data residency", d: "Where data is stored and processed geographically." },
    { t: "CASB", d: "Cloud access security broker: a tool that monitors and controls cloud and SaaS usage." },
    { t: "Least privilege", d: "Granting only the minimum access needed for a task." }
  ],
  refs: []
});
