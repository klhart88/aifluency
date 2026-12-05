// Shared constants: phases, roles, levels. Loaded first.
// ---------- Curriculum part 1: Foundations ----------
const PHASES = [
  { id: "A", name: "Foundations", blurb: "The vocabulary and architecture every other conversation rests on." },
  { id: "B", name: "Build & operate", blurb: "How AI gets connected, automated, delivered and tested." },
  { id: "C", name: "Protect", blurb: "Threats and risks specific to AI systems." },
  { id: "D", name: "Govern & assure", blurb: "Frameworks, regulation, vendor risk, audit and the GRC platform." },
  { id: "E", name: "Lead", blurb: "Value, operating model and transformation leadership." }
];

const ROLES = {
  sm: "Scrum Master · AI & Robotics",
  cy: "Cyber AI Leader",
  gr: "Audit/Risk GRC"
};

const LEVELS = [
  { n: 0, name: "Not started", short: "—" },
  { n: 1, name: "Aware", short: "L1", desc: "Recognize the terms and say what they mean." },
  { n: 2, name: "Conversant", short: "L2", desc: "Explain concepts accurately and tell look-alikes apart." },
  { n: 3, name: "Fluent", short: "L3", desc: "Use it in real situations: ask the right question at the right moment and catch a weak claim." }
];
// V1 tops out at L3. L4 Advisory content stays in the data, parked for the V2-Expert release.
const MAXL = 3;

const DOMAINS = [];

// Shown in the sidebar footer so the learner can confirm which version loaded. Bump with the ?v= tags in index.html.
const APP_BUILD = "5 Dec 2026 (b)";
