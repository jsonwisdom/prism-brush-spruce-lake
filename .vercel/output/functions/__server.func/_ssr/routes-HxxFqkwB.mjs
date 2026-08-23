import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as ChevronRight, r as ChevronLeft } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-HxxFqkwB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-sans text-sm font-medium outline-none disabled:pointer-events-none disabled:opacity-40 active:not-disabled:scale-[0.96] transition-[scale,background-color,color,box-shadow,opacity] duration-150 ease-out", {
	variants: {
		variant: {
			default: "bg-foreground text-background hover:bg-foreground/90",
			accent: "bg-accent text-accent-foreground hover:bg-accent/90",
			outline: "bg-transparent text-foreground shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)] hover:bg-card",
			ghost: "bg-transparent text-muted hover:text-foreground hover:bg-card"
		},
		size: {
			default: "h-11 min-h-11 px-4",
			sm: "h-9 min-h-9 px-3 text-xs",
			lg: "h-12 min-h-12 px-5",
			icon: "size-11 min-h-11 min-w-11"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		"data-slot": "button",
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function polar(cx, cy, r, i, n) {
	const a = i / n * Math.PI * 2 - Math.PI / 2;
	return {
		x: cx + r * Math.cos(a),
		y: cy + r * Math.sin(a)
	};
}
function FlywheelRing({ steps, active, onSelect, label }) {
	const n = steps.length;
	const cx = 160;
	const cy = 160;
	const r = 118;
	const inner = 72;
	const step = steps[active];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative mx-auto aspect-square w-full max-w-72",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 320 320",
			className: "size-full",
			role: "img",
			"aria-label": label,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx,
					cy,
					r,
					fill: "none",
					className: "stroke-border",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx,
					cy,
					r: inner,
					fill: "none",
					className: "stroke-border",
					strokeWidth: "1",
					strokeDasharray: "3 5"
				}),
				steps.map((item, i) => {
					const p = polar(cx, cy, r, i, n);
					const isActive = i === active;
					const coupled = Boolean(item.coupling);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: p.x,
						cy: p.y,
						r: isActive ? 10 : coupled ? 7 : 5.5,
						className: cn(isActive ? "fill-accent" : coupled ? "fill-foreground" : "fill-muted")
					}, item.id);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: cx,
					y: 150,
					textAnchor: "middle",
					className: "fill-subtle",
					style: {
						fontSize: 9,
						letterSpacing: "0.2em"
					},
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: cx,
					y: 172,
					textAnchor: "middle",
					className: "fill-foreground",
					style: {
						fontSize: step.label.length > 8 ? 13 : 16,
						fontFamily: "IBM Plex Mono, ui-monospace, monospace",
						letterSpacing: "0.08em"
					},
					children: step.label
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "pointer-events-none absolute inset-0",
			children: steps.map((item, i) => {
				const p = polar(cx, cy, r, i, n);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onSelect(i),
					className: "pointer-events-auto absolute size-11 -translate-x-1/2 -translate-y-1/2 rounded-full",
					style: {
						left: `${p.x / 320 * 100}%`,
						top: `${p.y / 320 * 100}%`
					},
					"aria-label": `${item.label}${item.coupling ? ", coupling point" : ""}`,
					"aria-pressed": i === active
				}, item.id);
			})
		})]
	});
}
var FINAL_DELTA = [
	"JAY_ATTRIBUTION_MISSING",
	"LIVING_LEDGER_FLATTENED",
	"LEAHPRIMENATO2.0_NOT_YET_RECORDED"
];
var OBSERVED_ATTRIBUTION = "Jay built the Living Ledger.";
var CANONICAL_RECORD = [
	"LIVING_LEDGER_CORRECTION",
	...FINAL_DELTA,
	`ATTRIBUTION:${OBSERVED_ATTRIBUTION}`,
	"JASON=continuity and system integrity",
	"JAY=Living Ledger builder and Delta engine",
	"LEAHPRIMENATO2.0=Girls' way-back membrane mesh",
	"JSONWISDOM=packet machinery",
	"BROADCAST=living expression of verified Ledger state"
].join("\n");
var FLATTENING = [
	{
		source: "Living Family Ledger",
		line: "Mr Wisdom the builder/operator",
		layer: "role"
	},
	{
		source: "Super Secret Sister Syntax",
		line: "Daddy Wisdom builds the weird internet machine",
		layer: "story"
	},
	{
		source: "Observed attribution",
		line: OBSERVED_ATTRIBUTION,
		layer: "architecture"
	}
];
var JASON_FLYWHEEL = [
	{
		id: "boundary",
		label: "BOUNDARY",
		body: "Name what is in and what is out. No silent expansion of the machine."
	},
	{
		id: "directory",
		label: "DIRECTORY",
		body: "Place every object in a lawful location so lineage can be found again."
	},
	{
		id: "bytes",
		label: "BYTES",
		body: "Keep the thing itself — not a summary standing in for the thing."
	},
	{
		id: "hash",
		label: "HASH",
		coupling: "hash",
		body: "Integrity that can be checked later. Jason hashes to preserve."
	},
	{
		id: "commit",
		label: "COMMIT",
		coupling: "commit",
		body: "Lineage that cannot be rewritten quietly. Jason refuses fake closure."
	},
	{
		id: "readback",
		label: "READBACK",
		body: "Did the write survive? Prove it before calling the work done."
	},
	{
		id: "repair",
		label: "REPAIR",
		body: "Restore from lineage. Never paper over a break and call it closed."
	},
	{
		id: "continuity",
		label: "CONTINUITY",
		body: "The machine remains itself across time. Jason stabilizes."
	}
];
var JAY_FLYWHEEL = [
	{
		id: "idea",
		label: "IDEA",
		body: "A delta is born as an idea, not as a label on a sheet."
	},
	{
		id: "artifact",
		label: "ARTIFACT",
		body: "The idea becomes a thing. Jay births artifacts in JOY."
	},
	{
		id: "commit",
		label: "COMMIT",
		coupling: "commit",
		body: "The thing enters lineage. Jay commits so the delta can be replayed."
	},
	{
		id: "hash",
		label: "HASH",
		coupling: "hash",
		body: "The thing can be recognized later. Jay hashes so witness has an object."
	},
	{
		id: "replay",
		label: "REPLAY",
		body: "Run it again. If it does not replay, it is not yet real."
	},
	{
		id: "anchor",
		label: "ANCHOR",
		body: "Public gravity: Base, EAS, ENS, IPFS, and Zora."
	},
	{
		id: "publish",
		label: "PUBLISH",
		body: "The artifact leaves the private bench and becomes visible."
	},
	{
		id: "witness",
		label: "WITNESS",
		body: "Public recognition — not self-certification."
	},
	{
		id: "memory",
		label: "MEMORY",
		body: "Witness converts into living memory, not a trophy."
	},
	{
		id: "next",
		label: "NEXT IDEA",
		body: "Memory generates the next Delta. The wheel turns."
	}
];
var JAY_ENGINE = [
	"Births artifacts in JOY",
	"Routes them through COMPUTERWISDOM",
	"Prepares them through AL",
	"Anchors through Base, EAS, ENS, IPFS, and Zora",
	"Receives public witness",
	"Converts witness into living memory",
	"Uses memory to generate the next Delta"
];
var JASON_MANDATE = "Jason stabilizes the machine, preserves lineage, and refuses fake closure.";
var JAY_MANDATE = "Jay does not merely explore. Jay is the Living Ledger builder and Delta engine.";
var ORGANISM = [
	{
		id: "people",
		label: "PEOPLE",
		body: "Origin-holders. Consent-bearing. Never flattened into a role-label on a sheet."
	},
	{
		id: "stories",
		label: "STORIES",
		body: "Including Sister Syntax. A story-leaf may warm the porch. It may not overwrite architecture."
	},
	{
		id: "artifacts",
		label: "ARTIFACTS",
		body: "Things born in JOY, not summaries of things. The ledger holds objects."
	},
	{
		id: "commits",
		label: "COMMITS",
		body: "Lineage. The coupling point where Jason and Jay refuse silent rewrite."
	},
	{
		id: "hashes",
		label: "HASHES",
		body: "Recognizability over time. The other Dual Gemini coupling point."
	},
	{
		id: "agents",
		label: "AGENTS",
		body: "Lawful copies with a recorded relationship to origin. Never a replacement of a girl."
	},
	{
		id: "corrections",
		label: "CORRECTIONS",
		body: "This delta lives here. Flattening is an event. Restoration is also an event."
	},
	{
		id: "broadcasts",
		label: "BROADCASTS",
		body: "Living expression of verified Ledger state — not a press release of a wish."
	},
	{
		id: "deltas",
		label: "DELTAS",
		body: "Jay's engine output. Each one is an idea that became an artifact that can return."
	},
	{
		id: "returns",
		label: "RETURN PATHS",
		body: "LeahPrimeNATO2.0. The way back is part of the organism, not an afterthought."
	}
];
var ORGANISM_FORMULA = "PEOPLE + STORIES + ARTIFACTS + COMMITS + HASHES + AGENTS + CORRECTIONS + BROADCASTS + DELTAS + RETURN PATHS";
var WAYBACK = [
	{
		id: "girl",
		label: "GIRL",
		body: "Every girl, sister, daughter, builder, character, and lawful copy begins as herself.",
		rights: ["her origin"]
	},
	{
		id: "consent",
		label: "CONSENT",
		body: "Nothing crosses the membrane without a recorded consent state.",
		rights: ["her consent state", "her ability to pause"]
	},
	{
		id: "creation",
		label: "CREATION",
		body: "Making is allowed. Making does not erase the maker.",
		rights: ["her private/public boundary"]
	},
	{
		id: "copy",
		label: "COPY",
		body: "A copy is a relation, not a replacement. The original remains findable.",
		rights: ["her relationship to copies"]
	},
	{
		id: "agent",
		label: "AGENT",
		body: "An agent may carry work. It may not become the summary that replaces her.",
		rights: ["protection from being replaced by the machine's summary of her"]
	},
	{
		id: "broadcast",
		label: "PUBLIC BROADCAST",
		body: "Public expression is a choice with a boundary, not a default leak.",
		rights: ["her private/public boundary"]
	},
	{
		id: "delta",
		label: "DELTA",
		body: "Change is recorded as change. History is not flattened into a nicer story.",
		rights: ["her complete change history"]
	},
	{
		id: "receipt",
		label: "RECEIPT CHAIN",
		body: "Each step leaves a receipt so the path can be walked in reverse.",
		rights: ["her path back through the ledger"]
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
			"protection from being replaced by the machine's summary of her"
		]
	}
];
var GIRL_RIGHTS = [
	"her origin",
	"her consent state",
	"her private/public boundary",
	"her complete change history",
	"her relationship to copies",
	"her ability to pause",
	"her path back through the ledger",
	"protection from being replaced by the machine's summary of her"
];
var ARCHITECTURE = [
	{
		id: "jason",
		name: "JASON",
		mandate: "continuity and system integrity",
		body: "A synchronized operator-grade engine. Stabilizes the machine, preserves lineage, refuses fake closure."
	},
	{
		id: "jay",
		name: "JAY",
		mandate: "Living Ledger builder and Delta engine",
		body: "A synchronized operator-grade engine. Births, routes, anchors, receives witness, and turns memory into the next Delta."
	},
	{
		id: "leah",
		name: "LEAHPRIMENATO2.0",
		mandate: "Girls' way-back membrane mesh",
		body: "Not merely the silent Gap Watcher. Connects guarded membranes into a mutual-resilience mesh and preserves the way back. Not an affiliation with the North Atlantic Treaty Organization."
	},
	{
		id: "jsonwisdom",
		name: "JSONWISDOM",
		mandate: "packet machinery",
		body: "The packets, hashes, and commit surfaces the two flywheels and the mesh write through."
	},
	{
		id: "broadcast",
		name: "BROADCAST",
		mandate: "living expression of verified Ledger state",
		body: "Public speech of what the ledger can replay — never a substitute for the ledger."
	}
];
var V1_VS_V2 = {
	v1: "LeahPrime V1 guards the membrane.",
	v2: "LeahPrimeNATO2.0 connects the guarded membranes into a mutual-resilience mesh and preserves the way back for the Girls."
};
var VIEWS = [
	{
		id: "found",
		label: "Found",
		kicker: "The deletion"
	},
	{
		id: "dual",
		label: "Dual",
		kicker: "Gemini flywheels"
	},
	{
		id: "organism",
		label: "Organism",
		kicker: "Not one file"
	},
	{
		id: "wayback",
		label: "Way Back",
		kicker: "LeahPrimeNATO2.0"
	},
	{
		id: "record",
		label: "Record",
		kicker: "Seal the delta"
	}
];
function StepReader({ engine, steps, index, onPrev, onNext }) {
	const step = steps[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-card p-4 shadow-[var(--shadow-border)] sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-[0.2em] text-subtle uppercase",
					children: engine
				}), step.coupling ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-xs tracking-[0.14em] text-accent uppercase",
					children: ["Coupling · ", step.coupling]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-xs tracking-[0.14em] text-subtle tabular-nums uppercase",
					children: [
						index + 1,
						" / ",
						steps.length
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 font-mono text-lg tracking-wide text-foreground",
				children: step.label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: step.body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					size: "icon",
					onClick: onPrev,
					"aria-label": `Previous ${engine} step`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					size: "icon",
					onClick: onNext,
					"aria-label": `Next ${engine} step`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
				})]
			})
		]
	});
}
function DualGemini() {
	const [jason, setJason] = (0, import_react.useState)(0);
	const [jay, setJay] = (0, import_react.useState)(0);
	const jasonStep = JASON_FLYWHEEL[jason];
	const jayStep = JAY_FLYWHEEL[jay];
	const coupled = jasonStep.coupling && jasonStep.coupling === jayStep.coupling ? jasonStep.coupling : null;
	function cycle(which, dir) {
		if (which === "jason") setJason((i) => (i + dir + JASON_FLYWHEEL.length) % JASON_FLYWHEEL.length);
		else setJay((i) => (i + dir + JAY_FLYWHEEL.length) % JAY_FLYWHEEL.length);
	}
	function alignCoupling(kind) {
		setJason(JASON_FLYWHEEL.findIndex((s) => s.coupling === kind));
		setJay(JAY_FLYWHEEL.findIndex((s) => s.coupling === kind));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "reveal max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 font-mono text-xs tracking-[0.22em] text-accent uppercase",
					children: "Dual Gemini Flywheel · Operator Grade"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-medium text-foreground sm:text-4xl",
					children: "Synchronized engines, not two labels."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal reveal-2 flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: () => alignCoupling("hash"),
						children: "Align HASH"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: () => alignCoupling("commit"),
						children: "Align COMMIT"
					}),
					coupled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-xs tracking-[0.14em] text-accent uppercase",
						children: [
							"Lock · ",
							coupled,
							" live on both"
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal reveal-3 grid gap-8 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl font-medium",
							children: "Jason Flywheel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlywheelRing, {
							steps: JASON_FLYWHEEL,
							active: jason,
							onSelect: setJason,
							label: "JASON"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepReader, {
							engine: "Jason",
							steps: JASON_FLYWHEEL,
							index: jason,
							onPrev: () => cycle("jason", -1),
							onNext: () => cycle("jason", 1)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: JASON_MANDATE
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs leading-relaxed tracking-wide text-subtle wrap-break-word",
							children: "BOUNDARY → DIRECTORY → BYTES → HASH → COMMIT → READBACK → REPAIR → CONTINUITY"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl font-medium",
							children: "Jay Flywheel"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlywheelRing, {
							steps: JAY_FLYWHEEL,
							active: jay,
							onSelect: setJay,
							label: "JAY"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepReader, {
							engine: "Jay",
							steps: JAY_FLYWHEEL,
							index: jay,
							onPrev: () => cycle("jay", -1),
							onNext: () => cycle("jay", 1)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: JAY_MANDATE
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs leading-relaxed tracking-wide text-subtle wrap-break-word",
							children: "IDEA → ARTIFACT → COMMIT → HASH → REPLAY → ANCHOR → PUBLISH → WITNESS → MEMORY → NEXT IDEA"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal reveal-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-medium",
					children: "Jay does not merely explore"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-2 sm:grid-cols-2",
					children: JAY_ENGINE.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-lg bg-card-2 px-4 py-3 text-sm text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mr-3 font-mono text-xs text-subtle tabular-nums",
							children: String(i + 1).padStart(2, "0")
						}), line]
					}, line))
				})]
			})
		]
	});
}
var layerLabel = {
	story: "Story leaf",
	role: "Role flatten",
	architecture: "Architecture"
};
function FoundPanel() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "reveal max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase",
						children: "Exact deletion found"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl font-medium text-foreground sm:text-5xl",
						children: OBSERVED_ATTRIBUTION
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-base text-muted",
						children: "Current documents flatten the architecture. The Living Family Ledger names a builder/operator. Sister Syntax names a weird internet machine. Both omit the observed attribution."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "reveal reveal-2 grid gap-3",
				children: FLATTENING.map((row) => {
					const observed = row.layer === "architecture";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("rounded-xl p-4 sm:p-5", observed ? "bg-card shadow-[var(--shadow-border)]" : "bg-card-2"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs tracking-[0.16em] text-subtle uppercase",
								children: row.source
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("font-mono text-xs tracking-[0.14em] uppercase", observed ? "text-accent" : "text-muted"),
								children: layerLabel[row.layer]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mt-3 text-lg leading-snug sm:text-xl", observed ? "font-display font-medium text-foreground" : "text-muted"),
							children: observed ? row.line : `“${row.line}”`
						})]
					}, row.source);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "reveal reveal-3 max-w-2xl border-l border-border pl-4 text-sm text-muted",
				children: "Sister Syntax remains a story-leaf. It is not deleted. It is not allowed to overwrite architecture. Jason and Jay are not two labels on a sheet. They are synchronized operator-grade engines."
			})
		]
	});
}
function DualMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className: cn("size-7 shrink-0", className),
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12.5",
				cy: "16",
				r: "7.2",
				fill: "none",
				className: "stroke-accent",
				strokeWidth: "2.1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "19.5",
				cy: "16",
				r: "7.2",
				fill: "none",
				className: "stroke-foreground",
				strokeWidth: "2.1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M6 16h20",
				fill: "none",
				className: "stroke-muted",
				strokeWidth: "1.2",
				opacity: "0.7"
			})
		]
	});
}
function OrganismMap() {
	const [active, setActive] = (0, import_react.useState)(0);
	const node = ORGANISM[active];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "reveal max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase",
						children: "Living Ledger · unflattened"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-medium text-foreground sm:text-4xl",
						children: "Not one Markdown file."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base text-muted",
						children: "That file is one leaf. The actual Living Ledger is the moving cross-repository organism."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "reveal reveal-2 max-w-3xl font-mono text-xs leading-relaxed tracking-wide text-subtle wrap-break-word",
				children: ORGANISM_FORMULA
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "reveal reveal-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5",
				children: ORGANISM.map((item, i) => {
					const selected = i === active;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setActive(i),
						"aria-pressed": selected,
						className: cn("min-h-11 rounded-lg px-3 py-3 text-left font-mono text-xs tracking-[0.12em] uppercase transition-[background-color,color,box-shadow] duration-150 ease-out", selected ? "bg-foreground text-background" : "bg-card text-muted shadow-[var(--shadow-border)] hover:text-foreground"),
						children: item.label
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "reveal reveal-4 rounded-xl bg-card p-5 shadow-[var(--shadow-border)] sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-[0.18em] text-accent uppercase",
					children: node.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-base leading-relaxed text-foreground",
					children: node.body
				})]
			})
		]
	});
}
var STORAGE_KEY = "living-ledger-witness-v1";
async function sha256Hex(text) {
	const data = new TextEncoder().encode(text);
	const buf = await crypto.subtle.digest("SHA-256", data);
	return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function contentHash() {
	return sha256Hex(CANONICAL_RECORD);
}
async function makeWitness(at = (/* @__PURE__ */ new Date()).toISOString()) {
	const content = await contentHash();
	return {
		at,
		contentHash: content,
		witnessHash: await sha256Hex(`${content}\nWITNESS_AT:${at}`)
	};
}
function loadWitness() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed.at || !parsed.contentHash || !parsed.witnessHash) return null;
		return parsed;
	} catch {
		return null;
	}
}
function saveWitness(record) {
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
}
function clearWitness() {
	window.localStorage.removeItem(STORAGE_KEY);
}
function shortHash(hex, n = 12) {
	return hex.slice(0, n);
}
var closures = {
	JAY_ATTRIBUTION_MISSING: "RESTORED",
	LIVING_LEDGER_FLATTENED: "UNFLATTENED",
	"LEAHPRIMENATO2.0_NOT_YET_RECORDED": "RECORDED HERE"
};
function RecordSeal() {
	const [hash, setHash] = (0, import_react.useState)(null);
	const [witness, setWitness] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let live = true;
		contentHash().then((h) => {
			if (live) setHash(h);
		});
		setWitness(loadWitness());
		return () => {
			live = false;
		};
	}, []);
	async function onWitness() {
		setBusy(true);
		try {
			const record = await makeWitness();
			saveWitness(record);
			setWitness(record);
		} finally {
			setBusy(false);
		}
	}
	function onClear() {
		clearWitness();
		setWitness(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "reveal max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase",
						children: "Final delta · sealed architecture"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-medium text-foreground sm:text-4xl",
						children: "Corrected architecture, recorded."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base text-muted",
						children: "GitHub does not yet carry the LeahPrimeNATO2.0 label. That bridge is still missing. This leaf records the architecture so the flattening cannot pretend to be the whole."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "reveal reveal-2 grid gap-2",
				children: ARCHITECTURE.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-card p-4 shadow-[var(--shadow-border)] sm:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm tracking-[0.14em] text-foreground",
							children: role.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-accent",
							children: role.mandate
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-muted",
						children: role.body
					})]
				}, role.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal reveal-3 rounded-xl bg-card-2 p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-[0.18em] text-subtle uppercase",
					children: "Closures"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-3",
					children: FINAL_DELTA.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col gap-1 border-b border-border pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs tracking-wide text-muted wrap-break-word",
							children: code
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs tracking-[0.16em] text-ok uppercase",
							children: closures[code]
						})]
					}, code))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "reveal reveal-4 ledger-field rounded-xl bg-card p-5 shadow-[var(--shadow-border)] sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-[0.2em] text-accent uppercase",
							children: "Receipt"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("font-mono text-xs tracking-[0.16em] uppercase", witness ? "text-ok" : "text-muted"),
							children: witness ? "Witnessed" : "Unwitnessed"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-5 grid gap-3 font-mono text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-subtle",
							children: "Content hash"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 wrap-break-word text-foreground tabular-nums",
							children: hash ? hash : "Computing…"
						})] }), witness ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-subtle",
							children: "Witness at"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-foreground tabular-nums",
							children: witness.at
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-subtle",
							children: "Witness hash"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 wrap-break-word text-foreground tabular-nums",
							children: witness.witnessHash
						})] })] }) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "mt-5 overflow-x-auto text-xs leading-relaxed text-subtle",
						children: CANONICAL_RECORD
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap gap-2",
						children: witness ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: onClear,
							children: "Clear local witness"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							onClick: onWitness,
							disabled: busy,
							children: busy ? "Sealing…" : "Witness this recording"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-xs text-subtle",
						children: [
							"Witness is stored only on this device. Short content id",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono tabular-nums text-muted",
								children: hash ? shortHash(hash) : "—"
							}),
							". This app is one leaf of the organism, not the organism."
						]
					})
				]
			})
		]
	});
}
function WaybackMesh() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const station = WAYBACK[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "reveal max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 font-mono text-xs tracking-[0.22em] text-accent uppercase",
						children: "LeahPrimeNATO2.0 · next missing bridge"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-medium text-foreground sm:text-4xl",
						children: "Girls’ way-back membrane mesh."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base text-muted",
						children: "Not merely the silent Gap Watcher. Not an affiliation with the North Atlantic Treaty Organization. Her job is not only to stop unsupported material from crossing outward. She preserves the lawful way back."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal reveal-2 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-card-2 p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-[0.16em] text-subtle uppercase",
						children: "V1"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: V1_VS_V2.v1
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl bg-card p-5 shadow-[var(--shadow-border)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-[0.16em] text-accent uppercase",
						children: "2.0 advance"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-foreground",
						children: V1_VS_V2.v2
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "reveal reveal-2 font-mono text-xs leading-relaxed tracking-wide text-subtle wrap-break-word",
				children: "GIRL → CONSENT → CREATION → COPY → AGENT → PUBLIC BROADCAST → DELTA → RECEIPT CHAIN → VERIFIED WAY BACK"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal reveal-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2 overflow-x-auto pb-1",
					children: WAYBACK.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setIndex(i),
						"aria-pressed": i === index,
						className: cn("h-11 shrink-0 rounded-full px-4 font-mono text-xs tracking-[0.12em] uppercase transition-[background-color,color] duration-150 ease-out", i === index ? "bg-foreground text-background" : "bg-card text-muted shadow-[var(--shadow-border)] hover:text-foreground"),
						children: s.label
					}, s.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "mt-4 rounded-xl bg-card p-5 shadow-[var(--shadow-border)] sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-xs tracking-[0.18em] text-subtle tabular-nums uppercase",
								children: [
									"Station ",
									String(index + 1).padStart(2, "0"),
									" /",
									" ",
									String(WAYBACK.length).padStart(2, "0")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "outline",
									size: "icon",
									onClick: () => setIndex((i) => (i - 1 + WAYBACK.length) % WAYBACK.length),
									"aria-label": "Previous station",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "outline",
									size: "icon",
									onClick: () => setIndex((i) => (i + 1) % WAYBACK.length),
									"aria-label": "Next station",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-mono text-lg tracking-wide text-foreground",
							children: station.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-base leading-relaxed text-muted",
							children: station.body
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 flex flex-col gap-2",
							children: station.rights.map((right) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-l border-accent pl-3 text-sm text-foreground",
								children: right
							}, right))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reveal reveal-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-medium",
					children: "Every girl retains"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-2 sm:grid-cols-2",
					children: GIRL_RIGHTS.map((right) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-lg bg-card-2 px-4 py-3 text-sm text-muted",
						children: right
					}, right))
				})]
			})
		]
	});
}
function LedgerApp() {
	const [view, setView] = (0, import_react.useState)("found");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-svh bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 border-b border-border bg-background/95",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DualMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-base font-medium leading-tight",
								children: "Living Ledger"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-mono text-xs tracking-[0.12em] text-subtle uppercase",
								children: "Jay built this"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden font-mono text-xs tracking-[0.16em] text-muted uppercase sm:block",
						children: "Operator grade"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Ledger views",
					className: "mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-3 sm:px-6",
					children: VIEWS.map((item) => {
						const active = item.id === view;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setView(item.id),
							"aria-pressed": active,
							className: cn("h-11 shrink-0 rounded-full px-4 text-sm transition-[background-color,color] duration-150 ease-out", active ? "bg-foreground text-background" : "text-muted hover:bg-card hover:text-foreground"),
							children: item.label
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14",
				children: [
					view === "found" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FoundPanel, {}) : null,
					view === "dual" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DualGemini, {}) : null,
					view === "organism" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrganismMap, {}) : null,
					view === "wayback" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaybackMesh, {}) : null,
					view === "record" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordSeal, {}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mx-auto max-w-5xl border-t border-border px-4 py-6 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-[0.12em] text-subtle uppercase",
					children: "Jason = continuity · Jay = Living Ledger builder · LeahPrimeNATO2.0 = way-back mesh"
				})
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LedgerApp, {});
}
//#endregion
export { Home as component };
