import sys; sys.path.insert(0, "/home/claude/trainer/tools")
from build_domain import build

def Q(id, lv, q, opts, a, term, defn, sec, why, card=None, twin=None):
    d = {"id": id, "lv": lv, "q": q, "opts": opts, "a": a, "term": term, "def": defn, "sec": sec}
    if card: d["card"] = card
    d["why"] = why
    if twin: d["twin"] = twin
    return d

quiz = [
  Q("d04-1a", 1, "What is permission trimming?",
    ["Filtering retrieval results to what the person asking is already allowed to see", "Removing old documents from the index", "Limiting the model's access to the internet", "Cutting long documents into smaller passages"], 0,
    "Permission trimming", "Filtering retrieval results to what the requesting user is entitled to see.", 1,
    "The last option is chunking, a different step. Permission trimming is about who is asking, not how documents are stored.",
    card="Permission trimming",
    twin={"q": "Two employees ask the company assistant the same question. The manager's answer draws on a salary spreadsheet; the analyst, who can't open that file, gets an answer without it. What is the assistant doing?",
          "opts": ["Guessing each person's seniority", "Only using documents each person could already open", "Making up different answers at random", "Hiding answers from junior staff on purpose"], "a": 1,
          "why": "Answering each person only from what they could already open is exactly what permission trimming means."}),
  Q("d04-1b", 1, "In RAG, what is an embedding?",
    ["A document stored inside another document", "An AI feature built into a SaaS product", "A citation linking an answer to its source", "A list of numbers representing the meaning of a passage, used to find related text"], 3,
    "Embedding", "A numeric vector representing the meaning of text, used for semantic search.", 0,
    "Don't confuse it with embedded AI (D02). An embedding is how passages are turned into numbers so similar meanings can be found, even with different words.",
    card="Embedding",
    twin={"q": "You type \"parental leave\" and the search tool finds a passage about \"time off after having a baby\", even though the words don't match. What makes that possible?",
          "opts": ["Each passage is turned into numbers that capture its meaning, so similar meanings land close together", "Someone tagged every document by hand", "A person reads each search and picks the answer", "It searches the whole internet"], "a": 0,
          "why": "Matching on meaning rather than exact words is what embeddings make possible."}),
  Q("d04-1c", 1, "In a RAG pipeline, what happens at the \"retrieve\" step?",
    ["Documents are split into passages", "At question time, the most relevant passages are found", "The model writes the answer", "The system connects to sources such as SharePoint"], 1,
    "RAG (retrieval-augmented generation)", "Retrieving relevant content at question time and supplying it to the model to generate an answer.", 0,
    "The steps are ingest, chunk, embed, index, retrieve, generate. Retrieve is the search at question time; generate is the writing.",
    card="RAG (retrieval-augmented generation)"),
  Q("d04-1d", 1, "What is \"oversharing\"?",
    ["An AI giving answers that are too long", "Content accessible to more people than intended", "Sending the same data to two vendors", "Employees sharing their AI chats with colleagues"], 1,
    "Oversharing", "Content accessible to more people than intended. AI search makes it easy to find.", 1,
    "Oversharing existed long before AI. Grounded AI just makes it easy to find.",
    card="Oversharing"),

  Q("d04-2a", 2, "Why can retrieval through a service account be riskier than permission-aware retrieval?",
    ["Service accounts are slower", "The AI can reach everything the service account can, so it may surface content the person asking should never see", "Service accounts can't use embeddings", "Permission-aware retrieval doesn't cite sources"], 1,
    "Permission trimming", "Filtering retrieval results to what the requesting user is entitled to see.", 1,
    "With a service account, the AI's reach is the account's reach, not the user's. That breaks your existing access model.",
    card="Permission trimming"),
  Q("d04-2b", 2, "An assistant respects every user's existing permissions. Why can it still expose sensitive files?",
    ["Files that were technically open but practically hidden, like an \"everyone\" link on a salary sheet, become one question away", "It can't: permission-aware means safe", "The model memorizes every file", "Permissions only apply to email"], 0,
    "Oversharing", "Content accessible to more people than intended. AI search makes it easy to find.", 1,
    "Permission-aware AI follows your permissions faithfully, including the bad ones. It turns old access hygiene debt into live exposure.",
    card="Oversharing"),
  Q("d04-2c", 2, "How does RAG help with a model's knowledge cutoff, and what's the catch?",
    ["It retrains the model every night", "It removes the cutoff permanently", "It makes the model search the live internet",
     "It supplies current documents at question time, but answers are only as current as the index: if sources aren't refreshed, answers go stale"], 3,
    "Knowledge cutoff", "The date after which a model has no training data, unless current information is supplied.", 0,
    "This revisits your D01 soft spot. Retrieval gets past the cutoff, but freshness now depends on keeping the indexed sources current.",
    card="Knowledge cutoff"),
  Q("d04-2d", 2, "A grounded assistant cites a real policy document but gives a wrong answer. How is that possible?",
    ["It can't happen when there's a citation", "The citation must be fake", "Grounding reduces errors but doesn't guarantee correctness: the model can misread what it retrieved, or the document may be outdated", "The vector database corrupted the file"], 2,
    "Grounding", "Tying model output to supplied, verifiable sources.", 2,
    "A citation shows where the answer came from, not that it's right. Check that the source is current and actually says what the answer claims.",
    card="Grounding"),

  Q("d04-3a", 3, "A ticketing vendor adds \"Ask anything about your tickets\". Your intake form asks \"Is this an AI app?\" What's the better scoping question?",
    ["What information can the AI feature reach, where is its index stored, and does it follow the app's existing roles?", "Which model does it use?", "Is the vendor ISO certified?", "How many users will try it?"], 0,
    "Vector database", "A store optimized for searching embeddings. It often holds sensitive copies of content.", 2,
    "Grounding adds a new copy of your data and a new access path. \"Is it AI?\" can't see either; asking what it can reach and where the index lives can.",
    card="Vector database"),
  Q("d04-3b", 3, "Before rolling out an enterprise copilot that searches SharePoint for 5,000 staff, what's the most important prerequisite?",
    ["Train everyone on writing good prompts", "Fix access hygiene: find and close overshared sites and \"everyone\" links, because the copilot will surface whatever people can technically reach", "Choose the largest available model", "Turn off citations to keep answers short"], 1,
    "Oversharing", "Content accessible to more people than intended. AI search makes it easy to find.", 1,
    "A copilot exposes whatever your permissions already allow. Clean up the permissions first, or the rollout becomes a company-wide search for hidden files.",
    card="Oversharing"),
  Q("d04-3c", 3, "An HR assistant gives different answers about the remote-work policy depending on how the question is worded. Its sources include the 2023, 2024 and 2025 versions of the policy. What's the root cause, and the fix?",
    ["The model is too small, so upgrade it", "Add \"always answer consistently\" to the prompt", "Data readiness: retire the old versions, mark the current one as authoritative, and give the library an owner who keeps it current", "Turn retrieval off"], 2,
    "Data readiness", "Clean, current, owned and classified sources. AI quality is capped by data quality.", 3,
    "Three versions in the index means three answers. The fix is in the data and its ownership, not in the model or the prompt.",
    card="Data readiness"),
  Q("d04-3d", 3, "A team wants to add the legal department's contract repository to the company-wide assistant \"because more data makes it smarter\". What's the most important question?",
    ["How many contracts are there?", "Which embedding model will it use?", "Can it summarize contracts?", "Who decides when sources are added, who will be able to retrieve from this one, and will retrieval respect the repository's permissions?"], 3,
    "Connector", "An integration that lets an AI system read from or act on another system.", 2,
    "Every new source widens what the AI can reach and leak. Adding sources needs an owner and a decision, not just enthusiasm.",
    card="Connector"),
]

