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
  keyQs: [
    "Is that a policy requirement, a framework recommendation, or a legal obligation?",
    "Which framework are we aligning to, and does anyone need certification?",
    "Are we a provider or a deployer under the EU AI Act for this system?",
    "Which regulatory dates actually apply to us, as currently amended?",
    "Who has decision rights, and where is that written down?"
  ],
  cando: {
    1: ["I can distinguish policy, standard, framework and regulation.", "I can name NIST AI RMF's four functions and what ISO/IEC 42001 is."],
    2: ["I can explain what each NIST function covers and how ISO 42001 differs from it.", "I can summarize EU AI Act risk tiers and the current (amended) dates."],
    3: ["I can map an organization's existing processes to NIST functions and find gaps.", "I can tell when a claimed 'requirement' is actually voluntary guidance."],
    4: ["I can design a governance operating model with decision rights and tiered review.", "I can advise on whether and when to pursue ISO 42001 alignment or certification."]
  },
  quiz: [
    { q: "Which NIST AI RMF function covers understanding an AI system's purpose, context, data and potential impacts?", opts: ["GOVERN", "MAP", "MEASURE", "MANAGE"], a: 1, why: "MAP establishes context, and it's the core of AI exposure scoping." },
    { q: "What is ISO/IEC 42001?", opts: ["A US AI law", "A certifiable AI management system standard", "A model benchmark", "An OWASP list"], a: 1, why: "42001 specifies requirements for an AI management system, and organizations can be certified against it." },
    { q: "Under the EU AI Act as amended by the 2026 Digital Omnibus, when do Annex III high-risk obligations apply?", opts: ["2 Aug 2025", "2 Aug 2026", "2 Dec 2027", "2 Aug 2030"], a: 2, why: "The Omnibus moved Annex III stand-alone high-risk obligations to 2 December 2027." },
    { q: "What happened to the original Colorado AI Act (SB 24-205)?", opts: ["It took effect unchanged in 2026", "It was replaced by SB 26-189, a narrower ADMT law effective 1 Jan 2027", "It was struck down by a court", "It became federal law"], a: 1, why: "SB 26-189 replaced it before its effective date, narrowing scope and obligations." },
    { q: "Under the Three Lines Model, which line provides independent assurance?", opts: ["First line (management)", "Second line (risk/compliance)", "Third line (internal audit)", "The vendor"], a: 2, why: "Internal audit is independent of management and gives assurance to the governing body." }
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
    { t: "AI inventory", d: "A register of AI use cases, systems, models, vendors and owners." }
  ],
  refs: [
    { t: "NIST AI RMF", u: "https://www.nist.gov/itl/ai-risk-management-framework" },
    { t: "Gibson Dunn: EU AI Act Omnibus agreement", u: "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/" },
    { t: "Arnold & Porter: Colorado narrows its AI law", u: "https://www.arnoldporter.com/en/perspectives/advisories/2026/07/colorado-narrows-its-ai-law-but-the-ftc-says-thats-not-enough" }
  ]
});
