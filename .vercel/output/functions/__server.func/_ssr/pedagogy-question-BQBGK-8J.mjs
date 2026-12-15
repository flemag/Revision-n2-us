import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Yt as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as cn } from "./router-BSG__QGt.mjs";
import { _ as Tag, m as Result } from "./content-DK_B_7XI.mjs";
import { o as SKILL_BY_ID, p as getMisconception, t as Button, x as taggingOf } from "./learner-store--9e7XnX5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/pedagogy-question-BQBGK-8J.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Carte question partagée (QCM et séances du formateur) : choix, correction
* commentée et erreur pédagogique identifiée quand la réponse est fausse.
* La durée de réponse est mesurée et transmise à onAnswer.
*/
function PedagogyQuestion({ question, index, total, nextLabel, onAnswer, onNext }) {
	const [picked, setPicked] = (0, import_react.useState)(null);
	const startedAt = (0, import_react.useRef)(Date.now());
	const q = question;
	const tagging = taggingOf(q.id);
	const misconception = picked != null && picked !== q.answer ? getMisconception(q.id, picked) : void 0;
	(0, import_react.useEffect)(() => {
		setPicked(null);
		startedAt.current = Date.now();
	}, [q.id]);
	function choose(n) {
		if (picked != null) return;
		setPicked(n);
		onAnswer({
			question: q,
			choice: n,
			correct: n === q.answer,
			durationMs: Date.now() - startedAt.current
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-lg)] bg-paper-card p-5 shadow-[var(--shadow-border)] md:p-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: q.chapter }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
						kind: "ot",
						children: tagging.difficulty === 1 ? "Comprendre" : tagging.difficulty === 2 ? "Appliquer" : "Analyser"
					}),
					tagging.skills.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-[11px] text-ink-muted",
						children: SKILL_BY_ID[id]?.label ?? id
					}, id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto font-mono text-xs text-ink-muted",
						children: [
							index + 1,
							" / ",
							total
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-4 h-1.5 overflow-hidden rounded-full bg-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-ol transition-[width] duration-300",
					style: { width: `${(index + (picked != null ? 1 : 0)) / total * 100}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 mb-5 font-sans text-xl leading-snug",
				children: q.q
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-2",
				children: q.choices.map((c, n) => {
					const show = picked != null;
					const good = n === q.answer;
					const bad = show && n === picked && !good;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => choose(n),
						className: cn("rounded-[var(--radius-md)] border px-4 py-3 text-left font-serif text-[0.95rem]", !show && "border-line-strong hover:border-ol", show && good && "border-good bg-good-soft text-good", bad && "border-crit bg-crit-soft text-crit", show && !good && !bad && "border-line text-ink-muted"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mr-2 font-mono text-xs",
							children: [String.fromCharCode(65 + n), "."]
						}), c]
					}, c);
				})
			}),
			picked != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 space-y-3",
				children: [misconception ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[var(--radius-md)] border-l-[3px] border-crit bg-crit-soft px-4 py-3 text-sm text-ink-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-0 mb-1 font-sans font-semibold text-crit",
							children: ["Erreur identifiée : ", misconception.label]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0 mb-0",
							children: misconception.feedback
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 mb-0 font-mono text-[11px] text-ink-muted",
							children: [
								"À retravailler :",
								" ",
								misconception.reviewSkills.map((id) => SKILL_BY_ID[id]?.label ?? id).join(" · ")
							]
						})
					]
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[var(--radius-md)] border-l-[3px] border-ol bg-ol-soft px-4 py-3 text-sm text-ink-2",
					children: [picked === q.answer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Result, { children: "Correct" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-sans font-semibold text-crit",
						children: "Incorrect. "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 mb-0",
						children: q.why
					})]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onNext,
					disabled: picked == null,
					children: nextLabel
				})
			})
		]
	});
}
//#endregion
export { PedagogyQuestion as t };