keyqs = [
  {"lv": 1, "when": "Someone says the AI \"knows our documents\"", "q": "Which sources can it retrieve from?", "sec": 0},
  {"lv": 1, "when": "An assistant gives you an answer", "q": "Which documents did that answer come from?", "sec": 0},
  {"lv": 1, "when": "Someone mentions a vector database or index", "q": "What content is copied into it, and where does it live?", "sec": 0},
  {"lv": 2, "when": "A grounded assistant is proposed", "q": "Does retrieval run as the user, or as a service account?", "sec": 1},
  {"lv": 2, "when": "An answer comes back with a citation", "q": "Is the cited document current and authoritative?", "sec": 3},
  {"lv": 2, "when": "Someone says \"it's permission-aware, so it's safe\"", "q": "What overshared files could it surface that people never knew they could open?", "sec": 1},
  {"lv": 3, "when": "A vendor adds \"ask anything about your data\"", "q": "What can it reach, where are embeddings and prompts stored, by whom, and for how long?", "sec": 2},
  {"lv": 3, "when": "Someone wants to add a new source", "q": "Who decides when sources are added, and who will be able to retrieve from them?", "sec": 2},
  {"lv": 3, "when": "A copilot rollout is being planned", "q": "Have we fixed access hygiene first: overshared sites, \"everyone\" links, stale content?", "sec": 1},
  {"lv": 3, "when": "Different people get conflicting answers", "q": "Are there duplicate or outdated versions in the index, and who owns retiring them?", "sec": 3},
]

