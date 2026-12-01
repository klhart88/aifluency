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
  keyQs: [
    "Beyond security, what harm could this cause while working as designed?",
    "Which tier is this, and which factors drove it?",
    "Who are the affected people, and can they get an explanation or appeal?",
    "What residual risk remains, and who is authorized to accept it?",
    "Where could reviewers rubber-stamp outputs?"
  ],
  cando: {
    1: ["I can list the main categories of AI risk beyond security.", "I can define inherent vs. residual risk and automation bias."],
    2: ["I can name NIST's trustworthy AI characteristics.", "I can explain the factors that drive an AI risk tier."],
    3: ["I can tier a described use case and justify it.", "I can identify the risks a team overlooked in a proposal."],
    4: ["I can design an AI risk-tiering methodology with proportionate review paths.", "I can align AI risk categories to the enterprise risk taxonomy and appetite."]
  },
  quiz: [
    { q: "A reviewer approves 300 AI-drafted decisions per day with minimal changes. Which risk is most evident?", opts: ["Data poisoning", "Automation bias and rubber-stamping", "Concentration risk", "Drift"], a: 1, why: "High-volume approvals with no real scrutiny signal ineffective human oversight." },
    { q: "Which factor most raises an AI use case's tier?", opts: ["It uses a popular model", "It makes or shapes decisions affecting individuals' employment or credit", "It has a chat interface", "It runs in the cloud"], a: 1, why: "Consequential decisions about people are the primary tiering driver." },
    { q: "Residual risk is:", opts: ["Risk before controls", "Risk remaining after controls are applied", "Risk transferred to a vendor", "Security risk only"], a: 1, why: "Residual risk is what must be accepted by an authorized owner." },
    { q: "Which is NOT one of NIST's trustworthy AI characteristics?", opts: ["Valid and reliable", "Privacy-enhanced", "Profitable", "Explainable and interpretable"], a: 2, why: "Profitability isn't a trustworthiness characteristic." }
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
