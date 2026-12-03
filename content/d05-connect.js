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
  // "In practice" scene (v2 template).
  scene: {
    "title": "The meeting bot",
    "product": "NoteGenie",
    "idle": "NoteGenie: AI meeting notes",
    "intro": "Your team's weekly call is starting. An attendee nobody recognizes has joined: \"NoteGenie Notetaker\". Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "tom",
        "name": "Tom",
        "role": "Sales manager",
        "tone": "c1"
      },
      {
        "id": "aisha",
        "name": "Aisha",
        "role": "Identity engineer",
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
        "who": "tom",
        "say": "Oh, that's mine. NoteGenie writes up all my calls. I signed up last week with my work account. It's brilliant."
      },
      {
        "who": "aisha",
        "say": "Can I see what you allowed it to do?",
        "action": {
          "aid": "access",
          "label": "Show NoteGenie's access",
          "note": true,
          "a": "NoteGenie (free plan). Signed in with Tom's work account. Allowed to: read and send all mail, read all calendars you can see, join your meetings automatically, open files shared in meetings."
        }
      },
      {
        "who": "aisha",
        "say": "That's a very broad grant on a work account."
      },
      {
        "who": "you",
        "think": "It's on every call Tom joins, customer calls included. Where does it all go?"
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Is NoteGenie an approved tool?",
            "note": "Checks it against policy.",
            "outcome": "Your L1 question got the policy answer, but uninstalling didn't revoke the grant, and nobody looked for anyone else using it.",
            "branch": [
              {
                "who": "aisha",
                "say": "No. It's not on the approved list."
              },
              {
                "who": "tom",
                "say": "Sorry, I'll uninstall it right now."
              },
              {
                "cap": "Uninstalling the app doesn't revoke the permissions Tom granted. A month later, a routine review checks.",
                "action": {
                  "aid": "review1",
                  "label": "Show the OAuth review",
                  "note": true,
                  "a": "OAuth review: NoteGenie still holds \"read and send all mail\" for Tom and 37 other employees. It joined 412 meetings last month, 60 of them with customers."
                }
              },
              {
                "who": "aisha",
                "say": "Thirty-eight people, and Tom's grant was never actually removed."
              }
            ]
          },
          {
            "lv": 2,
            "q": "What scopes did it get, and where does it keep the recordings and transcripts?",
            "note": "Looks at its reach and where the data goes.",
            "outcome": "Your L2 question exposed the reach and the data terms, and Tom's access was fixed. But nobody checked the telemetry for everyone else.",
            "branch": [
              {
                "who": "aisha",
                "say": "Read and send all mail, and every calendar. Their free-plan terms say recordings are kept indefinitely and may be used to improve their models."
              },
              {
                "who": "aisha",
                "say": "I'll revoke Tom's grant now."
              },
              {
                "cap": "Tom's access is fixed. Nobody asks whether anyone else has signed up.",
                "action": {
                  "aid": "review2",
                  "label": "Show next month's OAuth review",
                  "note": true,
                  "a": "OAuth review: NoteGenie holds mail and calendar access for 37 other employees. It joined 380 meetings last month, 52 of them with customers."
                }
              },
              {
                "who": "tom",
                "say": "I wasn't the only one. I was just the one who got noticed."
              }
            ]
          },
          {
            "lv": 3,
            "q": "Can we revoke the grant, check the OAuth and meeting logs for anyone else using it, and offer an approved notetaker with enterprise terms?",
            "note": "Fixes the grant, finds the rest with telemetry, and gives people a safe option.",
            "outcome": "Your L3 question used telemetry to find the full spread, removed every grant, and gave people an approved tool, so the need didn't go back underground.",
            "branch": [
              {
                "who": "aisha",
                "say": "I'll run the grant review now.",
                "action": {
                  "aid": "review3",
                  "label": "Run the OAuth grant review",
                  "note": true,
                  "a": "OAuth review: 38 employees granted NoteGenie mail and calendar access. 412 meetings joined last month, 60 of them with customers."
                }
              },
              {
                "who": "aisha",
                "say": "Revoking all 38 now, and turning off self-service consent for unapproved apps."
              },
              {
                "who": "you",
                "say": "And let's give people the approved notetaker: single sign-on, no training on our data, and 30-day retention."
              },
              {
                "who": "tom",
                "say": "So I keep my notes, just from a tool we trust."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "Policy alone doesn't find shadow AI; telemetry does. With any AI tool, identity is the control: check who it acts as, what scope it holds, and where its data goes.",
        "terms": [
          "Shadow AI",
          "Token scope",
          "Non-human identity (NHI)"
        ],
        "sec": 2
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "An AI tool shows up in a meeting or an app",
      "q": "Is this tool approved, and who signed it up?",
      "sec": 3
    },
    {
      "lv": 1,
      "when": "Someone says \"it just uses my login\"",
      "q": "Does it act as you, or under its own service identity?",
      "sec": 2
    },
    {
      "lv": 1,
      "when": "A vendor says \"it's the enterprise version\"",
      "q": "Do the terms include no training on our data and a retention limit?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "An AI app asks for permissions",
      "q": "What scopes is it requesting, and does it need all of them?",
      "sec": 2
    },
    {
      "lv": 2,
      "when": "A team is choosing how to reach a model",
      "q": "Direct vendor API, our cloud provider, or self-hosted, and why?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "Someone asks how we'd know about unapproved AI",
      "q": "What telemetry would show it: CASB logs, OAuth grants, expense reports?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "An agent will get write access across systems",
      "q": "What's the blast radius if it's wrong or manipulated?",
      "sec": 0
    },
    {
      "lv": 3,
      "when": "A bot or agent account is created",
      "q": "Who owns this non-human identity, and when is its access reviewed?",
      "sec": 2
    },
    {
      "lv": 3,
      "when": "An integration needs a model provider's API key",
      "q": "Where is the key stored, and how is it rotated?",
      "sec": 2
    },
    {
      "lv": 3,
      "when": "A vendor's AI will process our data",
      "q": "Where is it processed, through which subprocessors, and how long is it kept?",
      "sec": 1
    }
  ],
  cando: {
    1: ["I can describe levels of AI connectivity from consumer use to multi-agent.", "I can define shadow AI and non-human identity."],
    2: ["I can explain user-delegated vs. service-account access and why it matters.", "I can explain the main deployment models and their trade-offs."],
    3: ["I can assess an integration's identity design and flag over-broad scopes.", "I can identify which connectivity level a request sits at and the right review depth."],
    4: ["I can define enterprise standards for AI identities and their access reviews.", "I can propose a shadow AI detection and enablement approach."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d05-1a",
      "lv": 1,
      "q": "What is a non-human identity (NHI)?",
      "opts": [
        "An anonymous visitor who hasn't signed in",
        "An identity used by software, such as an agent, bot or service account, rather than a person",
        "A guest account for an outside contractor",
        "A shared team mailbox"
      ],
      "a": 1,
      "term": "Non-human identity (NHI)",
      "def": "An identity used by an agent, bot, integration or service account rather than a person.",
      "sec": 2,
      "card": "Non-human identity (NHI)",
      "why": "Agents, bots and service accounts now outnumber people in many environments, and they need the same lifecycle controls people get.",
      "twin": {
        "q": "Your company has 4,000 employees but 11,000 accounts. Most of the extra accounts are used by bots, scripts, integrations and AI agents. What are those extra accounts?",
        "opts": [
          "Identities used by software rather than people",
          "Duplicate accounts for employees",
          "Accounts belonging to former staff",
          "Test accounts created by IT"
        ],
        "a": 0,
        "why": "Accounts used by software are non-human identities, and they need owners and reviews just like people's accounts."
      }
    },
    {
      "id": "d05-1b",
      "lv": 1,
      "q": "What is shadow AI?",
      "opts": [
        "AI that runs in the background with no user interface",
        "A backup copy of a model kept for recovery",
        "Unapproved AI use, such as consumer chatbots, browser extensions or meeting bots",
        "AI tools used by attackers"
      ],
      "a": 2,
      "term": "Shadow AI",
      "def": "Unapproved use of AI tools, such as consumer chatbots, extensions, meeting bots or personal API keys.",
      "sec": 3,
      "card": "Shadow AI",
      "why": "Shadow AI is about approval and visibility, not about how the AI runs.",
      "twin": {
        "q": "An employee pastes customer emails into a free chatbot on their phone to draft replies faster. IT never approved the tool and doesn't know it's being used. What is this?",
        "opts": [
          "An approved pilot",
          "AI use the company hasn't approved and can't see",
          "A normal data backup",
          "A company-wide AI rollout"
        ],
        "a": 1,
        "why": "Unapproved, invisible AI use is exactly what shadow AI means."
      }
    },
    {
      "id": "d05-1c",
      "lv": 1,
      "q": "On the connectivity scale, what marks level 4?",
      "opts": [
        "Public consumer AI tools",
        "Enterprise-licensed AI with single sign-on",
        "AI connected to company data through connectors or RAG",
        "Agents with write and action access across systems"
      ],
      "a": 3,
      "term": "Connectivity levels",
      "def": "From 0 (public consumer tools) to 5 (multi-agent, cross-organization). Each level adds reach and a new risk question.",
      "sec": 0,
      "why": "Level 4 is where AI can change things, so the key question becomes the blast radius if it's wrong or manipulated."
    },
    {
      "id": "d05-1d",
      "lv": 1,
      "q": "In an AI contract, what does \"zero data retention\" mean?",
      "opts": [
        "The provider doesn't store your prompts and outputs after processing them",
        "The model forgets the conversation partway through a session",
        "Your data is deleted from your own systems",
        "The provider keeps your data but encrypts it"
      ],
      "a": 0,
      "term": "Zero data retention (ZDR)",
      "def": "A contract option where the provider doesn't keep prompts or outputs after processing.",
      "sec": 1,
      "card": "Zero data retention (ZDR)",
      "why": "ZDR is a contract and configuration term about the provider's storage, not about how the model behaves in a conversation."
    },
    {
      "id": "d05-2a",
      "lv": 2,
      "q": "What's the difference between user-delegated access (OAuth on-behalf-of) and a service account for an AI feature?",
      "opts": [
        "Delegated access is for staff; service accounts are for customers",
        "Service accounts are always more secure",
        "Delegated: the AI acts as the signed-in user with only that user's rights. Service account: the AI acts with its own broad credentials and can bypass per-user controls",
        "There's no real difference"
      ],
      "a": 2,
      "term": "OAuth on-behalf-of",
      "def": "The AI acts as the signed-in user, with only that user's rights.",
      "sec": 2,
      "card": "OAuth on-behalf-of",
      "why": "Delegated access keeps exposure within each person's existing entitlements. A broad service account can reach far more than any one user should."
    },
    {
      "id": "d05-2b",
      "lv": 2,
      "q": "Why does a broad OAuth scope such as \"read all mail\" deserve scrutiny?",
      "opts": [
        "The scope sets what the AI can actually reach, and a narrow tool rarely needs everything it asks for",
        "It slows down email delivery",
        "Scopes expire every day",
        "Only administrators can see scopes"
      ],
      "a": 0,
      "term": "Token scope",
      "def": "What an OAuth grant actually allows the app to do.",
      "sec": 2,
      "card": "Token scope",
      "why": "Approving a scope is handing over that reach. A meeting-notes tool asking to read and send all mail is asking for far more than it needs."
    },
    {
      "id": "d05-2c",
      "lv": 2,
      "q": "Why might a company reach a model through its cloud provider (such as AWS Bedrock or Azure) rather than the vendor's direct API?",
      "opts": [
        "Cloud versions of models are smarter",
        "It reuses the company's existing contracts, regions and network controls",
        "It's always cheaper",
        "Direct APIs can't be used by companies"
      ],
      "a": 1,
      "term": "Deployment model",
      "def": "How a model is reached: vendor SaaS or direct API, through your cloud provider, over private networking, or self-hosted.",
      "sec": 1,
      "card": "Deployment model",
      "why": "Same model, different wrapper: the cloud route brings the contracts, data regions and network controls you already have."
    },
    {
      "id": "d05-2d",
      "lv": 2,
      "q": "Why doesn't an acceptable-use policy on its own find shadow AI?",
      "opts": [
        "People never read policies",
        "Shadow AI can't be detected at all",
        "Only HR can find it",
        "A policy says what's allowed; finding actual use needs telemetry such as network and CASB logs, expense reports and OAuth grant reviews"
      ],
      "a": 3,
      "term": "CASB",
      "def": "Cloud access security broker: a tool that monitors and controls use of cloud apps.",
      "sec": 3,
      "card": "CASB",
      "why": "Policy alone does not find shadow AI; telemetry does."
    },
    {
      "id": "d05-3a",
      "lv": 3,
      "q": "A department's AI assistant reads SharePoint through a service account that can open every site. Each employee can only open some sites. What's the strongest fix?",
      "opts": [
        "Switch to user-delegated access, so the assistant acts with each person's own rights",
        "Tell staff not to ask about restricted topics",
        "Add a disclaimer to every answer",
        "Rotate the service account's password monthly"
      ],
      "a": 0,
      "term": "OAuth on-behalf-of",
      "def": "The AI acts as the signed-in user, with only that user's rights.",
      "sec": 2,
      "card": "OAuth on-behalf-of",
      "why": "A disclaimer or a password change leaves the reach exactly the same. Delegated access bounds the assistant by each user's existing entitlements."
    },
    {
      "id": "d05-3b",
      "lv": 3,
      "q": "The automation team's bots and agents use 60 service accounts. Half have no named owner, and several haven't been used in a year. What should happen?",
      "opts": [
        "Nothing: they aren't people",
        "Merge them into one admin account to simplify",
        "Treat them like people's accounts: assign owners, apply least privilege, rotate credentials, review access and remove unused ones",
        "Change all the passwords once"
      ],
      "a": 2,
      "term": "Non-human identity (NHI)",
      "def": "An identity used by an agent, bot, integration or service account rather than a person.",
      "sec": 2,
      "card": "Non-human identity (NHI)",
      "why": "Ownerless, unused accounts are standing access nobody watches. Non-human identities need the full lifecycle people get."
    },
    {
      "id": "d05-3c",
      "lv": 3,
      "q": "A developer's script calls a model provider with the API key pasted into the code, and the code sits in a shared repository. What's the first fix?",
      "opts": [
        "Make the repository private",
        "Move the key into a vault, rotate the exposed key, and scan for any others",
        "Shorten the key",
        "Add a comment asking people not to copy it"
      ],
      "a": 1,
      "term": "Secrets vault",
      "def": "A secure store for API keys and credentials, so they aren't kept in code or scripts.",
      "sec": 2,
      "card": "Secrets vault",
      "why": "Once a key has been in shared code, assume it's exposed: rotate it, and move every key into a vault."
    },
    {
      "id": "d05-3d",
      "lv": 3,
      "q": "A vendor's AI feature for European customer service processes data through subprocessors in three countries. What's the most precise question for your review?",
      "opts": [
        "How large is the vendor?",
        "Can we get a discount for signing early?",
        "Is the model open source?",
        "Where exactly is the data processed and stored, which subprocessors handle it, and do the terms include no training on our data and a retention limit?"
      ],
      "a": 3,
      "term": "Data residency",
      "def": "Where data is processed and stored, which matters for regulation and contracts.",
      "sec": 1,
      "card": "Data residency",
      "why": "Residency, subprocessors, no-training and retention are the contract features that decide data exposure. The other questions don't touch it."
    }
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
    { t: "Least privilege", d: "Granting only the minimum access needed for a task." },
    { t: "Deployment model", d: "How a model is reached: vendor SaaS or direct API, through your cloud provider, over private networking, or self-hosted." },
    { t: "Secrets vault", d: "A secure store for API keys and credentials, so they aren't kept in code or scripts." }
  ],
  refs: []
});
