/** Opt-in offline diagnostic. Never replaces the authoritative Glorp gate. */
import type { Gate } from "./contracts.js";
import { direction } from "./direction.js";
import { families, localized } from "./localized.js";
import { z } from "zod";

const text = z.string().max(2048);
const usable = text.refine(s => s.trim().length > 0);
const control = z.object({
  uniqueClassAtBaseline: z.boolean().optional(),
  tag: usable, role: usable.optional(), cls: text.default(""),
  id: text.optional(), shape: text.optional(), name: text.default(""),
  action: z.boolean().nullable().optional(), similarity: z.number().min(-1).max(1).optional(),
});
export const intentInput = z.object({
  locale: z.string().max(40).default("en"),
  context: z.object({family:z.enum(families), before:z.boolean(),after:z.boolean().optional(),mode:z.enum(["action","stable"])}).optional(),
  gate: z.enum(["pass","fail","review_required","not_evaluated"]),
  reference: control.extend({name: usable}),
  candidates: z.array(control).max(2000),
  aliases: z.array(usable).max(100).default([]),
  conflicts: z.array(usable).max(1000).default([]),
});
type Control = z.infer<typeof control>;
const norm = (s: string) => s.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ");
const classes = (s: string) => new Set(s.split(/\s+/).filter(Boolean));
function similarity(a: Control, b: Control) {
  if (a.tag !== b.tag || (a.role ?? a.tag) !== (b.role ?? b.tag)) return -1;
  const x = classes(a.cls), y = classes(b.cls);
  const jac = [...x].filter(k => y.has(k)).length / Math.max(1, new Set([...x,...y]).size);
  const sameID = !!a.id && a.id === b.id;
  const sameShape = !!a.shape && a.shape === b.shape;
  const standard = .45 * jac + .45 * Number(sameShape) + .1 * Number(sameID);
  // A rewritten icon may preserve the exact class set. This only nominates
  // a candidate. Approval always requires independent task evidence.
  return Math.max(standard, a.uniqueClassAtBaseline && jac === 1 ? .65 : 0);
}

export function verifyIntent(input: unknown) {
  const {gate, reference, candidates, aliases, conflicts, locale, context} = intentInput.parse(input);
  const ranked = candidates.map((c,index) => ({index, score: similarity(reference,c)}))
    .sort((a,b) => b.score - a.score);
  const top = ranked[0];
  const margin = top ? top.score - (ranked[1]?.score ?? -1) : 0;
  const unresolved = !top || top.score < .6 || margin < .15 - 1e-12;
  const match = unresolved ? null : top.index;
  const candidate = match === null ? undefined : candidates[match];
  const reported = norm(candidate?.name ?? "");
  const expected = norm(reference.name);
  const english = /^en(?:[-_]|$)/i.test(locale);
  const legacy = english && !context ? direction(expected,reported) : "unknown";
  const polarity = legacy === "unknown" ? localized(expected,reported,locale,context) : legacy;
  const conflict = polarity === "opposite" || conflicts.map(norm).includes(reported);
  const known = [expected,...aliases.map(norm)].includes(reported);
  const label = !reported || (known && conflict) ? "unknown" :
    conflict ? "conflict" : known ? "confirmed" : "unknown";
  const observed = candidate?.action ?? null;
  const transition = !context || !candidate || context.after === undefined ? null : context.after !== context.before;
  const action = !context ? observed : observed === false || transition === false ? false :
    observed === true && transition === true ? true : null;
  const blocked = gate === "fail" || action === false || label === "conflict";
  const decision = blocked ? "reject" :
    gate === "pass" && label === "confirmed" && action === true ? "accept" : "review";
  // Embeddings order review work only. Even an extremely close phrase may
  // reverse the operation. Never promote a suggestion to an approved alias.
  const suggestion = label === "unknown" && reported && !conflict &&
    (candidate?.similarity ?? -1) >= .65 ? "inspect_possible_alias" : null;
  return {gate: gate satisfies Gate, decision, match, polarity, transition, label, action, suggestion,
    score: top && top.score >= 0 ? top.score : null,
    margin: ranked.length > 1 ? margin : null};
}
