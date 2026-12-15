import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Yt as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as useAppStore, d as findNav, i as cn } from "./router-BSG__QGt.mjs";
import { r as ChapterHead } from "./content-DK_B_7XI.mjs";
import { C as useLearnerStore, i as QUESTIONS, o as SKILL_BY_ID, s as buttonVariants, t as Button, x as taggingOf } from "./learner-store--9e7XnX5.mjs";
import { t as PedagogyQuestion } from "./pedagogy-question-BQBGK-8J.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quiz-BlDmaB_y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function QuizPage() {
	const item = findNav("quiz");
	const setScore = useAppStore((s) => s.setQuizScore);
	const best = useAppStore((s) => s.quizBest);
	const recordLearnerAnswer = useLearnerStore((s) => s.recordAnswer);
	const [i, setI] = (0, import_react.useState)(0);
	const [answers, setAnswers] = (0, import_react.useState)([]);
	const [done, setDone] = (0, import_react.useState)(false);
	const order = (0, import_react.useMemo)(() => QUESTIONS.map((_, idx) => idx), []);
	const q = QUESTIONS[order[i]];
	const total = QUESTIONS.length;
	const score = answers.filter((a) => a.correct).length;
	function handleAnswer(info) {
		recordLearnerAnswer(info.question, info.choice, info.durationMs);
		setAnswers((prev) => [...prev, info]);
	}
	function finish(finalAnswers) {
		const finalScore = finalAnswers.filter((a) => a.correct).length;
		setScore(finalScore, total);
		setDone(true);
	}
	function next() {
		if (i + 1 >= total) {
			finish(answers);
			return;
		}
		setI(i + 1);
	}
	function reset() {
		setI(0);
		setAnswers([]);
		setDone(false);
	}
	if (done) {
		const pct = Math.round(score / total * 100);
		const bySkill = /* @__PURE__ */ new Map();
		for (const a of answers) for (const skillId of taggingOf(a.question.id).skills) {
			const cur = bySkill.get(skillId) ?? {
				ok: 0,
				total: 0
			};
			cur.total += 1;
			if (a.correct) cur.ok += 1;
			bySkill.set(skillId, cur);
		}
		const skillRows = [...bySkill.entries()].sort((a, b) => a[1].ok / a[1].total - b[1].ok / b[1].total);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterHead, { item }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-[var(--radius-lg)] bg-paper-card p-8 shadow-[var(--shadow-border)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-ink-muted uppercase",
							children: "Score"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "my-2 font-sans text-5xl font-semibold tabular-nums text-ol",
							children: [pct, " %"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-ink-2",
							children: [
								score,
								" / ",
								total,
								" · meilleur sur cet appareil : ",
								Math.max(best, pct),
								" %"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-ink-muted",
							children: pct >= 80 ? "Solide. Relis les chapitres encore rouges, puis refais le QCM à froid." : pct >= 50 ? "Les bases y sont. Concentre-toi sur les fiches « piège » (champ proche, dB, normes)." : "Reprends les chapitres 01 à 04 avant de recoller les procédures."
						})
					]
				}),
				skillRows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-7 max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-0 mb-3 text-center font-sans text-base",
							children: "Bilan par compétence"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: skillRows.map(([skillId, r]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-ink-2",
									children: SKILL_BY_ID[skillId]?.label ?? skillId
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: cn("font-mono tabular-nums", r.ok === r.total ? "text-good" : "text-crit"),
									children: [
										r.ok,
										"/",
										r.total
									]
								})]
							}, skillId))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-center text-sm text-ink-muted",
							children: "Ces réponses ont alimenté ton profil : le formateur sait maintenant quelles notions te faire retravailler, et quand."
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/formateur",
						className: cn(buttonVariants(), "no-underline"),
						children: "Voir mon formateur"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: reset,
						children: "Recommencer"
					})]
				})
			]
		})] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterHead, { item }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-center justify-between font-mono text-xs text-ink-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"Question ",
				i + 1,
				" / ",
				total
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "tabular-nums",
				children: [
					"Score ",
					score,
					" · record ",
					best,
					" %"
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PedagogyQuestion, {
			question: q,
			index: i,
			total,
			nextLabel: i + 1 >= total ? "Voir le score" : "Question suivante",
			onAnswer: handleAnswer,
			onNext: next
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => finish(answers),
				children: "Terminer maintenant"
			})
		})
	] });
}
//#endregion
export { QuizPage as component };
