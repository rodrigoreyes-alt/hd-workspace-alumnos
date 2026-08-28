import test from "node:test";
import assert from "node:assert/strict";
import { findActivity, findStep, stableOptionOrder, validateAnswer } from "../src/content.js";

test("valida una respuesta exclusivamente con la clave privada", () => {
  const activity = findActivity("hd1-conozco-mi-equipo");
  assert.ok(activity);
  const step = activity.steps[0];
  assert.equal(validateAnswer(step, step.correctAnswer), true);
  assert.equal(validateAnswer(step, "respuesta-inexistente"), false);
});

test("el orden es estable, completo y evita una respuesta única al inicio", async () => {
  const activity = findActivity("hd1-conozco-mi-equipo");
  const step = activity.steps.find((item) => item.type === "single-choice" && item.optionValues.length > 2);
  const first = await stableOptionOrder("alumno-a", activity, step);
  const second = await stableOptionOrder("alumno-a", activity, step);
  assert.deepEqual(first, second);
  assert.deepEqual([...first].sort(), [...step.optionValues].sort());
  assert.ok(!(step.acceptedAnswers || [step.correctAnswer]).includes(first[0]));
});

test("encuentra los desafíos sólo dentro de su actividad", () => {
  const activity = findActivity("hd2-rescate-digital");
  assert.equal(findStep(activity, activity.steps[0].id).id, activity.steps[0].id);
  assert.equal(findStep(activity, "no-existe"), null);
});
