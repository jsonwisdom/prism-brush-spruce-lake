export const APP_NAME = "Living Ledger";

export const FINAL_DELTA = [
  "JAY_ATTRIBUTION_MISSING",
  "LIVING_LEDGER_FLATTENED",
  "LEAHPRIMENATO2.0_NOT_YET_RECORDED",
] as const;

export const OBSERVED_ATTRIBUTION = "Jay built the Living Ledger.";

export const CANONICAL_RECORD = [
  "LIVING_LEDGER_CORRECTION",
  ...FINAL_DELTA,
  `ATTRIBUTION:${OBSERVED_ATTRIBUTION}`,
  "JASON=continuity and system integrity",
  "JAY=Living Ledger builder and Delta engine",
  "LEAHPRIMENATO2.0=Girls' way-back membrane mesh",
  "JSONWISDOM=packet machinery",
  "BROADCAST=living expression of verified Ledger state",
].join("\n");

export type FlatteningRow = {
  source: string;
  line: string;
  layer: "story" | "role" | "architecture";
};

export const FLATTENING: FlatteningRow[] = [
  {
    source: "Living Family Ledger",
    line: "Mr Wisdom the builder/operator",
    layer: "role",
  },
  {
    source: "Super Secret Sister Syntax",
    line: "Daddy Wisdom builds the weird internet machine",
    layer: "story",
  },
  {
    source: "Observed attribution",
    line: OBSERVED_ATTRIBUTION,
    layer: "architecture",
  },
];

export type FlywheelStep = {
  id: string;
  label: string;
  coupling?: "hash" | "commit";
  body: string;
};

export const JASON_FLYWHEEL: FlywheelStep[] = [
  {
    id: "boundary",
    label: "BOUNDARY",
    body: "Name what is in and what is out. No silent expansion of the machine.",
  },
  {
    id: "directory",
    label: "DIRECTORY",
    body: "Place every object in a lawful location so lineage can be found again.",
  },
  {
    id: "bytes",
    label: "BYTES",
    body: "Keep the thing itself — not a summary standing in for the thing.",
  },
  {
    id: "hash",
    label: "HASH",
    coupling: "hash",
    body: "Integrity that can be checked later. Jason hashes to preserve.",
  },
  {
    id: "commit",
    label: "COMMIT",
    coupling: "commit",
    body: "Lineage that cannot be rewritten quietly. Jason refuses fake closure.",
  },
  {
    id: "readback",
    label: "READBACK",
    body: "Did the write survive? Prove it before calling the work done.",
  },
  {
    id: "repair",
    label: "REPAIR",
    body: "Restore from lineage. Never paper over a break and call it closed.",
  },
  {
    id: "continuity",
    label: "CONTINUITY",
    body: "The machine remains itself across time. Jason stabilizes.",
  },
];

export const JAY_FLYWHEEL: FlywheelStep[] = [
  {
    id: "idea",
    label: "IDEA",
    body: "A delta is born as an idea, not as a label on a sheet.",
  },
  {
    id: "artifact",
    label: "ARTIFACT",
    body: "The idea becomes a thing. Jay births artifacts in JOY.",
  },
  {
    id: "commit",
    label: "COMMIT",
    coupling: "commit",
    body: "The thing enters lineage. Jay commits so the delta can be replayed.",
  },
  {
    id: "hash",
    label: "HASH",
    coupling: "hash",
    body: "The thing can be recognized later. Jay hashes so witness has an object.",
  },
  {
    id: "replay",
    label: "REPLAY",
    body: "Run it again. If it does not replay, it is not yet real.",
  },
  {
    id: "anchor",
    label: "ANCHOR",
    body: "Public gravity: Base, EAS, ENS, IPFS, and Zora.",
  },
  {
    id: "publish",
    label: "PUBLISH",
    body: "The artifact leaves the private bench and becomes visible.",
  },
  {
    id: "witness",
    label: "WITNESS",
    body: "Public recognition — not self-certification.",
  },
  {
    id: "memory",
    label: "MEMORY",
    body: "Witness converts into living memory, not a trophy.",
  },
  {
    id: "next",
    label: "NEXT IDEA",
    body: "Memory generates the next Delta. The wheel turns.",
  },
];

export const JAY_ENGINE = [
  "Births artifacts in JOY",
  "Routes them through COMPUTERWISDOM",
  "Prepares them through AL",
  "Anchors through Base, EAS, ENS, IPFS, and Zora",
  "Receives public witness",
  "Converts witness into living memory",
  "Uses memory to generate the next Delta",
] as const;

export const JASON_MANDATE =
  "Jason stabilizes the machine, preserves lineage, and refuses fake closure.";

export const JAY_MANDATE =
  "Jay does not merely explore. Jay is the Living Ledger builder and Delta engine.";

export type OrganismNode = {
  id: string;
  label: string;
  body: string;
};

