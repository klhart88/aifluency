// D10 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "risk", code: "D10", phase: "C", title: "AI Risk Taxonomy",
  roles: ["cy", "gr"], nist: ["MAP", "MEASURE"],
  why: "AI security is one slice. Audit/Risk needs the whole taxonomy and a defensible way to tier use cases so review effort matches the stakes.",
  primer: [
    { h: "Security risk vs. AI risk", body: `<p><b>AI security</b> covers attacks and misuse. <b>AI risk</b> is broader: harm from AI working as designed but wrongly, unfairly, unlawfully or unwisely. A perfectly secure system can still discriminate, mislead or breach contract terms.</p>` },
    { h: "A practical taxonomy", body: `
<ul>
<li><b>Performance</b>: inaccuracy, hallucination, brittleness, drift</li>
<li><b>Fairness</b>: biased outcomes across groups (algorithmic discrimination)</li>
<li><b>Privacy</b>: personal data use, retention, inference, cross-border transfer</li>
<li><b>Security</b>: injection, leakage, excessive agency, supply chain</li>
<li><b>Transparency & explainability</b>: can decisions be explained to the people affected and to regulators?</li>
<li><b>Accountability</b>: unclear ownership when things go wrong</li>
<li><b>Legal & regulatory</b>: sector rules, AI laws, consumer protection, employment law</li>
<li><b>Intellectual property</b>: copyrighted training data, output ownership, leakage of your IP</li>
<li><b>Third-party & concentration</b>: dependence on a few model providers; vendor changes outside your control</li>
<li><b>Operational & financial</b>: outages, runaway token costs</li>
<li><b>Human factors</b>: <b>automation bias</b> (over-trusting outputs), skill erosion, rubber-stamp reviews</li>
<li><b>Reputational</b>: public harm from visible failures</li>
</ul>` },
    { h: "NIST's trustworthy AI characteristics", body: `<p>The NIST AI RMF names seven: <b>valid and reliable</b>; <b>safe</b>; <b>secure and resilient</b>; <b>accountable and transparent</b>; <b>explainable and interpretable</b>; <b>privacy-enhanced</b>; <b>fair, with harmful bias managed</b>. They're a useful checklist for assessment questions.</p>` },
    { h: "Risk tiering", body: `
<p>Tiering is how governance stays proportionate. Common factors:</p>
<ul>
<li><b>Decision impact</b>: does it affect people's rights, money, employment, health or access to services?</li>
<li><b>Autonomy</b>: assists a human, recommends, or acts on its own?</li>
<li><b>Data sensitivity</b>: public, internal, confidential, regulated (PII, PHI, PCI)?</li>
<li><b>Exposure</b>: internal users only, or customers and the public?</li>
<li><b>Scale</b>: number of people and transactions affected</li>
<li><b>Reversibility</b>: can errors be caught and undone?</li>
<li><b>Grounding scope</b>: what enterprise data it can reach</li>
</ul>
<p>Tiers then set review depth: low tier gets self-attestation and standard terms; high tier gets full assessment, Cyber AI testing, legal review, human oversight design and monitoring.</p>` },
    { h: "Inherent vs. residual risk", body: `<p><b>Inherent risk</b> is the exposure before controls. <b>Residual risk</b> is what remains after controls. Governance is about getting residual risk within <b>risk appetite</b> and having an authorized owner formally accept it.</p>` }
  ],
  // "In practice" scene (v2 template).
  scene: {
    "title": "Secure, but fair?",
    "product": "TalentRank",
    "idle": "TalentRank: applicant ranking",
    "intro": "TalentRank is a vendor tool that scores and ranks job applicants. It passed Cyber's security review last week. Today is the risk sign-off. Watch what happens, and at one point you'll choose what to ask.",
    "cast": [
      {
        "id": "hannah",
        "name": "Hannah",
        "role": "Talent acquisition lead",
        "tone": "c1"
      },
      {
        "id": "dev",
        "name": "Dev",
        "role": "Cyber AI reviewer",
        "tone": "c2"
      },
      {
        "id": "you",
        "name": "You",
        "role": "Risk & GRC",
        "tone": "c3"
      }
    ],
    "beats": [
      {
        "intro": true
      },
      {
        "who": "hannah",
        "say": "Security's done. TalentRank ranks 2,000 applicants a month, and recruiters only read the top 50. Can we sign off today?"
      },
      {
        "who": "dev",
        "say": "From a security view it's clean: single sign-on, encryption, and no data retention at the vendor."
      },
      {
        "cap": "You open the intake record before signing.",
        "action": {
          "aid": "intake",
          "label": "Open the intake record",
          "note": true,
          "a": "Intake: TalentRank. Security review: passed. Use: ranks job applicants; recruiters review the top 50. Decision impact: (blank). Risk tier: (not set)."
        }
      },
      {
        "who": "you",
        "think": "Secure, yes. But it decides who gets seen for a job."
      },
      {
        "pause": true,
        "prompt": "What would you ask here?",
        "options": [
          {
            "lv": 1,
            "q": "Did it pass the security review?",
            "note": "Confirms the security slice.",
            "outcome": "Your L1 question confirmed the security slice, but security is only one part of AI risk. Nobody checked whether a secure tool was also fair.",
            "branch": [
              {
                "who": "dev",
                "say": "Yes, cleanly."
              },
              {
                "who": "hannah",
                "say": "Great. Let's sign it off as low risk."
              },
              {
                "cap": "TalentRank goes live as a low-tier tool. Six months later, a letter arrives.",
                "action": {
                  "aid": "inquiry",
                  "label": "Show the regulator's inquiry",
                  "note": true,
                  "a": "Regulator inquiry: applicants over 50 were 40% less likely to reach the top 50. No bias testing was done, and applicants had no way to get an explanation."
                }
              },
              {
                "who": "hannah",
                "say": "It was secure. It just wasn't fair."
              }
            ]
          },
          {
            "lv": 2,
            "q": "Beyond security, what harm could it cause while working exactly as designed?",
            "note": "Looks across the wider risk taxonomy.",
            "outcome": "Your L2 question surfaced the real risks, but the fix was a human who only saw the top 50. Without tiering and designed oversight, review became a rubber stamp.",
            "branch": [
              {
                "who": "dev",
                "say": "Biased rankings, decisions nobody can explain, and employment law exposure."
              },
              {
                "who": "hannah",
                "say": "Fine. Recruiters will double-check the top 50."
              },
              {
                "cap": "Recruiters check the 50 they're shown. They never see the 1,950 below. Six months in, someone pulls the numbers.",
                "action": {
                  "aid": "data",
                  "label": "Show the review data",
                  "note": true,
                  "a": "Six months of data: recruiter overrides 0.4%. Applicants never seen by a person: about 1,950 a month. Rejection reasons recorded: none."
                }
              },
              {
                "who": "hannah",
                "say": "We added a human, but they only confirmed what the tool had already chosen."
              }
            ]
          },
          {
            "lv": 3,
            "q": "Which tier is this, given it affects employment at scale? If it's high, can we require bias testing, explanations for applicants, real human review and a named owner who accepts the residual risk?",
            "note": "Tiers it and matches the controls to the stakes.",
            "outcome": "Your L3 question tiered TalentRank by its real stakes and matched the controls to them, with an authorized owner accepting the residual risk on the evidence.",
            "branch": [
              {
                "who": "dev",
                "say": "Employment decisions, 24,000 applicants a year, and hard to reverse. That's high tier.",
                "action": {
                  "aid": "reqs",
                  "label": "Show the high-tier requirements",
                  "note": true,
                  "a": "High tier: bias testing across age, gender and ethnicity before launch and every quarter; an explanation and appeal route for applicants; recruiters sample applicants below the top 50; legal review; residual risk accepted by the HR director."
                }
              },
              {
                "who": "hannah",
                "say": "That's more work than I hoped for."
              },
              {
                "who": "you",
                "say": "It's proportionate. A meeting summarizer gets a self-attestation. This one decides who gets hired."
              },
              {
                "who": "hannah",
                "say": "Then I'll own the residual risk, with the bias test results in front of me."
              }
            ]
          }
        ]
      },
      {
        "end": true,
        "takeaway": "A perfectly secure system can still discriminate, mislead or break the law. Tier by impact, autonomy, data, exposure, scale and reversibility, match the review depth to the stakes, and have an authorized owner accept the residual risk.",
        "terms": [
          "Risk tiering",
          "Residual risk",
          "Automation bias"
        ],
        "sec": 3
      }
    ]
  },
  keyQs: [
    {
      "lv": 1,
      "when": "A new AI use case comes in",
      "q": "Which tier is this, and which factors drove it?",
      "sec": 3
    },
    {
      "lv": 1,
      "when": "Someone says \"security already approved it\"",
      "q": "Beyond security, what harm could it cause while working as designed?",
      "sec": 0
    },
    {
      "lv": 1,
      "when": "A risk is being discussed",
      "q": "Is that the risk before controls, or after?",
      "sec": 4
    },
    {
      "lv": 2,
      "when": "An AI decision affects people",
      "q": "Can the people affected get an explanation, or appeal?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "People \"review\" AI outputs",
      "q": "Where could reviewers be rubber-stamping?",
      "sec": 1
    },
    {
      "lv": 2,
      "when": "The system relies on one model provider",
      "q": "What happens if the provider changes or retires the model?",
      "sec": 1
    },
    {
      "lv": 3,
      "when": "You're tiering a use case",
      "q": "What's the decision impact, autonomy, data sensitivity, exposure, scale and reversibility?",
      "sec": 3
    },
    {
      "lv": 3,
      "when": "Controls are in place",
      "q": "What residual risk remains, and who is authorized to accept it?",
      "sec": 4
    },
    {
      "lv": 3,
      "when": "You're writing assessment questions",
      "q": "Which trustworthy AI characteristics could this fail on?",
      "sec": 2
    },
    {
      "lv": 3,
      "when": "A decision affects groups of people",
      "q": "Has it been tested for different outcomes across groups?",
      "sec": 1
    }
  ],
  cando: {
    1: ["I can list the main categories of AI risk beyond security.", "I can define inherent vs. residual risk and automation bias."],
    2: ["I can name NIST's trustworthy AI characteristics.", "I can explain the factors that drive an AI risk tier."],
    3: ["I can tier a described use case and justify it.", "I can identify the risks a team overlooked in a proposal."],
    4: ["I can design an AI risk-tiering methodology with proportionate review paths.", "I can align AI risk categories to the enterprise risk taxonomy and appetite."]
  },
  // Leveled bank (built 3 Dec 2026, no user review). 4 per level; pass a level with 3 of 4. Twins show only after a miss.
  quiz: [
    {
      "id": "d10-1a",
      "lv": 1,
      "q": "What is residual risk?",
      "opts": [
        "The risk before any controls are applied",
        "The risk that remains after controls are applied",
        "Risk left over from last year's audit",
        "Risk the vendor agrees to carry"
      ],
      "a": 1,
      "term": "Residual risk",
      "def": "The risk that remains after controls are applied.",
      "sec": 4,
      "card": "Residual risk",
      "why": "The first option is inherent risk. Governance aims to get residual risk within appetite, with an authorized owner accepting it.",
      "twin": {
        "q": "A team adds encryption, access controls and human review to an AI tool. Some risk still remains after all of that. What is that remaining risk called?",
        "opts": [
          "The risk before anything was done",
          "The vendor's risk",
          "The risk left over after the controls",
          "Zero risk, since controls are in place"
        ],
        "a": 2,
        "why": "Whatever remains after controls is residual risk."
      }
    },
    {
      "id": "d10-1b",
      "lv": 1,
      "q": "What is automation bias?",
      "opts": [
        "Bias in the model's training data",
        "A preference for automating every process",
        "Favoring one AI vendor over others",
        "Over-trusting AI outputs, so human reviewers rubber-stamp them"
      ],
      "a": 3,
      "term": "Automation bias",
      "def": "Over-trusting automated outputs, so human reviewers stop checking properly.",
      "sec": 1,
      "card": "Automation bias",
      "why": "It's a human-factors risk, not a data risk: the person is there, but no longer really reviewing.",
      "twin": {
        "q": "Reviewers are meant to check every AI recommendation. They approve 99.6% without changes, even when the AI is wrong. What's happening?",
        "opts": [
          "People are trusting the AI too much and no longer really checking",
          "The AI is never wrong",
          "The AI is biased against the reviewers",
          "The reviewers lack system access"
        ],
        "a": 0,
        "why": "Trusting the AI so much that review becomes a rubber stamp is automation bias."
      }
    },
    {
      "id": "d10-1c",
      "lv": 1,
      "q": "What is risk tiering?",
      "opts": [
        "Ranking vendors by price",
        "Sorting AI use cases into levels by their stakes, so review depth matches the risk",
        "Listing risks in alphabetical order",
        "Grouping staff by seniority for approvals"
      ],
      "a": 1,
      "term": "Risk tiering",
      "def": "Sorting use cases into tiers by stakes so that review depth is proportionate.",
      "sec": 3,
      "card": "Risk tiering",
      "why": "Tiering is how governance stays proportionate: light review for low stakes, full assessment for high stakes."
    },
    {
      "id": "d10-1d",
      "lv": 1,
      "q": "Which of these is one of the NIST AI RMF's trustworthy AI characteristics?",
      "opts": [
        "Low cost",
        "Open source",
        "Fair, with harmful bias managed",
        "Fastest response time"
      ],
      "a": 2,
      "term": "Trustworthy AI characteristics",
      "def": "NIST AI RMF's seven: valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; fair, with harmful bias managed.",
      "sec": 2,
      "card": "Trustworthy AI characteristics",
      "why": "The seven characteristics make a handy checklist for assessment questions. Cost and speed aren't among them."
    },
    {
      "id": "d10-2a",
      "lv": 2,
      "q": "What's the difference between AI security risk and AI risk more broadly?",
      "opts": [
        "Security covers attacks and misuse; AI risk also includes harm from AI working as designed but wrongly, unfairly or unlawfully",
        "They mean the same thing",
        "AI risk is only about cost",
        "Security risk is the broader of the two"
      ],
      "a": 0,
      "term": "AI risk vs. security risk",
      "def": "Security covers attacks and misuse. AI risk also covers harm from AI working as designed, but wrongly, unfairly, unlawfully or unwisely.",
      "sec": 0,
      "why": "A perfectly secure system can still discriminate, mislead or breach contract terms."
    },
    {
      "id": "d10-2b",
      "lv": 2,
      "q": "Why does risk tiering matter for governance?",
      "opts": [
        "It makes every review equally thorough",
        "It lets high-risk tools skip review",
        "It's required in every vendor contract",
        "It keeps governance proportionate: low tiers get light review and high tiers get full assessment, so effort matches the stakes"
      ],
      "a": 3,
      "term": "Risk tiering",
      "def": "Sorting use cases into tiers by stakes so that review depth is proportionate.",
      "sec": 3,
      "card": "Risk tiering",
      "why": "Reviewing everything heavily stalls the business; reviewing everything lightly misses the dangerous cases. Tiers put the effort where it matters."
    },
    {
      "id": "d10-2c",
      "lv": 2,
      "q": "Why is concentration risk a concern with AI?",
      "opts": [
        "There are too many models to choose from",
        "Dependence on a few model providers means their outages, price changes or model retirements hit you, outside your control",
        "Data centers are all in one city",
        "Too many people in one team use AI"
      ],
      "a": 1,
      "term": "Concentration risk",
      "def": "Dependence on a small number of providers, whose changes or failures you can't control.",
      "sec": 1,
      "card": "Concentration risk",
      "why": "When a provider retires or changes a model, every system built on it is affected at once."
    },
    {
      "id": "d10-2d",
      "lv": 2,
      "q": "What's the difference between inherent and residual risk, and which one does an owner formally accept?",
      "opts": [
        "Inherent is after controls, and the owner accepts inherent risk",
        "They're the same thing",
        "Inherent risk is before controls and residual risk is after; an authorized owner formally accepts the residual risk, within risk appetite",
        "Nobody needs to accept either"
      ],
      "a": 2,
      "term": "Inherent risk",
      "def": "The exposure before any controls are applied.",
      "sec": 4,
      "card": "Inherent risk",
      "why": "You can't accept risk you haven't reduced yet. Owners accept what's left after controls, and only within appetite."
    },
    {
      "id": "d10-3a",
      "lv": 3,
      "q": "Three AI requests arrive: a meeting summarizer for internal calls, a chatbot answering customers' billing questions, and a tool that scores loan applicants. How should their review depth differ?",
      "opts": [
        "Tier them: light review for the summarizer, more for the customer-facing chatbot, and full assessment for the loan scorer, since it affects people's access to money",
        "Review all three the same way, to be fair",
        "Review only the most expensive one",
        "Approve all three, since they're vendor tools"
      ],
      "a": 0,
      "term": "Risk tiering",
      "def": "Sorting use cases into tiers by stakes so that review depth is proportionate.",
      "sec": 3,
      "card": "Risk tiering",
      "why": "Decision impact, exposure and reversibility differ hugely between these three. The tier should too."
    },
    {
      "id": "d10-3b",
      "lv": 3,
      "q": "A fraud-scoring model passed its security review, and the sponsor says no further risk review is needed. What's missing?",
      "opts": [
        "Nothing: security was the main risk",
        "A second penetration test",
        "Non-security risks: performance, fairness, explainability to affected customers, and legal exposure",
        "Budget approval"
      ],
      "a": 2,
      "term": "AI risk vs. security risk",
      "def": "Security covers attacks and misuse. AI risk also covers harm from AI working as designed.",
      "sec": 0,
      "why": "A secure model can still be wrong, unfair or impossible to explain to the customers it flags. Security is one slice of the taxonomy."
    },
    {
      "id": "d10-3c",
      "lv": 3,
      "q": "Loan officers \"review\" every AI recommendation, but override fewer than 1 in 200, spending about 20 seconds per case. What risk does this point to, and what helps?",
      "opts": [
        "None: the AI must be accurate",
        "Automation bias: design real review, such as sampling with enough time, showing the AI's reasons, and tracking override quality",
        "Too many loan officers",
        "The AI is too slow"
      ],
      "a": 1,
      "term": "Automation bias",
      "def": "Over-trusting automated outputs, so human reviewers stop checking properly.",
      "sec": 1,
      "card": "Automation bias",
      "why": "A very low override rate with very fast reviews suggests rubber-stamping, not agreement. Oversight has to be designed, not just staffed."
    },
    {
      "id": "d10-3d",
      "lv": 3,
      "q": "A high-tier AI use case now has its controls in place, and some risk remains. Who should accept that remaining risk?",
      "opts": [
        "The developer who built it",
        "The vendor that supplied the model",
        "Nobody: it's within controls",
        "An authorized business owner, formally, within the organization's risk appetite"
      ],
      "a": 3,
      "term": "Risk appetite",
      "def": "The amount and type of risk an organization is willing to accept in pursuit of its goals.",
      "sec": 4,
      "card": "Risk appetite",
      "why": "Acceptance is a business decision by someone authorized to make it, recorded, and within appetite. Builders and vendors can't accept your risk."
    }
  ],
  scenarios: [
    { title: "Tier three requests", setup: "Intake receives three requests in one week: (1) Marketing wants AI to draft social posts reviewed by staff. (2) HR wants AI to rank job applicants for recruiters. (3) IT wants a copilot over the internal knowledge base for the service desk.", ask: "Tier each and say what review each needs.", points: [
      "(1) Low–moderate: human review, public content; reputational/IP checks, standard terms.",
      "(2) High: consequential employment decision; bias testing, explainability, legal review (employment and AI laws, e.g. NYC LL 144-style bias audit, Colorado ADMT rules from 2027), human decision authority, candidate notice.",
      "(3) Moderate: internal users; grounding scope and permission trimming, source freshness, Cyber testing if triggered.",
      "Name the tiering factors that drove each decision so the method is repeatable.",
      "Identify the business owner accepting residual risk in each case."
    ] }
  ],
  pitches: [
    { claim: "Our hiring AI is bias-free.", translate: "Some bias testing was done on some dataset.", missing: ["Which groups and metrics were tested, on what data?", "Is there an independent bias audit, and can you see it?", "How do they monitor outcomes in your applicant pool?", "What explanation and appeal do candidates get?"] }
  ],
  terms: [
    { t: "Inherent risk", d: "Risk exposure before controls are applied." },
    { t: "Residual risk", d: "Risk remaining after controls. It must be within appetite and formally accepted." },
    { t: "Risk appetite", d: "The amount and type of risk an organization is willing to accept." },
    { t: "Risk tiering", d: "Classifying use cases by risk to set proportionate review and controls." },
    { t: "Automation bias", d: "The tendency to over-trust automated outputs." },
    { t: "Algorithmic discrimination", d: "Unlawful or unfair differential outcomes produced by an automated system." },
    { t: "Explainability", d: "The ability to describe why a system produced a given output in terms people can understand." },
    { t: "Concentration risk", d: "Over-dependence on a small number of providers or models." },
    { t: "Trustworthy AI characteristics", d: "NIST's seven: valid & reliable, safe, secure & resilient, accountable & transparent, explainable & interpretable, privacy-enhanced, fair." }
  ],
  refs: []
});
