// D06 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "robotics", code: "D06", phase: "B", title: "Intelligent Automation & Robotics",
  roles: ["sm", "cy"], nist: ["MAP", "MANAGE"],
  why: "Your team sits at the point where RPA, AI and agentic automation meet. Knowing when each fits, and how bot governance carries over to agents, is a differentiator.",
  primer: [
    { h: "Three generations of automation", body: `
<div class="tbl"><table><thead><tr><th></th><th>RPA</th><th>Intelligent automation</th><th>Agentic automation</th></tr></thead><tbody>
<tr><td>How it works</td><td>Scripted steps, often through the UI</td><td>RPA or workflow plus AI for documents, classification and extraction</td><td>A model plans and acts with tools toward a goal</td></tr>
<tr><td>Handles</td><td>Structured, stable, rule-based tasks</td><td>Semi-structured inputs such as invoices and forms</td><td>Ambiguous, variable, judgment-heavy tasks</td></tr>
<tr><td>Predictability</td><td>High</td><td>High, with confidence thresholds</td><td>Lower</td></tr>
<tr><td>Typical failure</td><td>Breaks when screens change</td><td>Low-confidence extraction</td><td>Plausible but wrong actions; manipulation</td></tr>
</tbody></table></div>
<p>The mature position is not "agents replace RPA". Use the least autonomous approach that handles the variability. Many "agent" use cases are better served by intelligent document processing (IDP) plus a deterministic workflow.</p>` },
    { h: "Bot governance carries forward", body: `
<p>Robotics teams already have disciplines that agent programs often lack:</p>
<ul>
<li><b>Bot inventory</b> with business owner, process, systems touched and credentials.</li>
<li><b>Credential vaulting</b> and dedicated bot identities.</li>
<li><b>Segregation of duties</b>: a bot that can both create and approve a vendor payment breaks SoD just as a person would.</li>
<li><b>Change control</b> and regression testing when target applications change.</li>
<li><b>Exception queues</b> where humans handle what the bot can't.</li>
<li><b>Attended vs. unattended</b>: running on a user's desktop with them present vs. on a server alone.</li>
</ul>
<p>Each maps directly to agents. An agent is an unattended bot whose script is written at run time, so the same controls apply, plus defenses against manipulation.</p>` },
    { h: "Process discovery", body: `<p><b>Process mining</b> reconstructs how processes really run from system event logs. <b>Task mining</b> observes desktop activity. Both help pick automation candidates and set baselines for value measurement.</p>` },
    { h: "Physical robotics and embodied AI", body: `
<p>If your remit touches physical robots: AI increasingly drives perception (vision models) and planning in industrial and collaborative robots (<b>cobots</b>). Risk becomes cyber-physical, where a compromised or wrong model can cause physical harm. Safety standards such as ISO 10218 (industrial robot safety) and ISO/TS 15066 (collaborative robots) apply alongside AI governance. Under the EU AI Act, AI that serves as a safety component in regulated products falls in the product-linked high-risk category.</p>` }
  ],
  keyQs: [
    "What variability does this process actually have? Does it need judgment, or just extraction?",
    "Could IDP plus a workflow do this deterministically?",
    "Does this bot or agent break segregation of duties?",
    "What lands in the exception queue, and who works it?",
    "Is the bot or agent in the inventory with an owner and a vaulted credential?"
  ],
  cando: {
    1: ["I can distinguish RPA, intelligent automation and agentic automation.", "I can define attended vs. unattended bots and IDP."],
    2: ["I can explain which kinds of process fit each approach.", "I can explain how bot governance controls map to agents."],
    3: ["I can challenge a proposal to replace a bot with an agent when a workflow suffices.", "I can spot SoD and credential issues in an automation design."],
    4: ["I can define a unified governance model for bots and agents.", "I can build an automation portfolio strategy across RPA, IDP and agents."]
  },
  quiz: [
    { q: "An invoice process has varied PDF layouts but fixed business rules. What fits best?", opts: ["Fully autonomous agent", "IDP for extraction plus a deterministic workflow with confidence thresholds", "Pure UI-scripted RPA", "Manual processing only"], a: 1, why: "The variability is in input format, not judgment. IDP handles it predictably." },
    { q: "A bot can create vendors and approve payments to them. What's the issue?", opts: ["Too slow", "Segregation of duties violation", "Needs a bigger model", "No issue if logs exist"], a: 1, why: "The SoD principle applies to automated identities just as to people." },
    { q: "What is process mining?", opts: ["Extracting crypto", "Reconstructing actual process flows from system event logs", "Training a model on processes", "Scraping websites"], a: 1, why: "Process mining uses event logs to show how processes actually run." },
    { q: "How is an agent like an unattended bot?", opts: ["Both are always deterministic", "Both act without a person present and need identity, inventory and change controls", "Neither needs credentials", "Both are physical robots"], a: 1, why: "Bot governance disciplines carry over to agents, plus manipulation defenses." }
  ],
  scenarios: [
    { title: "Replace the brittle bot", setup: "An accounts-payable RPA bot breaks every time the ERP screens change. A vendor proposes replacing it with an AI agent that \"figures out the screens itself\".", ask: "How do you evaluate the proposal?", points: [
      "Diagnose the brittleness: it's UI dependence, not judgment. Could an API or integration replace screen scraping?",
      "AP is SOX-relevant: determinism, audit trail and SoD matter more than flexibility.",
      "An agent navigating the UI adds unpredictability and new failure modes (wrong field, wrong vendor).",
      "If AI is used, constrain it: confidence thresholds, human approval on payments, a regression eval set.",
      "Bot identity, vaulted credentials and change control still apply.",
      "Compare total cost: maintenance of current bot vs. agent run cost plus added controls."
    ] }
  ],
  pitches: [
    { claim: "Agentic automation makes RPA obsolete; our agents adapt to any process automatically.", translate: "An LLM-driven automation layer, flexible but less predictable than scripted bots.", missing: ["How are actions constrained and approved in financially material processes?", "What evidence trail does it produce for auditors?", "How does it behave when confidence is low?", "What does it cost per transaction vs. current bots?"] }
  ],
  terms: [
    { t: "RPA", d: "Robotic process automation: software bots that execute scripted, rule-based steps, often through user interfaces." },
    { t: "IDP", d: "Intelligent document processing: AI-based extraction and classification of documents." },
    { t: "Attended bot", d: "A bot that runs on a user's desktop, triggered by and alongside the user." },
    { t: "Unattended bot", d: "A bot that runs on its own on a server, on a schedule or trigger." },
    { t: "Process mining", d: "Analyzing system event logs to reconstruct how processes actually run." },
    { t: "Exception queue", d: "Where items an automation can't handle are routed for human processing." },
    { t: "Cobot", d: "A collaborative robot designed to work safely alongside people." },
    { t: "Segregation of duties (SoD)", d: "Splitting conflicting tasks so no single identity, human or bot, controls a whole sensitive process." }
  ],
  refs: []
});
