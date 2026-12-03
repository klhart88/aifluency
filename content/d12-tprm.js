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
  // "In practice" scene (v2 template).
  scene: {
    "title": "Two \"no\" answers",
    "product": "ExpenseIQ",
    "idle": "ExpenseIQ: expense management",
    "intro": "ExpenseIQ is a new expense-management app that finance wants to buy. The intake form is in. Today is the vendor risk review. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "carla",
        "name": "Carla",
        "role": "Finance systems owner",
        "tone": "c1"
      },
      {
        "id": "ravi",
        "name": "Ravi",
        "role": "Vendor risk analyst",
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
        "who": "carla",
        "say": "This one's straightforward. It's expense software, so I ticked \"No AI\" on the intake form."
      },
      {
        "who": "ravi",
        "say": "And the vendor's questionnaire says no AI too. I'll just check their trust center before we close it.",
        "action": {
          "aid": "trust",
          "label": "Open the vendor's trust center",
          "note": true,
          "a": "ExpenseIQ trust center. Subprocessors: cloud hosting, payments, and an AI model provider (receipt reading and the \"Ask ExpenseIQ\" assistant). Roadmap: AI policy assistant, coming in Q2."
        }
      },
      {
        "who": "you",
        "think": "Two \"no AI\" answers, and a model provider on the subprocessor list."
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Did the vendor declare any AI?",
            "note": "Relies on the vendor's declaration.",
            "outcome": "Your L1 question relied on the declaration. Vendors under-declare, so ExpenseIQ was approved as non-AI while it was already sending receipts to a model provider.",
            "branch": [
              {
                "who": "ravi",
                "say": "They said no, in writing."
              },
              {
                "who": "carla",
                "say": "Then we're done. Approve it as non-AI."
              },
              {
                "cap": "ExpenseIQ is approved as a non-AI app. In Q2, an update arrives.",
                "action": {
                  "aid": "q2a",
                  "label": "Show the Q2 release notice",
                  "note": true,
                  "a": "New: AI policy assistant, on by default. It can read every employee's expense reports, receipts and card details to answer questions."
                }
              },
              {
                "who": "carla",
                "say": "Nobody here knew it was coming, or that receipts were already going to a model provider."
              }
            ]
          },
          {
            "lv": 2,
            "q": "Does their subprocessor list include any model providers?",
            "note": "Checks the declaration against evidence.",
            "outcome": "Your L2 question validated the declaration and covered the AI that existed at the time. But nothing tracked what came next, so the approval went stale.",
            "branch": [
              {
                "who": "ravi",
                "say": "It does. A model provider reads receipts and runs the assistant."
              },
              {
                "cap": "Ravi records ExpenseIQ as embedded AI and gets an AI addendum: no training on your data, 30-day retention. It's approved."
              },
              {
                "cap": "The current AI is covered. Nothing in the record or the contract tracks what comes next. In Q2, an update arrives.",
                "action": {
                  "aid": "q2b",
                  "label": "Show the Q2 release notice",
                  "note": true,
                  "a": "New: AI policy assistant, on by default. It can read every employee's expense reports, receipts and card details to answer questions."
                }
              },
              {
                "who": "carla",
                "say": "Covered for what it did then. Not for what it does now."
              }
            ]
          },
          {
            "lv": 3,
            "q": "Which exposure types does it carry today and on its roadmap, and what contract terms and change triggers will tell us when that changes?",
            "note": "Covers today, the roadmap, and how you'll hear about changes.",
            "outcome": "Your L3 question classified today's exposure and the roadmap, and put terms and triggers in place, so the approval stays current when the vendor adds AI.",
            "branch": [
              {
                "who": "ravi",
                "say": "Today it's embedded AI with an external model provider. The roadmap adds grounding over all our expense data."
              },
              {
                "who": "ravi",
                "say": "I'll negotiate the AI terms now.",
                "action": {
                  "aid": "terms",
                  "label": "Show the agreed terms",
                  "note": true,
                  "a": "Agreed: no training on our data; 30-day retention; model providers disclosed, with 60 days' notice of changes; notice of material AI features, with the right to disable them before go-live. Review triggers: the Q2 release, any subprocessor change, renewal."
                }
              },
              {
                "who": "carla",
                "say": "So when the policy assistant arrives, we get notice and decide before it's switched on."
              },
              {
                "who": "you",
                "say": "Exactly. An approval is a snapshot. The triggers keep it current."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "Vendors under-declare, and submitters often don't know. Validate declarations against trust centers, subprocessor lists and release notes, classify the exposure type, and contract for notice of AI changes so an approval doesn't go stale.",
        "terms": [
          "AI exposure taxonomy",
          "Fourth-party risk",
          "Material change trigger"
        ],
        "sec": 4
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "A product comes up for onboarding",
      "q": "Which of the six AI exposure types does it carry?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "A vendor says \"no AI\"",
      "q": "Which model providers appear on its subprocessor list?",
      "sec": 2
    },
    {
      "lv": 1,
      "when": "A new feature appears after an update",
      "q": "Is it on by default, and can we switch it off?",
      "sec": 3
    },
    {
      "lv": 2,
      "when": "You're writing intake questions",
      "q": "Can a business submitter answer this, and where does \"I don't know\" go?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "A vendor declaration comes in",
      "q": "Who validates it, and against which sources?",
      "sec": 2
    },
    {
      "lv": 2,
      "when": "An AI feature uses our data",
      "q": "Is our data used for training or product improvement, and how long is it kept?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "An approval is about to be signed",
      "q": "What would tell us the vendor added or expanded AI after approval?",
      "sec": 4
    },
    {
      "lv": 3,
      "when": "An AI contract is being negotiated",
      "q": "Do we get notice of material AI changes, and the right to disable features first?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "A vendor relies on a model provider",
      "q": "What fourth-party risk do we inherit, and how would we hear about changes?",
      "sec": 4
    },
    {
      "lv": 3,
      "when": "A high-impact AI product is reviewed",
      "q": "Can the vendor give us an AI-BOM of the models, datasets and components it uses?",
      "sec": 4
    }
  ],
  cando: {
    1: ["I can explain why 'AI vs. non-AI' classification is insufficient.", "I can define fourth-party risk and default-on features."],
    2: ["I can explain the six AI exposure types and seven scoping dimensions.", "I can list the key AI contract terms."],
    3: ["I can draft intake questions that capture AI exposure for non-technical submitters.", "I can identify how to validate vendor AI declarations."],
    4: ["I can design an AI-aware vendor lifecycle with reassessment triggers.", "I can propose a shared AI classification that Fraud/Risk and Cyber both use."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d12-1a",
      "lv": 1,
      "q": "What is fourth-party risk?",
      "opts": [
        "Risk from dealing with four vendors at once",
        "Risk from your vendor's own suppliers, such as the model provider behind a SaaS product",
        "Risk from your fourth-largest supplier",
        "Risk from your customers' vendors"
      ],
      "a": 1,
      "term": "Fourth-party risk",
      "def": "Risk from your vendor's suppliers, such as the model provider behind a SaaS product. You inherit it without a contract.",
      "sec": 4,
      "card": "Fourth-party risk",
      "why": "Your vendor's model provider is a fourth party: you inherit its outages, policy changes and data handling.",
      "twin": {
        "q": "Your expense software vendor sends your receipts to an outside AI company to read them. You never signed anything with that AI company. Whose risks do you inherit?",
        "opts": [
          "Nobody's: you have no contract with them",
          "The AI company's that your vendor uses",
          "Your bank's",
          "Your employees'"
        ],
        "a": 1,
        "why": "You inherit the risks of your vendor's suppliers, which is what fourth-party risk means."
      }
    },
    {
      "id": "d12-1b",
      "lv": 1,
      "q": "What is a default-on feature?",
      "opts": [
        "A feature that can never be turned off",
        "A factory-reset option",
        "A new feature switched on for all users automatically, unless someone disables it",
        "A feature only administrators can see"
      ],
      "a": 2,
      "term": "Default-on feature",
      "def": "A new feature enabled automatically for all users unless someone turns it off.",
      "sec": 0,
      "card": "Default-on feature",
      "why": "Default-on AI features can start processing your data the day they ship, before anyone has reviewed them.",
      "twin": {
        "q": "After an update, a \"Smart summary\" button appears for every user without anyone asking for it, and it's already working on their data. What kind of release is that?",
        "opts": [
          "A beta test for a few users",
          "A security patch",
          "A feature that needed approval first",
          "A feature switched on for everyone by default"
        ],
        "a": 3,
        "why": "Switched on for everyone automatically is what default-on means."
      }
    },
    {
      "id": "d12-1c",
      "lv": 1,
      "q": "What is an AI-BOM (AI bill of materials)?",
      "opts": [
        "A list of the models, datasets and components an AI product uses",
        "An invoice for AI services",
        "A budget template for AI projects",
        "A benchmark score for a model"
      ],
      "a": 0,
      "term": "AI-BOM",
      "def": "An AI bill of materials: the models, datasets and components an AI product uses.",
      "sec": 4,
      "card": "AI-BOM",
      "why": "Like a software bill of materials, it tells you what's inside, so you know what you're inheriting."
    },
    {
      "id": "d12-1d",
      "lv": 1,
      "q": "In the AI exposure taxonomy, what does \"autonomous actions\" mean?",
      "opts": [
        "The product itself is an AI tool",
        "AI can retrieve your enterprise data as context",
        "AI features were added after approval",
        "AI can change records, send messages or execute transactions"
      ],
      "a": 3,
      "term": "AI exposure taxonomy",
      "def": "Six exposure types: native AI, embedded AI, external AI service/API, grounding/RAG, autonomous actions, vendor feature updates.",
      "sec": 0,
      "card": "AI exposure taxonomy",
      "why": "The other options are three of the other exposure types: native AI, grounding/RAG, and vendor feature updates."
    },
    {
      "id": "d12-2a",
      "lv": 2,
      "q": "Why is classifying applications as simply \"AI\" or \"non-AI\" losing meaning?",
      "opts": [
        "Every app is now an AI app",
        "Most apps now carry some AI exposure, so the useful question is which kind: embedded, external API, grounding, autonomous actions, or features added later",
        "Regulators have banned the terms",
        "Vendors refuse to answer"
      ],
      "a": 1,
      "term": "AI exposure taxonomy",
      "def": "Six exposure types: native AI, embedded AI, external AI service/API, grounding/RAG, autonomous actions, vendor feature updates.",
      "sec": 0,
      "card": "AI exposure taxonomy",
      "why": "A yes/no box can't tell a summary feature from an agent that changes records. The exposure type drives the review."
    },
    {
      "id": "d12-2b",
      "lv": 2,
      "q": "Why should \"I don't know\" on an intake form route to a specialist rather than count as \"no AI\"?",
      "opts": [
        "Business submitters often don't know what AI a product contains, so treating uncertainty as \"no\" hides real exposure",
        "It keeps the form shorter",
        "Specialists are cheaper",
        "\"I don't know\" means the vendor refused to answer"
      ],
      "a": 0,
      "term": "Intake design",
      "def": "Questions written so business submitters can answer them, with \"I don't know\" routed to a specialist.",
      "sec": 1,
      "why": "\"I don't know\" is information. Routing it to \"no AI\" turns honest uncertainty into a false negative."
    },
    {
      "id": "d12-2c",
      "lv": 2,
      "q": "Why is an approval only a snapshot when it comes to AI vendors?",
      "opts": [
        "Approvals expire every year",
        "Snapshots are cheaper to store",
        "All approvals are provisional by law",
        "Vendors add or change AI features, model providers and connectors after approval, so you need material-change triggers"
      ],
      "a": 3,
      "term": "Material change trigger",
      "def": "An event that reopens a review: new AI features, a model provider change, new connectors or grounding scope, or a renewal.",
      "sec": 4,
      "card": "Material change trigger",
      "why": "AI often arrives after approval, frequently default-on. Triggers reopen the review when something material changes."
    },
    {
      "id": "d12-2d",
      "lv": 2,
      "q": "Why check a vendor's trust center and subprocessor list when it has already declared \"no AI\"?",
      "opts": [
        "To find its marketing materials",
        "To see its prices",
        "Vendors under-declare, and model providers often appear in published subprocessor lists",
        "Because declarations are always false"
      ],
      "a": 2,
      "term": "Trust center",
      "def": "A vendor's public security and compliance hub, often listing subprocessors and AI documentation.",
      "sec": 2,
      "card": "Trust center",
      "why": "Declarations alone aren't evidence. Subprocessor lists, release notes and admin settings are where AI often shows up."
    },
    {
      "id": "d12-3a",
      "lv": 3,
      "q": "Which contract term best protects you when a vendor adds AI after you've approved it?",
      "opts": [
        "A discount at renewal",
        "Notice of material AI changes, with the right to disable features before they go live",
        "A longer contract term",
        "A free training session"
      ],
      "a": 1,
      "term": "Material change trigger",
      "def": "An event that reopens a review: new AI features, a model provider change, new connectors or grounding scope, or a renewal.",
      "sec": 3,
      "card": "Material change trigger",
      "why": "Notice plus the right to disable gives you time to review before new AI touches your data."
    },
    {
      "id": "d12-3b",
      "lv": 3,
      "q": "Your intake form asks \"Does this product use AI? Yes/No.\" What's the better redesign?",
      "opts": [
        "Make the question mandatory",
        "Remove the question to save time",
        "Ask the vendor only, not the submitter",
        "Ask plain-language questions across the scoping dimensions (AI features, data access, identity, data movement, autonomy, third parties, change triggers), with \"I don't know\" routed to a specialist"
      ],
      "a": 3,
      "term": "Intake design",
      "def": "Questions written so business submitters can answer them, with \"I don't know\" routed to a specialist.",
      "sec": 1,
      "why": "Plain-language questions across the scoping dimensions capture exposure a single yes/no box misses, and \"I don't know\" goes to someone who can find out."
    },
    {
      "id": "d12-3c",
      "lv": 3,
      "q": "Network monitoring shows an approved HR app sending traffic to a known model provider's API, but the vendor's questionnaire said \"no AI\". What's the next step?",
      "opts": [
        "Treat it as an under-declaration: ask which features call the model and what data is sent, then update the record and the contract terms",
        "Ignore it: the questionnaire is signed",
        "Block the app immediately, without discussion",
        "Survey employees on whether they like the app"
      ],
      "a": 0,
      "term": "Vendor declaration",
      "def": "What a vendor says about its AI. Useful, but it needs validation against other sources.",
      "sec": 2,
      "card": "Vendor declaration",
      "why": "Technical signals are evidence that beats a declaration. Find out what's really happening, then fix the record and the terms."
    },
    {
      "id": "d12-3d",
      "lv": 3,
      "q": "Your CRM vendor's model provider announces a change to its data retention policy. Why does that concern you, and what should already be in place?",
      "opts": [
        "It doesn't: you have no contract with the model provider",
        "Switch CRMs immediately",
        "It's fourth-party risk you inherit: your contract should require disclosure of model providers and notice of changes",
        "Ask the model provider for a discount"
      ],
      "a": 2,
      "term": "Fourth-party risk",
      "def": "Risk from your vendor's suppliers, such as the model provider behind a SaaS product.",
      "sec": 4,
      "card": "Fourth-party risk",
      "why": "You inherit the fourth party's handling of your data. Disclosure and change-notice terms are how you find out in time."
    }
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