scene = {
  "title": "One question away",
  "product": "AskHR",
  "idle": "AskHR: ask anything about HR",
  "intro": "AskHR is a new assistant that searches HR's SharePoint sites to answer employee questions. It has been piloted with 20 HR staff. Today the team decides whether to open it to all 5,000 employees. Watch what happens, and at one point you'll choose what to ask.",
  "cast": [
    {"id": "grace", "name": "Grace", "role": "HR operations lead", "tone": "c1"},
    {"id": "ben", "name": "Ben", "role": "IT platform admin", "tone": "c2"},
    {"id": "you", "name": "You", "role": "Risk & governance", "tone": "c3"},
  ],
  "beats": [
    {"intro": True},
    {"who": "grace", "say": "The pilot's gone brilliantly, and people love it. I'd like to open it to everyone next week."},
    {"who": "ben", "say": "And it's permission-aware. It only uses files the person asking could already open. Try a question from the pilot.",
     "action": {"aid": "pilotq", "label": "Ask AskHR", "q": "What's the salary band for a senior analyst?", "a": "Senior analysts are paid $92,000 to $118,000 (source: Comp_Bands_2026.xlsx)."}},
    {"cap": "The answer cites a compensation spreadsheet. It isn't meant to be visible to everyone."},
    {"who": "ben", "say": "That file's on an HR site. Let me check how it's shared.",
     "action": {"aid": "sharing", "label": "Check the file's sharing", "note": True, "a": "Comp_Bands_2026.xlsx. Shared with: Everyone except external users. Link created in 2023."}},
    {"who": "you", "think": "Permission-aware, sure. But the permission says \"everyone\"."},
    {"pause": True, "prompt": "What would you ask here?", "options": [
      {"lv": 1, "q": "Which sources does AskHR retrieve from?",
       "note": "Finds out what it can reach.",
       "outcome": "Your L1 question found what AskHR searches, but not who could really see those files. An old \"everyone\" link turned a hidden spreadsheet into a one-question answer.",
       "branch": [
         {"who": "ben", "say": "Everything on the HR SharePoint sites. About 40,000 files."},
         {"who": "grace", "say": "Good, so it's our own HR content. Let's open it up."},
         {"cap": "AskHR goes live for all 5,000 employees. On day two, a new joiner asks a simple question.",
          "action": {"aid": "day2", "label": "Show the day-two question", "q": "What do senior analysts earn here?", "a": "Senior analysts are paid $92,000 to $118,000 (source: Comp_Bands_2026.xlsx)."}},
         {"who": "grace", "say": "Screenshots of our salary bands are all over the company chat. How did this happen?"},
       ]},
      {"lv": 2, "q": "It's permission-aware, but what overshared files could it surface that people never knew they could open?",
       "note": "Spots the oversharing risk behind \"permission-aware\".",
       "outcome": "Your L2 question spotted the oversharing risk and fixed the file in front of you. But one fix isn't access hygiene, so other hidden files surfaced.",
       "branch": [
         {"who": "ben", "say": "Good point. I'll remove the \"everyone\" link on the compensation file."},
         {"who": "grace", "say": "Done, then. We launch next week."},
         {"cap": "One link is fixed. Nobody checks the other 40,000 files.",
          "action": {"aid": "audit", "label": "Show the week-one log", "note": True, "a": "Week 1: AskHR answers drew on 12 files shared with \"Everyone\", including a 2024 restructuring plan and two employee investigation notes."}},
         {"who": "ben", "say": "We fixed the one we found. Not the ones we didn't."},
       ]},
      {"lv": 3, "q": "Before we open it up, can we scan the HR sites for \"everyone\" links and sensitive files, fix them, and limit AskHR to sources that are meant to be shared?",
       "note": "Treats oversharing as a prerequisite, not a one-off fix.",
       "outcome": "Your L3 question made access hygiene the prerequisite. The launch went ahead on clean, owned sources, and the sensitive files were fixed before anyone could ask about them.",
       "branch": [
         {"who": "ben", "say": "I can run a sharing report across the HR sites today.",
          "action": {"aid": "report", "label": "Run the sharing report", "note": True, "a": "Sharing report: 40,112 files scanned. 214 shared with \"Everyone\". 38 flagged as sensitive (compensation, investigations, restructuring)."}},
         {"who": "grace", "say": "214? I had no idea."},
         {"who": "you", "say": "Let's fix those 38 first, launch AskHR on the policy library only, and add more sources as each one is cleaned up and has an owner."},
         {"who": "grace", "say": "So everyone still gets it next week, just with a smaller scope?"},
         {"who": "you", "say": "Exactly. A smaller library people can trust, rather than everything HR ever saved."},
       ]},
    ]},
    {"end": True, "takeaway": "What AI can retrieve defines what it can leak. Permission-aware retrieval is only as safe as your permissions: grounded AI turns old oversharing into a one-question answer. Fix access hygiene and scope the sources before you scale.",
     "terms": ["Permission trimming", "Oversharing", "RAG"], "sec": 1},
  ],
}

primer_add = {
  0: "<p><b>Retrieval and the knowledge cutoff.</b> RAG is also how an assistant gets past a model's knowledge cutoff: it supplies current documents at question time. But answers are only as current as the index. If sources aren't refreshed, or old versions aren't retired, answers go stale while still citing real documents.</p>",
}
terms_add = [
  {"t": "Data readiness", "d": "Clean, current, owned and classified sources. AI quality is capped by data quality."},
]
build("/home/claude/trainer/content/d04-data.js", quiz, keyqs, scene, primer_add, terms_add, note="built 3 Dec 2026, no user review")
