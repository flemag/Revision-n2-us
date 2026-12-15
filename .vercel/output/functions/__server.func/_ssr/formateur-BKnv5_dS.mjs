import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Yt as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as cn, l as CHAPTERS } from "./router-BSG__QGt.mjs";
import { _ as Tag, f as H3, n as Card } from "./content-DK_B_7XI.mjs";
import { C as useLearnerStore, S as topMisconceptions, _ as recommendNextSession, a as SKILLS, b as skillsOfChapter, c as chapterMastery, d as errorQuestionIds, f as explanationForChapter, g as pickAdaptiveQuestions, h as nextLevel, i as QUESTIONS, l as coverage, m as globalMastery, n as LEVEL_LABELS, o as SKILL_BY_ID, r as MISCONCEPTIONS, s as buttonVariants, t as Button, u as dueSkills, v as skillMastery, w as weakestSkills, x as taggingOf, y as skillState } from "./learner-store--9e7XnX5.mjs";
import { t as PedagogyQuestion } from "./pedagogy-question-BQBGK-8J.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/formateur-BKnv5_dS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MISCONCEPTION_LABEL = Object.fromEntries(Object.values(MISCONCEPTIONS).flatMap((byChoice) => Object.values(byChoice).map((m) => [m.id, m.label])));
function masteryTone(mastery) {
	if (mastery >= 75) return "bg-good";
	if (mastery >= 45) return "bg-ot";
	return "bg-crit";
}
function FormateurPage() {
	const profile = useLearnerStore((s) => s.profile);
	const recordAnswer = useLearnerStore((s) => s.recordAnswer);
	const resetProfile = useLearnerStore((s) => s.resetProfile);
	const exportProfile = useLearnerStore((s) => s.exportProfile);
	const importProfile = useLearnerStore((s) => s.importProfile);
	const [now] = (0, import_react.useState)(() => Date.now());
	const [session, setSession] = (0, import_react.useState)(null);
	const [levelOverride, setLevelOverride] = (0, import_react.useState)(null);
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const [importMessage, setImportMessage] = (0, import_react.useState)(null);
	const fileInput = (0, import_react.useRef)(null);
	const hasProfile = profile.history.length > 0;
	const plan = (0, import_react.useMemo)(() => recommendNextSession(profile, now, 5), [profile, now]);
	const explanation = explanationForChapter(plan.chapter);
	const level = levelOverride ?? plan.level;
	const due = dueSkills(profile, now);
	const weak = weakestSkills(profile, now, 3);
	const topErrors = topMisconceptions(profile, 3);
	const acquired = SKILLS.filter((s) => skillState(profile, s.id).attempts > 0 && skillMastery(profile, s.id, now) >= 75);
	const toWork = SKILLS.filter((s) => skillState(profile, s.id).attempts > 0 && skillMastery(profile, s.id, now) < 50);
	const errorsCount = errorQuestionIds(profile).length;
	function startSession(title, questions) {
		if (questions.length === 0) return;
		setSession({
			title,
			questions,
			index: 0,
			answers: [],
			finished: false
		});
		setLevelOverride(null);
	}
	function startPlanned() {
		const questions = plan.questionIds.map((id) => QUESTIONS.find((q) => q.id === id)).filter((q) => q != null);
		startSession(`Séance : ${plan.skillLabel}`, questions);
	}
	function startMode(mode, title, count = 6) {
		startSession(title, pickAdaptiveQuestions(profile, Date.now(), {
			mode,
			count
		}));
	}
	function handleAnswer(info) {
		recordAnswer(info.question, info.choice, info.durationMs);
		setSession((s) => s ? {
			...s,
			answers: [...s.answers, info]
		} : s);
	}
	function nextInSession() {
		setSession((s) => {
			if (!s) return s;
			if (s.index + 1 >= s.questions.length) return {
				...s,
				finished: true
			};
			return {
				...s,
				index: s.index + 1
			};
		});
	}
	function downloadExport() {
		const blob = new Blob([exportProfile()], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "profil-apprenant-us.json";
		a.click();
		URL.revokeObjectURL(url);
	}
	async function handleImport(file) {
		const text = await file.text();
		setImportMessage(importProfile(text) ? "Profil importé." : "Fichier non reconnu : import annulé.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-ol",
					children: "Formateur intelligent · 100 % local"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-sans text-3xl leading-tight tracking-tight md:text-4xl",
					children: "Mon formateur"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-[1.05rem] text-ink-muted",
					children: "Ton formateur suit tes compétences, identifie tes erreurs fréquentes et adapte explications, exercices et révisions. Aucune IA externe : tout est calculé sur cet appareil, à partir des contenus du cahier."
				})
			]
		}),
		!hasProfile && !session ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-0 mb-2 font-sans text-lg",
					children: "Commencer par un diagnostic"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0 text-sm text-ink-2",
					children: "Le formateur ne te connaît pas encore. Fais le QCM complet ou une séance de diagnostic : chaque réponse alimentera ton profil de compétences et tes révisions espacées."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => startMode("adaptive", "Séance de diagnostic", 8),
						children: "Séance de diagnostic"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/quiz",
						className: cn(buttonVariants({ variant: "ghost" }), "no-underline"),
						children: "QCM complet (28 questions)"
					})]
				})
			]
		}) : null,
		session ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mb-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-0 mb-0 font-sans text-xl",
					children: session.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => setSession(null),
					children: "Quitter la séance"
				})]
			}), session.finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionSummary, {
				answers: session.answers,
				onClose: () => setSession(null),
				onRestart: () => startSession(session.title, session.questions)
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PedagogyQuestion, {
				question: session.questions[session.index],
				index: session.index,
				total: session.questions.length,
				nextLabel: session.index + 1 >= session.questions.length ? "Voir le bilan" : "Question suivante",
				onAnswer: handleAnswer,
				onNext: nextInSession
			})]
		}) : null,
		hasProfile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Maîtrise globale",
						value: `${Math.round(globalMastery(profile, now))} %`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Compétences évaluées",
						value: `${coverage(profile)} %`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Révisions dues",
						value: String(due.length)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Réponses enregistrées",
						value: String(profile.history.length)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-0 mb-0 font-sans text-lg",
								children: "Ma prochaine séance"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
								kind: "ol",
								children: plan.skillLabel
							}),
							plan.dueCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, {
								kind: "ot",
								children: [
									plan.dueCount,
									" révision",
									plan.dueCount > 1 ? "s" : "",
									" due",
									plan.dueCount > 1 ? "s" : ""
								]
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-ink-2",
						children: plan.rationale
					}),
					explanation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0 mb-2 font-sans text-sm font-semibold",
								children: explanation.notion
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 flex flex-wrap gap-2",
								children: [Object.keys(LEVEL_LABELS).map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLevelOverride(l),
									className: cn("rounded-full border px-3 py-1.5 font-mono text-xs", level === l ? "border-ol bg-ol-soft font-semibold text-ol" : "border-line-strong text-ink-muted hover:border-ol"),
									children: LEVEL_LABELS[l]
								}, l)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLevelOverride(nextLevel(level)),
									className: "rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-ink-muted hover:border-ol hover:text-ol",
									children: "Explique-moi autrement"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0 text-[0.95rem] leading-relaxed text-ink-2",
								children: explanation.explanations[level]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 mb-0 space-y-1 text-sm text-ink-muted",
								children: explanation.objectives.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Objectif : ", o] }, o))
							})
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: startPlanned,
							children: "Commencer ma séance"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/chapitre/$slug",
							params: { slug: plan.chapter },
							className: cn(buttonVariants({ variant: "ghost" }), "no-underline"),
							children: "Relire le chapitre"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 grid gap-3 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionCard, {
						title: "Réviser uniquement mes erreurs",
						detail: errorsCount > 0 ? `${errorsCount} question${errorsCount > 1 ? "s" : ""} déjà ratée${errorsCount > 1 ? "s" : ""}, avec l'erreur identifiée à chaque fois.` : "Aucune erreur enregistrée pour le moment.",
						disabled: errorsCount === 0,
						onClick: () => startMode("errors", "Révision de mes erreurs", 8)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionCard, {
						title: "Révisions dues",
						detail: due.length > 0 ? `${due.length} compétence${due.length > 1 ? "s" : ""} à échéance de répétition espacée.` : "Rien n'est dû aujourd'hui : les intervalles courent.",
						disabled: due.length === 0,
						onClick: () => startMode("due", "Révisions dues", 8)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionCard, {
						title: "Exercice plus difficile",
						detail: "Questions « analyser » et difficultés supérieures sur tes acquis.",
						onClick: () => startMode("harder", "Exercices plus difficiles", 6)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Mes principales lacunes" }),
			weak.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-ink-muted",
				children: "Pas encore assez de réponses pour dégager des lacunes."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-3",
				children: weak.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-sans text-sm font-semibold",
						children: SKILL_BY_ID[id]?.label ?? id
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 font-mono text-2xl tabular-nums text-crit",
						children: [Math.round(skillMastery(profile, id, now)), " %"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 mb-0 text-xs text-ink-muted",
						children: [
							skillState(profile, id).successes,
							" / ",
							skillState(profile, id).attempts,
							" ",
							"réussites"
						]
					})
				] }, id))
			}),
			topErrors.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-0 mb-2 font-sans text-base",
					children: "Erreurs fréquentes identifiées"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "m-0 list-none space-y-1.5 p-0 text-sm text-ink-2",
					children: topErrors.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: MISCONCEPTION_LABEL[e.id] ?? e.id }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-xs text-ink-muted",
							children: ["× ", e.count]
						})]
					}, e.id))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Maîtrise par chapitre" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: CHAPTERS.map((c) => {
					const cm = chapterMastery(profile, c.slug, now);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/chapitre/$slug",
							params: { slug: c.slug },
							className: "font-sans text-base font-semibold text-ink no-underline hover:text-ol",
							children: [
								c.num,
								" · ",
								c.title
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-sm tabular-nums text-ink-muted",
							children: cm == null ? "non évalué" : `${Math.round(cm)} %`
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 space-y-2.5",
						children: skillsOfChapter(c.slug).map((s) => {
							const st = skillState(profile, s.id);
							const m = skillMastery(profile, s.id, now);
							const isDue = due.includes(s.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-1 flex items-baseline justify-between gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-ink-2",
									children: [s.label, isDue ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
										kind: "ot",
										children: " révision due"
									}) : null]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs tabular-nums text-ink-muted",
									children: st.attempts === 0 ? "—" : `${Math.round(m)} %`
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 overflow-hidden rounded-full bg-line",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: cn("h-full", st.attempts === 0 ? "bg-line" : masteryTone(m)),
									style: { width: `${st.attempts === 0 ? 0 : m}%` }
								})
							})] }, s.id);
						})
					})] }, c.slug);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-3 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-0 mb-2 font-sans text-base",
					children: "Notions acquises"
				}), acquired.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0 mb-0 text-sm text-ink-muted",
					children: "Aucune compétence à 75 % ou plus pour l'instant."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "m-0 list-none space-y-1 p-0 text-sm text-ink-2",
					children: acquired.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						s.label,
						" · ",
						Math.round(skillMastery(profile, s.id, now)),
						" %"
					] }, s.id))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-0 mb-2 font-sans text-base",
					children: "À retravailler"
				}), toWork.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0 mb-0 text-sm text-ink-muted",
					children: "Aucune compétence évaluée sous 50 %."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "m-0 list-none space-y-1 p-0 text-sm text-ink-2",
					children: toWork.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						s.label,
						" · ",
						Math.round(skillMastery(profile, s.id, now)),
						" %"
					] }, s.id))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(H3, { children: "Mon profil" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0 text-sm text-ink-2",
					children: "Ton profil est stocké uniquement sur cet appareil. Exporte-le en JSON pour le sauvegarder ou le transférer, ou réinitialise-le pour repartir de zéro."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: downloadExport,
							children: "Exporter mon profil (JSON)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => fileInput.current?.click(),
							children: "Importer un profil"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileInput,
							type: "file",
							accept: "application/json",
							className: "hidden",
							"aria-label": "Importer un profil apprenant au format JSON",
							onChange: (e) => {
								const f = e.target.files?.[0];
								if (f) handleImport(f);
								e.target.value = "";
							}
						}),
						confirmReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => {
								resetProfile();
								setConfirmReset(false);
								setSession(null);
							},
							children: "Confirmer la réinitialisation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => setConfirmReset(false),
							children: "Annuler"
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => setConfirmReset(true),
							children: "Réinitialiser mon profil"
						})
					]
				}),
				importMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 mb-0 text-sm text-ink-2",
					children: importMessage
				}) : null
			] })
		] }) : null
	] });
}
function StatCard({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-0 mb-1 font-mono text-[11px] tracking-widest text-ink-muted uppercase",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-0 mb-0 font-sans text-3xl font-semibold tabular-nums text-ol",
		children: value
	})] });
}
function ActionCard({ title, detail, disabled, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mt-0 mb-1 font-sans text-base",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-0 text-sm text-ink-muted",
			children: detail
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-3",
			disabled,
			onClick,
			children: "Lancer"
		})
	] });
}
function SessionSummary({ answers, onClose, onRestart }) {
	const bySkill = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const a of answers) for (const skillId of taggingOf(a.question.id).skills) {
			const cur = map.get(skillId) ?? {
				ok: 0,
				total: 0
			};
			cur.total += 1;
			if (a.correct) cur.ok += 1;
			map.set(skillId, cur);
		}
		return [...map.entries()];
	}, [answers]);
	const score = answers.filter((a) => a.correct).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-lg)] bg-paper-card p-6 shadow-[var(--shadow-border)] md:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0 font-mono text-xs tracking-widest text-ink-muted uppercase",
				children: "Bilan de séance"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "my-2 font-sans text-4xl font-semibold tabular-nums text-ol",
				children: [
					score,
					" / ",
					answers.length
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-2",
				children: bySkill.map(([skillId, r]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
				className: "mt-4 text-sm text-ink-muted",
				children: "Ton profil et tes prochaines révisions ont été mis à jour : les notions ratées reviendront vite, les réussites espacées tiendront plus longtemps."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: onClose,
					children: "Retour au tableau de bord"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: onRestart,
					children: "Refaire la séance"
				})]
			})
		]
	});
}
//#endregion
export { FormateurPage as component };
