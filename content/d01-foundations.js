// D01 content. Loaded after js/core.js, before js/app.js.
DOMAINS.push({
  id: "foundations", code: "D01", phase: "A", title: "AI Foundations & Vocabulary",
  roles: ["sm", "cy", "gr"], nist: ["MAP"],
  why: "Every other conversation rests on precise vocabulary. Fluency starts with telling look-alike terms apart and knowing what an LLM can and cannot do.",
  primer: [
    { h: "Three families of AI", body: `
<p>Most confusion comes from lumping different kinds of AI together. Sort them first.</p>
<ul>
<li><b>Predictive / traditional machine learning.</b> Learns patterns from structured historical data to classify or forecast: fraud scores, churn prediction, credit models. It produces a number or a label. It has been in enterprises for 20+ years and is usually covered by model risk management.</li>
<li><b>Generative AI.</b> Produces new content: text, code, images, summaries. Large language models (LLMs) are the main example. The model <i>creates</i> output that did not exist before.</li>
<li><b>Agentic AI.</b> Uses a generative model as a reasoning engine inside a loop that can <i>take actions</i>: call tools, query systems, send messages, update records. The model <i>acts</i>.</li>
</ul>
<p>The risk profile shifts at each step. A wrong prediction is a bad number. A wrong generation is bad content a person may rely on. A wrong action changes something in the world.</p>` },
    { h: "How an LLM works, at the level you need", body: `
<p>An LLM is trained on huge amounts of text to predict the next <b>token</b> (a word fragment). At run time (<b>inference</b>) it repeatedly predicts the most plausible next token given everything in its <b>context window</b>: your instructions, the conversation, and any documents supplied.</p>
<ul>
<li><b>It does not look facts up.</b> Unless documents are supplied in context, answers come from patterns learned in training. That is why it can be fluent and wrong at the same time: a <b>hallucination</b>.</li>
<li><b>It has a knowledge cutoff.</b> It knows nothing after its training data ends unless you give it current information.</li>
<li><b>It is non-deterministic.</b> The same question can produce different answers. This matters for testing: you cannot prove quality with one test run. You need a set of test cases scored statistically.</li>
<li><b>The context window is its working memory.</b> Anything placed there, including malicious text hidden in a document, can influence its behavior. This is the root of prompt injection.</li>
</ul>` },
    { h: "Kinds of models", body: `
<ul>
<li><b>Foundation / frontier models</b>: large general-purpose models from providers such as Anthropic, OpenAI, Google and Meta.</li>
<li><b>Open-weight models</b>: models whose weights you can download and run yourself (for example Llama, Mistral). You get more control and carry more operational and security burden.</li>
<li><b>Reasoning models</b>: models that spend extra compute "thinking" before answering. They are better on multi-step problems but slower and costlier.</li>
<li><b>Multimodal models</b>: accept images, audio, documents or video as well as text.</li>
<li><b>Small / specialized models</b>: cheaper and faster for narrow tasks such as classification or routing.</li>
<li><b>Embedding models</b>: turn text into numeric vectors for semantic search. They power retrieval (RAG).</li>
</ul>` },
    { h: "Provider, model family, model, application", body: `
<p>Vendor reviews go wrong when these get blurred. Keep them separate:</p>
<div class="tbl"><table><thead><tr><th>Term</th><th>What it is</th><th>Example</th><th>Governance question</th></tr></thead><tbody>
<tr><td><b>Provider</b> (AI developer)</td><td>The company that builds and serves models</td><td>OpenAI, Anthropic, Google, Meta, Microsoft</td><td>Is this provider approved, and under what contract terms?</td></tr>
<tr><td><b>Model family</b></td><td>A line of models sharing a name</td><td>GPT, Claude, Gemini, Llama</td><td>Which family is behind this feature?</td></tr>
<tr><td><b>Model (version)</b></td><td>One specific trained model, identified by its version name</td><td>A specific numbered GPT or Claude release; a fraud-detection model</td><td>Which exact version is deployed, and will we be told when it changes?</td></tr>
<tr><td><b>Application</b></td><td>The product people use, built on one or more models</td><td>ChatGPT, Claude.ai, Microsoft Copilot, a vendor's SaaS app</td><td>Who uses it, for what, and who owns it?</td></tr>
<tr><td><b>MCP server / connector</b></td><td>A connection layer that gives AI access to tools and data. It is not a model.</td><td>A server giving an assistant access to SharePoint or Jira</td><td>What can it reach, with what permissions, and what can it do?</td></tr>
</tbody></table></div>
<p><b>Model vs. LLM.</b> Every LLM is a model, but not every model is an LLM. A fraud-scoring model is a model (predictive ML), not an LLM.</p>
<p><b>The naming trap.</b> OpenAI is the provider, GPT is the model family, a numbered GPT release is a specific model, and ChatGPT is the application. "Claude" and "Gemini" are used for both the model family and the app. In a vendor review, always ask which one is meant, and which exact version.</p>` },
    { h: "Four ways to adapt a model, cheapest first", body: `
<ol>
<li><b>Prompting.</b> Instructions and examples in the prompt, including a <b>system prompt</b> set by the application.</li>
<li><b>Retrieval-augmented generation (RAG).</b> Fetch relevant company content at question time and hand it to the model. This is the usual way to ground AI in your own, changing data.</li>
<li><b>Tool use.</b> Let the model call functions and APIs to get live data or take actions.</li>
<li><b>Fine-tuning.</b> Further train the model on your examples to change style or teach a narrow task. It is less often needed than people assume, and it does not reliably add current facts.</li>
</ol>
<p>When someone proposes fine-tuning to "make it know our policies," the fluent response is to ask why RAG would not work first.</p>` }
  ],
  // "In practice" scene (v2, 1 Dec pilot feedback). Steps: intro card -> shared beats -> pause -> the chosen
  // level's own branch -> end card. Action beats wait for a tap on PolicyPal before Next unlocks.
  scene: {
    title: "Ten perfect answers",
    product: "PolicyPal",
    idle: "PolicyPal: ask me about HR policies",
    intro: "PolicyPal is an HR assistant that will answer leave and benefits questions for 4,000 employees. Today the team shows it at sprint review. Watch what happens, and at one point you'll choose what to ask.",
    cast: [
      { id: "priya", name: "Priya", role: "HR director, sponsor", tone: "c1" },
      { id: "marcus", name: "Marcus", role: "Developer", tone: "c2" },
      { id: "you", name: "You", role: "Risk & governance", tone: "c3" }
    ],
    beats: [
      { intro: true },
      { who: "marcus", say: "PolicyPal is ready. Go ahead, ask it something about our leave policy. I've lined up ten questions.",
        action: { aid: "ask1", label: "Ask PolicyPal", q: "How many weeks of parental leave do I get?", a: "Full-time employees get 16 weeks of paid parental leave, starting from the birth or placement date." } },
      { cap: "Marcus works through the rest of his ten questions. Every answer comes back clear and correct.", screen: { tally: 10, label: "of 10 answered correctly" } },
      { who: "priya", say: "That's flawless. Let's roll it out to all 4,000 employees next week." },
      { who: "you", think: "Everyone's nodding. Ten good answers... but what do they actually prove?" },
      { pause: true, prompt: "What would you ask here?", options: [
        { lv: 1, q: "Does it look things up, or answer from what it learned in training?",
          note: "Finds out where the answers come from.",
          outcome: "Your L1 question found where the answers come from, which is useful. But nobody tested whether ten answers proved it was ready, so employees found the gap instead.",
          branch: [
            { who: "marcus", say: "It reads the policy documents when you ask. That's how it knows our numbers." },
            { who: "priya", say: "So it reads our own documents. Then it's accurate. Let's launch next week." },
            { cap: "PolicyPal launches. Three weeks later, an employee asks something nobody tested.",
              action: { aid: "late", label: "Show the employee's question", q: "Is my parental leave paid?", a: "You're entitled to 16 weeks of parental leave." } },
            { who: "priya", say: "HR has 40 tickets from people who think their leave is unpaid. How did testing miss this?" },
            { who: "marcus", say: "We only ever tested the ten questions I picked." }
          ] },
        { lv: 2, q: "Will the same question give the same answer every time, and how are we testing for that?",
          note: "Surfaces that answers vary and that ten questions isn't testing.",
          outcome: "Your L2 question surfaced the real issues: answers vary, and ten questions isn't testing. But without a test set and a pass rate, \"more testing\" had no finish line.",
          branch: [
            { who: "marcus", say: "Not word for word... and honestly, the testing is these ten." },
            { who: "priya", say: "But it's mostly right, isn't it? Let's do a bit more testing, then launch." },
            { who: "marcus", say: "Sure. I'll try a few more questions this week." },
            { cap: "\"A bit more testing\" has no finish line. Two weeks later the team is still debating whether it's ready, and launch slips again." },
            { who: "priya", say: "Is it ready or not? I need a yes or a no." }
          ] },
        { lv: 3, q: "What's the test set, and what pass rate counts as done?",
          note: "Names what's missing and asks the room to define \"done\" before launch.",
          outcome: "Your L3 question turned a demo into a decision: a defined test set, and a pass rate agreed before launch.",
          branch: [
            { who: "marcus", say: "Right now, the test set is the ten I picked. Let me run the first one again.",
              action: { aid: "rerun", rerun: true, label: "Run the same question again", a: "You're entitled to 16 weeks of parental leave." } },
            { cap: "Same question, second run. This time the answer drops \"paid\" and the start date." },
            { who: "priya", say: "Huh. Both sound right. Which one will people get?" },
            { who: "you", say: "Either one. It can vary. Let's have HR pull 150 real questions employees ask, score every answer, and agree that 95% must be fully correct before we launch." },
            { who: "priya", say: "So, two more weeks?" },
            { who: "you", say: "Two weeks to know it's right for 4,000 people, instead of finding out from them." }
          ] }
      ] },
      { end: true, takeaway: "Ten good answers is a demo, not evidence. Because LLM output is non-deterministic, quality is measured over a representative test set, scored repeatedly, against a pass threshold agreed before launch.", terms: ["Non-deterministic", "Representative test set", "Pass threshold"], sec: 1 }
    ]
  },
  keyQs: [
    { lv: 1, q: "When you say \"AI\" here, do you mean predictive, generative or agentic?", when: "Someone says \"AI\" without saying what kind", sec: 0 },
    { lv: 1, q: "Is that the app people use, or the model underneath it?", when: "A product name is used for everything", sec: 3 },
    { lv: 1, q: "Does it look things up, or answer from what it learned in training?", when: "Someone trusts an answer as fact", sec: 1 },
    { lv: 2, q: "Where does the answer's information come from: training data, retrieved documents or a live system?", when: "Accuracy or freshness is in question", sec: 1 },
    { lv: 2, q: "Why fine-tuning rather than retrieval for this?", when: "Someone proposes fine-tuning to \"teach it our data\"", sec: 4 },
    { lv: 2, q: "Will the same question give the same answer every time, and how are we testing for that?", when: "A demo is being treated as proof", sec: 1 },
    { lv: 3, q: "Is this predictive, generative or agentic, and what does that mean for how we review it?", when: "A new use case reaches intake", sec: 0 },
    { lv: 3, q: "Which model, which version, who hosts it, and will we be told when it changes?", when: "A vendor review", sec: 3 },
    { lv: 3, q: "What's the test set, and what pass rate counts as done?", when: "Someone asks to launch", sec: 1 },
    { lv: 3, q: "What happens downstream when the output is wrong, and who catches it?", when: "Any AI output feeds a decision or an action", sec: 0 }
  ],
  cando: {
    1: ["I can tell predictive, generative and agentic AI apart.", "I can define token, context window, inference and hallucination."],
    2: ["I can explain in plain language why LLMs hallucinate.", "I can explain the difference between prompting, RAG, tool use and fine-tuning."],
    3: ["Given a product description, I can identify which family of AI is in play and what that implies for risk.", "I can challenge a claim that fine-tuning or a bigger model will 'fix' accuracy."],
    4: ["I can advise on which adaptation approach fits a business use case and why.", "I can explain AI capabilities and limits to executives without hype or fear."]
  },
  // Leveled bank approved 30 Nov 2026 (doc: D01 leveled question bank). 4 per level; pass a level with 3 of 4.
  // A twin is shown only when its jargon item is missed; it doesn't count toward the level.
  quiz: [
    { id: "d01-1a", lv: 1, q: "An LLM is described as non-deterministic. What does that mean?", opts: ["It can't reliably follow fixed rules or instructions", "It can give a different answer to the same question each time it runs", "Its answers can't be traced back to a source", "It keeps learning from each conversation it has"], a: 1,
      term: "Non-deterministic", def: "The same input can produce a different output each time you run it.", sec: 1, card: "Non-deterministic",
      why: "Variation between runs is built into how LLMs generate text. The last option is a common misconception: most deployed models don't learn from your conversations.",
      twin: { q: "You ask an AI assistant the exact same question twice and get two differently worded answers. What does that tell you?", opts: ["The model was updated between your two questions", "The second answer is better, because it learned from the first", "Nothing is broken: varied answers are normal, which is why one test run can't prove quality", "One of the two answers must be a hallucination"], a: 2,
        why: "Same question, different wording is normal behavior. It's the reason testing needs many runs." } },
    { id: "d01-1b", lv: 1, q: "What is a \"hallucination\" in AI?", opts: ["Fluent, confident output that is false or not supported by any source", "Output that is offensive or inappropriate", "Hidden instructions in a document that hijack the model's behavior", "When the model refuses to answer a question"], a: 0,
      term: "Hallucination", def: "Fluent, confident output that is false or unsupported by sources.", sec: 1, card: "Hallucination",
      why: "The third option is prompt injection, a different problem that also lives in the context window.",
      twin: { q: "An assistant writes a polished summary that quotes \"Policy section 4.7\". The policy has no section 4.7. What most likely happened?", opts: ["It found an older version of the policy", "It produced plausible-sounding text that isn't based on a real source", "Someone tampered with the policy library", "Its knowledge cutoff was reached"], a: 1,
        why: "LLMs generate plausible text; they don't look facts up unless documents are supplied. The first option invents a retrieval that didn't happen." } },
    { id: "d01-1c", lv: 1, q: "Which of these describes agentic AI?", opts: ["AI that creates new text, images or code", "AI that scores or classifies using historical data", "A chatbot that answers from your company's documents", "AI that works toward a goal in a loop and takes actions, such as calling tools or updating records"], a: 3,
      term: "Agentic AI", def: "A generative model inside a loop that can take actions; the model acts.", sec: 0,
      why: "The first option is generative AI, the second is predictive ML, and the third is generative AI with retrieval (RAG). Only the last takes actions." },
    { id: "d01-1d", lv: 1, q: "In \"OpenAI's GPT models power ChatGPT\", which one is the application?", opts: ["OpenAI", "GPT", "ChatGPT", "The models"], a: 2,
      term: "AI application", def: "The product people use, built on one or more models.", sec: 3, card: "AI application",
      why: "OpenAI is the provider and GPT is the model family. ChatGPT is the app people use." },

    { id: "d01-2a", lv: 2, q: "Why can an LLM sound fluent and still be wrong?", opts: ["It searches the web for facts but sometimes picks the wrong page", "It predicts plausible next words from patterns in its training, rather than looking up verified facts", "It is tuned to always sound confident, which overrides what it actually knows", "Most of its training data is low-quality internet text"], a: 1,
      term: "Hallucination", def: "Fluent, confident output that is false or unsupported by sources.", sec: 1, card: "Hallucination",
      why: "The first option is the trap of confusing generation with retrieval: unless documents are supplied, nothing is looked up. Low-quality data can make things worse but isn't the root cause." },
    { id: "d01-2b", lv: 2, q: "A policy assistant must reflect policies that change weekly. Why is RAG usually a better fit than fine-tuning?", opts: ["RAG makes the model smarter overall", "RAG removes the risk of hallucination completely", "Fine-tuning is only possible with open-weight models", "RAG fetches the current text at question time; fine-tuning bakes in a snapshot and doesn't reliably add facts"], a: 3,
      term: "Retrieval-augmented generation (RAG)", def: "Fetching relevant documents at question time and giving them to the model, so it answers from current sources instead of memory.", sec: 4,
      why: "\"Removes the risk completely\" is a common overclaim: RAG reduces hallucination but doesn't eliminate it." },
    { id: "d01-2c", lv: 2, q: "A colleague says: \"Our fraud-scoring model is an LLM, so it needs our generative AI controls.\" What's the accurate correction?", opts: ["A fraud-scoring model is usually predictive ML: a model, but not an LLM, so model risk management is the likelier fit", "Correct: all modern AI models are LLMs", "Fraud models aren't AI at all; they're business rules", "It only counts as an LLM if a provider such as OpenAI hosts it"], a: 0,
      term: "Model vs. LLM", def: "A model is any trained system that turns inputs into outputs. An LLM is one kind of model, trained on language.", sec: 3, card: "Model vs. LLM",
      why: "Every LLM is a model, but not every model is an LLM. Sorting the family first decides which controls apply." },
    { id: "d01-2d", lv: 2, q: "Why can't one passing test run show that an LLM feature works?", opts: ["Test environments never match production data", "The model learns from every input, so it changes each time it's used", "Outputs vary between runs, so quality has to be measured over many representative cases against a pass threshold", "Only human reviewers can judge LLM output"], a: 2,
      term: "Non-deterministic", def: "The same input can produce a different output each time you run it.", sec: 1, card: "Non-deterministic",
      why: "The first option is sometimes true, but it isn't what makes one run insufficient. Because outputs vary, quality is a statistical property." },

    { id: "d01-3a", lv: 3, q: "At sprint review, a chatbot answers all 10 demo questions perfectly. The sponsor wants to launch next week. What's the best next step?", opts: ["Re-run the same 10 questions three more times to confirm the answers hold", "Build a representative test set with subject-matter experts, run it repeatedly, and agree a pass threshold before launch", "Launch with a disclaimer that answers may be inaccurate", "Switch to a larger model so the answers are more consistent"], a: 1,
      term: "Non-deterministic", def: "The same input can produce a different output each time you run it.", sec: 1, card: "Non-deterministic",
      why: "Re-running deals with variation but not coverage: 10 hand-picked questions aren't representative. A disclaimer or a bigger model skips measuring quality at all." },
    { id: "d01-3b", lv: 3, q: "A vendor's \"AI assistant\" reads incoming invoices, drafts a payment and submits it to the finance system when it's confident. Which question matters most first?", opts: ["Which model family does it use?", "How good is it at summarizing invoices?", "What can it do without a human approving it, and what permissions does it have in the finance system?", "Was it trained on our invoices?"], a: 2,
      term: "Agentic AI", def: "A generative model inside a loop that can take actions; the model acts.", sec: 0,
      why: "Submitting payments is an action, which makes this agentic. A wrong action changes something in the world, so autonomy and permissions come first. The model family matters, but later." },
    { id: "d01-3c", lv: 3, q: "An HR assistant tells an employee last year's 401(k) match. What's the most revealing first question?", opts: ["Which provider built the model?", "Can we fine-tune it on this year's benefits guide?", "How many employees use it?", "Does it answer from retrieved documents or from training data, and when was its source last updated?"], a: 3,
      term: "Knowledge cutoff", def: "The date after which a model has no training data, unless current information is supplied.", sec: 1, card: "Knowledge cutoff",
      why: "An outdated answer means either stale sources or no retrieval at all. Fine-tuning jumps to a fix (and the wrong one) before diagnosing." },
    { id: "d01-3d", lv: 3, q: "A software vendor says, \"Our product uses Claude.\" What's the most precise follow-up?", opts: ["Is Anthropic on our approved vendor list?", "Do you mean the Claude app or Claude models through an API? Which exact model version, through which service, and under what data terms?", "Is Claude generative or agentic?", "Can you demo Claude inside your product?"], a: 1,
      term: "Model family vs. application", def: "\"Claude\" names both Anthropic's model family and its app, so you have to ask which is meant.", sec: 3, card: "Model family",
      why: "The approved-vendor question is fair governance but doesn't pin down what's actually running." }
  ],
  scenarios: [
    { title: "Faster credit decisions", setup: "A business leader says: \"We'll use ChatGPT to make our small-business credit decisions faster. The team already pastes applications in and it gives a recommendation.\"", ask: "What do you clarify and flag before this goes any further?", points: [
      "This is a consequential decision about people. A generative chatbot is the wrong tool for the decision itself, and it may already be in shadow use.",
      "Applicant data (likely PII and financial data) is being pasted into a tool. Is it the enterprise version with no-training terms?",
      "Regulated lending requires explainable adverse-action reasons and fair-lending controls. LLM output is hard to explain and inconsistent.",
      "Existing model risk management likely applies (SR 11-7 style validation in banking).",
      "Define a human decision-maker and what the AI may do: summarize documents vs. recommend vs. decide.",
      "There is no evaluation of accuracy or bias. Treat it as a high-risk use case and route it to formal intake."
    ] }
  ],
  pitches: [
    { claim: "Our proprietary AI learns your business and gets smarter every day.", translate: "Probably a third-party foundation model with RAG over your data, and possibly using your data to improve their product.", missing: ["Which base model and provider sits underneath?", "Is customer data used for training or 'improvement'? Can you opt out contractually?", "What does 'learns' mean: retained memory, retrieval index, or retraining?", "How is quality measured, and what happens when it degrades?"] }
  ],
  terms: [
    { t: "Large language model (LLM)", d: "A model trained on large text corpora to predict the next token. It is the engine of most generative AI." },
    { t: "Token", d: "The unit an LLM reads and writes, roughly three-quarters of a word. Usage and cost are measured in tokens." },
    { t: "Context window", d: "How much text (instructions, conversation, documents) the model can consider at once. It is its working memory." },
    { t: "Inference", d: "Running a trained model to produce output, as opposed to training it." },
    { t: "Hallucination", d: "Fluent, confident output that is false or unsupported by sources." },
    { t: "Knowledge cutoff", d: "The date after which the model has no training data." },
    { t: "Open-weight model", d: "A model whose weights can be downloaded and self-hosted. More control, more operational burden." },
    { t: "Reasoning model", d: "A model that spends extra compute thinking before answering. Better at multi-step problems, slower and costlier." },
    { t: "Fine-tuning", d: "Further training a model on your examples to adjust behavior. Not a reliable way to add current facts." },
    { t: "System prompt", d: "Standing instructions set by the application that frame every conversation." },
    { t: "Multimodal", d: "A model that accepts or produces more than text, such as images, audio or documents." },
    { t: "AI provider", d: "The company that builds and serves models, such as OpenAI, Anthropic or Google." },
    { t: "Model family", d: "A line of related models sharing a name, such as GPT, Claude or Gemini." },
    { t: "AI application", d: "The product people use, built on one or more models, such as ChatGPT, Claude.ai or Copilot." },
    { t: "Model vs. LLM", d: "Every LLM is a model; not every model is an LLM. A fraud-scoring model is a model but not an LLM." },
    { t: "Non-deterministic", d: "The same input can produce a different output each time. Quality has to be measured over many test cases, not proven by one run." }
  ],
  refs: [
    { t: "NIST AI 600-1: Generative AI Profile", u: "https://www.nist.gov/itl/ai-risk-management-framework" }
  ]
});