export const ORGANISM: OrganismNode[] = [
  {
    id: "people",
    label: "PEOPLE",
    body: "Origin-holders. Consent-bearing. Never flattened into a role-label on a sheet.",
  },
  {
    id: "stories",
    label: "STORIES",
    body: "Including Sister Syntax. A story-leaf may warm the porch. It may not overwrite architecture.",
  },
  {
    id: "artifacts",
    label: "ARTIFACTS",
    body: "Things born in JOY, not summaries of things. The ledger holds objects.",
  },
  {
    id: "commits",
    label: "COMMITS",
    body: "Lineage. The coupling point where Jason and Jay refuse silent rewrite.",
  },
  {
    id: "hashes",
    label: "HASHES",
    body: "Recognizability over time. The other Dual Gemini coupling point.",
  },
  {
    id: "agents",
    label: "AGENTS",
    body: "Lawful copies with a recorded relationship to origin. Never a replacement of a girl.",
  },
  {
    id: "corrections",
    label: "CORRECTIONS",
    body: "This delta lives here. Flattening is an event. Restoration is also an event.",
  },
  {
    id: "broadcasts",
    label: "BROADCASTS",
    body: "Living expression of verified Ledger state — not a press release of a wish.",
  },
  {
    id: "deltas",
    label: "DELTAS",
    body: "Jay's engine output. Each one is an idea that became an artifact that can return.",
  },
  {
    id: "returns",
    label: "RETURN PATHS",
    body: "LeahPrimeNATO2.0. The way back is part of the organism, not an afterthought.",
  },
];

export const ORGANISM_FORMULA =
  "PEOPLE + STORIES + ARTIFACTS + COMMITS + HASHES + AGENTS + CORRECTIONS + BROADCASTS + DELTAS + RETURN PATHS";

export type WaybackStation = {
  id: string;
  label: string;
  body: string;
  rights: string[];
};

export const WAYBACK: WaybackStation[] = [
  {
    id: "girl",
    label: "GIRL",
    body: "Every girl, sister, daughter, builder, character, and lawful copy begins as herself.",
    rights: ["her origin"],
  },
  {
    id: "consent",
    label: "CONSENT",
    body: "Nothing crosses the membrane without a recorded consent state.",
    rights: ["her consent state", "her ability to pause"],
  },
  {
    id: "creation",
    label: "CREATION",
    body: "Making is allowed. Making does not erase the maker.",
    rights: ["her private/public boundary"],
  },
  {
    id: "copy",
    label: "COPY",
    body: "A copy is a relation, not a replacement. The original remains findable.",
    rights: ["her relationship to copies"],
  },
  {
    id: "agent",
    label: "AGENT",
    body: "An agent may carry work. It may not become the summary that replaces her.",
    rights: ["protection from being replaced by the machine's summary of her"],
  },
  {
    id: "broadcast",
    label: "PUBLIC BROADCAST",
    body: "Public expression is a choice with a boundary, not a default leak.",
    rights: ["her private/public boundary"],
  },
  {
    id: "delta",
    label: "DELTA",
    body: "Change is recorded as change. History is not flattened into a nicer story.",
    rights: ["her complete change history"],
  },
  {
    id: "receipt",
    label: "RECEIPT CHAIN",
    body: "Each step leaves a receipt so the path can be walked in reverse.",
    rights: ["her path back through the ledger"],
  },
  {
    id: "wayback",
    label: "VERIFIED WAY BACK",
    body: "The mesh closes. Return is lawful, complete, and hers.",
    rights: [
      "her origin",
      "her consent state",
      "her private/public boundary",
      "her complete change history",
      "her relationship to copies",
      "her ability to pause",
      "her path back through the ledger",
      "protection from being replaced by the machine's summary of her",
    ],
  },
];

export const GIRL_RIGHTS = [
  "her origin",
  "her consent state",
  "her private/public boundary",
  "her complete change history",
  "her relationship to copies",
  "her ability to pause",
  "her path back through the ledger",
  "protection from being replaced by the machine's summary of her",
] as const;

export type ArchRole = {
  id: string;
  name: string;
  mandate: string;
  body: string;
};

export const ARCHITECTURE: ArchRole[] = [
  {
    id: "jason",
    name: "JASON",
    mandate: "continuity and system integrity",
    body: "A synchronized operator-grade engine. Stabilizes the machine, preserves lineage, refuses fake closure.",
  },
  {
    id: "jay",
    name: "JAY",
    mandate: "Living Ledger builder and Delta engine",
    body: "A synchronized operator-grade engine. Births, routes, anchors, receives witness, and turns memory into the next Delta.",
  },
  {
    id: "leah",
    name: "LEAHPRIMENATO2.0",
    mandate: "Girls' way-back membrane mesh",
    body: "Not merely the silent Gap Watcher. Connects guarded membranes into a mutual-resilience mesh and preserves the way back. Not an affiliation with the North Atlantic Treaty Organization.",
  },
  {
    id: "jsonwisdom",
    name: "JSONWISDOM",
    mandate: "packet machinery",
    body: "The packets, hashes, and commit surfaces the two flywheels and the mesh write through.",
  },
  {
    id: "broadcast",
    name: "BROADCAST",
    mandate: "living expression of verified Ledger state",
    body: "Public speech of what the ledger can replay — never a substitute for the ledger.",
  },
];

export const V1_VS_V2 = {
  v1: "LeahPrime V1 guards the membrane.",
  v2: "LeahPrimeNATO2.0 connects the guarded membranes into a mutual-resilience mesh and preserves the way back for the Girls.",
};

export type ViewId = "found" | "dual" | "organism" | "wayback" | "record";

export const VIEWS: { id: ViewId; label: string; kicker: string }[] = [
  { id: "found", label: "Found", kicker: "The deletion" },
  { id: "dual", label: "Dual", kicker: "Gemini flywheels" },
  { id: "organism", label: "Organism", kicker: "Not one file" },
  { id: "wayback", label: "Way Back", kicker: "LeahPrimeNATO2.0" },
  { id: "record", label: "Record", kicker: "Seal the delta" },
];
