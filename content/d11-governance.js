// D11 content. Loaded after js/core.js, before js/app.js.
// ---------- Curriculum part 4: Govern & assure ----------
DOMAINS.push({
  id: "governance", code: "D11", phase: "D", title: "Governance, Frameworks & Regulation",
  roles: ["cy", "gr"], nist: ["GOVERN"],
  why: "This is the language of the role you're stepping toward. Know the difference between policy, framework and law, and know the current regulatory dates.",
  verified: "Regulatory status checked November 2026. Recheck before quoting dates.",
  primer: [
    { h: "Four words people mix up", body: `
<ul>
<li><b>Policy</b>: your internal rules (acceptable use, approved tools, data handling, disclosure). It says what people must and must not do.</li>
<li><b>Standard / procedure</b>: how the policy is met in practice, such as required controls and steps.</li>
<li><b>Framework</b>: a structured method for managing risk (NIST AI RMF, ISO/IEC 42001). Voluntary unless contract or regulation requires it.</li>
<li><b>Regulation</b>: law with enforcement (EU AI Act, state AI laws, sector rules).</li>
</ul>
<p><b>Governance</b> is the operating system tying them together: who decides, how use cases come in, how they're tiered, who accepts risk, how it's monitored and reported.</p>` },
    { h: "NIST AI Risk Management Framework", body: `
<p>Voluntary, released January 2023 (AI RMF 1.0), organized into four functions:</p>
<div class="tbl"><table><tbody>
<tr><td class="mono">GOVERN</td><td>Culture, policies, accountability, roles, oversight. Applies across all the others.</td></tr>
<tr><td class="mono">MAP</td><td>Understand context: purpose, users, data, impacts, and who could be harmed.</td></tr>
<tr><td class="mono">MEASURE</td><td>Analyze, test and track risks and trustworthiness (TEVV).</td></tr>
<tr><td class="mono">MANAGE</td><td>Prioritize, treat, respond, monitor, and decommission.</td></tr>
</tbody></table></div>
<p>Companions: the <b>AI RMF Playbook</b> (suggested actions per subcategory) and <b>NIST AI 600-1</b>, the Generative AI Profile (July 2024), which lists GenAI-specific risks. NIST has signaled a revision of the AI RMF. Watch for it rather than treating 1.0 as final. The MAP function is the most direct match to your Director's scoping problem.</p>` },
    { h: "ISO/IEC 42001 and related standards", body: `
<ul>
<li><b>ISO/IEC 42001:2023</b>: requirements for an <b>AI management system (AIMS)</b>. It is certifiable, like ISO 27001 for security. It is built on Plan-Do-Check-Act: context, leadership, planning (risk and impact assessment), support, operation, performance evaluation, improvement. Annex A lists reference controls, and applicability is documented in a Statement of Applicability.</li>
<li><b>ISO/IEC 23894</b>: guidance on AI risk management.</li>
<li><b>ISO/IEC 42005</b>: guidance on AI system impact assessment.</li>
</ul>
<p>Rule of thumb: NIST tells you <i>how to think about and manage AI risk</i>; ISO 42001 tells you <i>how to run AI governance as a lasting, auditable management system</i>.</p>` },
    { h: "EU AI Act", body: `
<p>Risk-based, with obligations by role (provider, deployer, importer, distributor). It applies to organizations outside the EU when their AI is placed on the EU market or its output is used in the EU.</p>
<ul>
<li><b>Prohibited practices</b> (such as social scoring and certain manipulative or biometric uses): applying since 2 Feb 2025.</li>
<li><b>AI literacy</b> (Art. 4): applying since 2 Feb 2025. The Digital Omnibus softened it toward supporting staff literacy.</li>
<li><b>General-purpose AI (GPAI)</b> model obligations: applying since 2 Aug 2025.</li>
<li><b>High-risk systems</b>: the <b>Digital Omnibus on AI</b> entered into force in July 2026 and moved dates. Annex III stand-alone high-risk systems (such as employment, credit and essential services) now apply from <b>2 Dec 2027</b>. Annex I AI in regulated products applies from <b>2 Aug 2028</b>.</li>
<li><b>Transparency</b> duties for certain systems, such as chatbots and synthetic content.</li>
</ul>` },
    { h: "United States", body: `
<ul>
<li>No comprehensive federal AI law. A federal push to preempt state AI laws is active and contested, so watch it.</li>
<li><b>Colorado</b>: SB 24-205 (the original Colorado AI Act) was replaced in May 2026 by <b>SB 26-189</b>, effective <b>1 Jan 2027</b>. It is narrower, focused on automated decision-making technology in seven consequential-decision domains, with notice, data access, correction and human-review rights. Enforcement is by the Attorney General.</li>
<li>Other state and local rules: NYC Local Law 144 (bias audits for automated employment tools), state privacy laws with automated-decision provisions, and others.</li>
<li><b>Sector regulators</b>: banking model risk management (the SR 11-7 lineage), NYDFS guidance on AI-related cybersecurity risks, plus FTC, EEOC and CFPB positions on AI in their areas.</li>
</ul>` },
    { h: "Governance building blocks", body: `
<ul>
<li>An <b>AI governance council</b> or review board with defined decision rights</li>
<li>An <b>AI inventory</b> of use cases, systems, models, vendors and owners</li>
<li>A <b>use-case intake</b> process (yours already exists through application/vendor onboarding)</li>
<li><b>Risk tiering</b> that sets review depth</li>
<li>Policies: acceptable use, approved tools, data rules, disclosure</li>
<li>An exception/waiver process</li>
<li>Monitoring and reporting to leadership</li>
<li>Clear <b>Three Lines</b> roles: management owns risk, risk/compliance oversees, internal audit assures</li>
</ul>
<p>Mature governance speeds things up through tiering. Low-risk requests should move fast so teams don't route around the process.</p>` }
  ],
  // "In practice" scene (v2 template).
  scene: {
    "title": "The certificate request",
    "product": "Board pack",
    "idle": "Board pack: actions from last week's meeting",
    "intro": "A competitor has just announced ISO 42001 certification, and the board has asked for the same. You lead AI governance. Today's meeting decides how to respond. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "paul",
        "name": "Paul",
        "role": "VP, Strategy",
        "tone": "c1"
      },
      {
        "id": "mei",
        "name": "Mei",
        "role": "Compliance counsel",
        "tone": "c2"
      },
      {
        "id": "you",
        "name": "You",
        "role": "AI governance lead",
        "tone": "c3"
      }
    ],
    "beats": [
      {
        "intro": true
      },
      {
        "who": "paul",
        "say": "The board wants us ISO 42001 certified by Q3. I'm told the EU AI Act requires it anyway.",
        "action": {
          "aid": "board",
          "label": "Open the board action",
          "note": true,
          "a": "Board action: achieve ISO/IEC 42001 certification by Q3 to meet EU AI Act requirements. Budget: to be confirmed. Owner: to be confirmed."
        }
      },
      {
        "who": "mei",
        "say": "We do sell two AI-enabled products into the EU."
      },
      {
        "who": "you",
        "think": "A certificate, a law and no owner, all in one sentence. Those are three different things."
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Is ISO 42001 a law or a standard?",
            "note": "Separates the standard from the law.",
            "outcome": "Your L1 question separated the standard from the law, but the plan jumped straight to certification without the governance building blocks or the legal mapping.",
            "branch": [
              {
                "who": "mei",
                "say": "A standard. It's certifiable, but voluntary unless a contract requires it."
              },
              {
                "who": "paul",
                "say": "Fine, but the board still wants it. Let's hire auditors and get going."
              },
              {
                "cap": "Six months and a large consulting bill later, the certification audit begins.",
                "action": {
                  "aid": "audit",
                  "label": "Show the audit result",
                  "note": true,
                  "a": "Certification audit, stage 1: major nonconformities. No AI inventory, no defined decision rights, no risk tiering, policies not adopted. EU AI Act obligations for the two EU products: not yet mapped."
                }
              },
              {
                "who": "paul",
                "say": "We bought a certification project, not governance."
              }
            ]
          },
          {
            "lv": 2,
            "q": "Under the EU AI Act, are we a provider or a deployer for each system, and which obligations actually apply?",
            "note": "Asks what the law really requires.",
            "outcome": "Your L2 question got the legal mapping right, but nobody built the inventory, decision rights or tiering that both the law and good governance depend on.",
            "branch": [
              {
                "who": "mei",
                "say": "Mostly deployer. But one product we build and sell in the EU makes us a provider for that one."
              },
              {
                "who": "paul",
                "say": "So certification isn't legally required? Then drop it."
              },
              {
                "cap": "The legal mapping is done. Nobody sets up the inventory, decision rights or tiering that the obligations rely on. A year later, internal audit looks.",
                "action": {
                  "aid": "ia",
                  "label": "Show the internal audit finding",
                  "note": true,
                  "a": "Internal audit: no AI inventory; 3 teams launched AI features without review; no defined owner for accepting AI risk. Provider obligations for the EU product cannot be evidenced."
                }
              },
              {
                "who": "paul",
                "say": "We knew our obligations, and still couldn't show we were meeting them."
              }
            ]
          },
          {
            "lv": 3,
            "q": "Can we first stand up the building blocks (inventory, decision rights, intake and tiering), map our EU AI Act role per system, and then decide whether certification adds value?",
            "note": "Builds the governance system first, then decides on the certificate.",
            "outcome": "Your L3 question built real governance first and mapped the legal role per system, so the certification decision was made on evidence, about something that actually existed.",
            "branch": [
              {
                "who": "mei",
                "say": "That gives us evidence for the law, and a base for 42001 if we want it later.",
                "action": {
                  "aid": "plan",
                  "label": "Show the 90-day plan",
                  "note": true,
                  "a": "90-day plan: AI inventory with an owner for every system; governance council with written decision rights; intake and tiering live; EU AI Act role mapped per system; gap assessment against ISO 42001 Annex A. Certification decision at day 90."
                }
              },
              {
                "who": "paul",
                "say": "So the board gets a real answer in 90 days, not a certificate for a system we don't have yet."
              },
              {
                "who": "you",
                "say": "And if we do certify, we'll be certifying something real."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "Policy, framework and regulation are different things. A certificate proves a management system exists; it doesn't replace knowing your legal role. Build the governance building blocks first, map obligations per system, then decide whether certification adds value.",
        "terms": [
          "ISO/IEC 42001",
          "Provider vs. deployer",
          "AI inventory"
        ],
        "sec": 5
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "Someone calls something a \"requirement\"",
      "q": "Is that a policy rule, a framework recommendation, or a legal obligation?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "A framework comes up",
      "q": "Which framework are we aligning to: the NIST AI RMF or ISO 42001?",
      "sec": 1
    },
    {
      "lv": 1,
      "when": "A new AI system is discovered",
      "q": "Is it in the AI inventory, with a named owner?",
      "sec": 5
    },
    {
      "lv": 2,
      "when": "An AI system used in the EU is reviewed",
      "q": "Are we a provider or a deployer for this system?",
      "sec": 3
    },
    {
      "lv": 2,
      "when": "Someone asks for certification",
      "q": "Does anyone actually need certification, or just alignment?",
      "sec": 2
    },
    {
      "lv": 2,
      "when": "Teams are going around the review process",
      "q": "Is our tiering letting low-risk requests move fast enough?",
      "sec": 5
    },
    {
      "lv": 3,
      "when": "Regulatory deadlines come up",
      "q": "Which dates actually apply to us, as currently amended?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "A high-risk decision is waiting",
      "q": "Who has decision rights, and where is that written down?",
      "sec": 5
    },
    {
      "lv": 3,
      "when": "A new use case is being scoped",
      "q": "Using NIST's Map function: what's the purpose, who are the users, what data, and who could be harmed?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "A US AI decision affects consumers or employees",
      "q": "Which state laws and sector regulators apply here?",
      "sec": 4
    }
  ],
  cando: {
    1: ["I can distinguish policy, standard, framework and regulation.", "I can name NIST AI RMF's four functions and what ISO/IEC 42001 is."],
    2: ["I can explain what each NIST function covers and how ISO 42001 differs from it.", "I can summarize EU AI Act risk tiers and the current (amended) dates."],
    3: ["I can map an organization's existing processes to NIST functions and find gaps.", "I can tell when a claimed 'requirement' is actually voluntary guidance."],
    4: ["I can design a governance operating model with decision rights and tiered review.", "I can advise on whether and when to pursue ISO 42001 alignment or certification."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d11-1a",
      "lv": 1,
      "q": "What is the NIST AI Risk Management Framework (AI RMF)?",
      "opts": [
        "A US federal law regulating AI",
        "A voluntary framework for managing AI risk, organized into four functions: Govern, Map, Measure and Manage",
        "A certifiable AI management system standard",
        "An EU regulation on high-risk AI"
      ],
      "a": 1,
      "term": "NIST AI RMF",
      "def": "A voluntary US framework for managing AI risk, organized into Govern, Map, Measure and Manage.",
      "sec": 1,
      "card": "NIST AI RMF",
      "why": "It's voluntary guidance, not law. The certifiable standard is ISO/IEC 42001, and the EU regulation is the AI Act.",
      "twin": {
        "q": "A company follows a free, voluntary guide from a US standards body. It organizes AI risk work into four activities: setting up oversight, understanding context, testing, and managing the risks. What is the guide?",
        "opts": [
          "A federal AI law",
          "A voluntary risk management framework",
          "A vendor's product manual",
          "An internal audit report"
        ],
        "a": 1,
        "why": "Voluntary guidance that structures how to manage AI risk is a framework, here the NIST AI RMF."
      }
    },
    {
      "id": "d11-1b",
      "lv": 1,
      "q": "What is ISO/IEC 42001?",
      "opts": [
        "An EU law on artificial intelligence",
        "A NIST guide to testing AI",
        "A certifiable standard for running an AI management system",
        "A benchmark that ranks AI models"
      ],
      "a": 2,
      "term": "ISO/IEC 42001",
      "def": "A certifiable standard for an AI management system (AIMS), built on Plan-Do-Check-Act.",
      "sec": 2,
      "card": "ISO/IEC 42001",
      "why": "Think of it as ISO 27001 for AI: an auditor can certify that you run AI governance as a lasting, documented system.",
      "twin": {
        "q": "Like ISO 27001 for security, an auditor can certify that a company runs AI governance as a lasting, documented system that plans, acts, checks and improves. What is being certified?",
        "opts": [
          "A single AI model",
          "The company's AI vendors",
          "Compliance with US law",
          "The company's AI management system"
        ],
        "a": 3,
        "why": "What gets certified is the management system for AI, not any one model or law."
      }
    },
    {
      "id": "d11-1c",
      "lv": 1,
      "q": "Which of these is a regulation, rather than a framework, standard or internal policy?",
      "opts": [
        "The EU AI Act",
        "The NIST AI RMF",
        "ISO/IEC 42001",
        "Your acceptable-use policy"
      ],
      "a": 0,
      "term": "EU AI Act",
      "def": "The EU's risk-based AI law, with obligations that depend on your role and the system's risk level.",
      "sec": 0,
      "card": "EU AI Act",
      "why": "Regulations are law with enforcement. Frameworks and standards are voluntary unless a contract or law requires them; policies are your own rules."
    },
    {
      "id": "d11-1d",
      "lv": 1,
      "q": "In the NIST AI RMF, which function covers understanding context: the purpose, users, data and who could be harmed?",
      "opts": [
        "Govern",
        "Measure",
        "Manage",
        "Map"
      ],
      "a": 3,
      "term": "MAP (NIST)",
      "def": "The NIST AI RMF function for understanding context: purpose, users, data, impacts and who could be harmed.",
      "sec": 1,
      "card": "MAP (NIST)",
      "why": "Map is the scoping function, the closest match to intake. Govern sets culture and accountability; Measure tests; Manage treats and monitors."
    },
    {
      "id": "d11-2a",
      "lv": 2,
      "q": "What's the difference between a policy and a framework?",
      "opts": [
        "A policy is your internal rules on what people must and must not do; a framework is a structured method for managing risk, voluntary unless required",
        "They're the same thing",
        "Frameworks are laws",
        "Policies are written by regulators"
      ],
      "a": 0,
      "term": "Policy vs. framework",
      "def": "A policy is your own rules. A framework is a structured method for managing risk, voluntary unless contract or law requires it.",
      "sec": 0,
      "why": "Mixing these up causes confusion in meetings: a framework \"recommendation\" isn't a policy requirement, and neither is a legal obligation."
    },
    {
      "id": "d11-2b",
      "lv": 2,
      "q": "Why does the EU AI Act distinguish providers from deployers?",
      "opts": [
        "They pay different taxes",
        "Only providers are covered by the Act",
        "Obligations depend on your role: providers that build and place systems on the market carry more duties than deployers that use them",
        "Deployers are always exempt"
      ],
      "a": 2,
      "term": "Provider vs. deployer",
      "def": "Under the EU AI Act, the provider builds and places the system on the market; the deployer uses it. Each has different obligations.",
      "sec": 3,
      "card": "Provider vs. deployer",
      "why": "The same company can be a provider for one system and a deployer for another, so the role has to be mapped per system."
    },
    {
      "id": "d11-2c",
      "lv": 2,
      "q": "How do the NIST AI RMF and ISO/IEC 42001 complement each other?",
      "opts": [
        "They contradict each other",
        "NIST helps you think about and manage AI risk; ISO 42001 runs AI governance as a lasting, auditable management system",
        "ISO 42001 replaced the NIST framework",
        "NIST is certifiable and ISO isn't"
      ],
      "a": 1,
      "term": "ISO/IEC 42001",
      "def": "A certifiable standard for an AI management system (AIMS), built on Plan-Do-Check-Act.",
      "sec": 2,
      "card": "ISO/IEC 42001",
      "why": "Rule of thumb: NIST is how to think about AI risk; ISO 42001 is how to run governance as a system someone can audit."
    },
    {
      "id": "d11-2d",
      "lv": 2,
      "q": "Why does mature AI governance speed things up rather than slow them down?",
      "opts": [
        "It skips reviews",
        "It removes approvals altogether",
        "Tiering slows everything equally",
        "Tiering lets low-risk requests move fast, so teams don't route around the process, while high-risk ones get full review"
      ],
      "a": 3,
      "term": "Risk tiering",
      "def": "Sorting use cases into tiers by stakes so that review depth is proportionate.",
      "sec": 5,
      "card": "Risk tiering",
      "why": "When every request is slow, teams work around the process. Fast lanes for low risk keep people inside it."
    },
    {
      "id": "d11-3a",
      "lv": 3,
      "q": "A US company with no EU offices sells an AI hiring feature that its customers use for their EU branches. A colleague says the EU AI Act doesn't apply. What's the right response?",
      "opts": [
        "Agree: there's no EU office",
        "Only the customers are responsible, so ignore it",
        "It can apply: the Act reaches organizations outside the EU when their AI is placed on the EU market or its output is used in the EU, so map your role and obligations",
        "Wait for an enforcement letter before acting"
      ],
      "a": 2,
      "term": "EU AI Act",
      "def": "The EU's risk-based AI law, with obligations that depend on your role and the system's risk level.",
      "sec": 3,
      "card": "EU AI Act",
      "why": "Reach depends on where the AI is placed and used, not where your offices are. Employment uses are also in the high-risk category."
    },
    {
      "id": "d11-3b",
      "lv": 3,
      "q": "An executive says, \"We need ISO 42001 certification because the law requires it.\" What's the most accurate reply?",
      "opts": [
        "Agree, and book the certification audit",
        "ISO 42001 is a voluntary, certifiable standard unless a contract requires it; which laws apply to us depends on our role, and that's a separate question",
        "ISO 42001 isn't recognized in the US",
        "Certification is only for AI vendors"
      ],
      "a": 1,
      "term": "ISO/IEC 42001",
      "def": "A certifiable standard for an AI management system (AIMS), built on Plan-Do-Check-Act.",
      "sec": 2,
      "card": "ISO/IEC 42001",
      "why": "A certificate can be valuable, but it isn't a legal obligation in itself. Separate the business decision on certification from the legal analysis of your role."
    },
    {
      "id": "d11-3c",
      "lv": 3,
      "q": "Three teams have launched AI features without review, and nobody can say how many AI systems the company runs. Which governance building block is the first fix?",
      "opts": [
        "An AI inventory with owners, plus an intake process that routes new use cases into review",
        "A new acceptable-use policy",
        "A press release about responsible AI",
        "An annual training course"
      ],
      "a": 0,
      "term": "AI inventory",
      "def": "A register of AI use cases, systems, models, vendors and owners.",
      "sec": 5,
      "card": "AI inventory",
      "why": "You can't govern what you can't see. An inventory plus intake makes AI visible, and everything else builds on that."
    },
    {
      "id": "d11-3d",
      "lv": 3,
      "q": "At an AI governance council meeting, nobody knows who can approve a high-risk use case or accept its residual risk. What's missing?",
      "opts": [
        "More council members",
        "A bigger budget",
        "The vendor's opinion",
        "Defined decision rights, written down and aligned to Three Lines roles"
      ],
      "a": 3,
      "term": "Decision rights",
      "def": "Written authority for who can approve use cases and accept risk, aligned to the Three Lines model.",
      "sec": 5,
      "why": "Without written decision rights, high-risk approvals stall or get made by whoever is in the room. Management owns risk; risk oversees; audit assures."
    }
  ],
  scenarios: [
    { title: "\"We need to be ISO 42001 certified\"", setup: "A senior leader returns from a conference and says the company needs ISO 42001 certification this year \"because of the EU AI Act\".", ask: "How do you respond?", points: [
      "Clarify drivers: customer/contract demands? EU market exposure? Or general assurance?",
      "ISO 42001 is voluntary; the EU AI Act doesn't require 42001 certification (harmonized standards are a separate track).",
      "Check EU exposure: are you a provider or deployer of any in-scope system? Which dates apply as amended?",
      "Propose alignment first: gap assessment against 42001 and NIST AI RMF using existing governance (Cyber framework, Fraud/Risk intake).",
      "Certification is a multi-quarter effort needing a defined AIMS scope, internal audit and management review.",
      "Recommend a decision point after the gap assessment with cost and benefit."
    ] }
  ],
  pitches: [
    { claim: "Our platform makes you EU AI Act compliant out of the box.", translate: "Templates and workflows that help document some obligations.", missing: ["Which obligations, for which roles (provider vs. deployer) and risk tiers?", "Compliance depends on your systems and processes; what remains your responsibility?", "Is it updated for the Digital Omnibus changes?", "What evidence does it actually produce?"] }
  ],
  terms: [
    { t: "NIST AI RMF", d: "NIST's voluntary AI Risk Management Framework: GOVERN, MAP, MEASURE, MANAGE." },
    { t: "GOVERN (NIST)", d: "Policies, accountability, culture and oversight across the AI lifecycle." },
    { t: "MAP (NIST)", d: "Establishing context: purpose, data, users, impacts and risks of an AI system." },
    { t: "MEASURE (NIST)", d: "Analyzing, testing and tracking AI risks and trustworthiness." },
    { t: "MANAGE (NIST)", d: "Prioritizing and treating risks, responding to incidents, and monitoring." },
    { t: "NIST AI 600-1", d: "The Generative AI Profile of the AI RMF, cataloguing GenAI-specific risks and actions." },
    { t: "ISO/IEC 42001", d: "Certifiable standard for an AI management system (AIMS)." },
    { t: "Statement of Applicability", d: "An ISO document recording which Annex A controls apply and why." },
    { t: "EU AI Act", d: "EU regulation classifying AI by risk, with obligations by role. Amended in 2026 by the Digital Omnibus." },
    { t: "High-risk AI system (EU)", d: "AI in listed sensitive areas (Annex III) or regulated products (Annex I), subject to strict obligations." },
    { t: "Provider vs. deployer", d: "EU AI Act roles: the provider develops or places a system on the market; the deployer uses it." },
    { t: "Colorado SB 26-189", d: "The 2026 law replacing the Colorado AI Act; ADMT notice and rights from 1 Jan 2027." },
    { t: "AI inventory", d: "A register of AI use cases, systems, models, vendors and owners." },
    { t: "Decision rights", d: "Written authority for who can approve AI use cases and accept risk, aligned to the Three Lines model." }
  ],
  refs: [
    { t: "NIST AI RMF", u: "https://www.nist.gov/itl/ai-risk-management-framework" },
    { t: "Gibson Dunn: EU AI Act Omnibus agreement", u: "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/" },
    { t: "Arnold & Porter: Colorado narrows its AI law", u: "https://www.arnoldporter.com/en/perspectives/advisories/2026/07/colorado-narrows-its-ai-law-but-the-ftc-says-thats-not-enough" }
  ]
});
