import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer, checkWithTraps } from "../lib/answerCheck.ts";
import type { AnswerSpec } from "../lib/types.ts";
import { practice } from "../lib/topics/much-ado-about-nothing/practice.ts";

type Q = { id?: string; question?: string; answer?: AnswerSpec };

function find(node: unknown, match: (q: Q) => boolean): Q | undefined {
  if (!node || typeof node !== "object") return undefined;
  if ((node as Q).answer && match(node as Q)) return node as Q;
  for (const child of Object.values(node as Record<string, unknown>)) {
    const hit = find(child, match);
    if (hit) return hit;
  }
  return undefined;
}

function specOf(source: unknown, id: string): AnswerSpec {
  const q = find(source, (x) => x.id === id);
  assert.ok(q?.answer, `question ${id} not found`);
  return q.answer;
}

function assertExact(spec: AnswerSpec, label: string, right: string, wrong: string[]) {
  assert.equal(spec.type === "text" && spec.exact, true, `${label} should be exact`);
  assert.equal(checkAnswer(spec, right).status, "correct", `${label}: ${right}`);
  assert.equal(checkAnswer(spec, `  ${right.toUpperCase()} `).status, "correct", `${label}: case/whitespace`);
  for (const w of wrong) assert.equal(checkWithTraps(spec, w).status, "incorrect", `${label}: ${w}`);
}

test("the title-pun question rejects the stem word 'nothing' and near-misses", () => {
  const cases: [id: string, right: string, wrong: string[]][] = [
  ["much-ado-about-nothing-quiz-q05", "noting", ["nothing", "Nothing", "notting", "noteing"]],
  ];
  for (const [id, right, wrong] of cases) assertExact(specOf(practice, id), id, right, wrong);
});

test("questions without exact keep their typo tolerance", () => {
  const term: AnswerSpec = { type: "text", accept: ["soliloquy"] };
  assert.equal(checkAnswer(term, "soliloqy").status, "correct");
  assert.equal(checkAnswer({ ...term, exact: true }, "soliloqy").status, "incorrect");
});
