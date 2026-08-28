import test from "node:test";
import assert from "node:assert/strict";
import { diagnosticLevel, summarizeStudent } from "../src/analytics.js";

test("clasifica los umbrales diagnósticos", () => {
  assert.equal(diagnosticLevel(80, 5), "Autónomo");
  assert.equal(diagnosticLevel(50, 5), "En desarrollo");
  assert.equal(diagnosticLevel(49, 5), "Requiere acompañamiento");
  assert.equal(diagnosticLevel(100, 0), "Sin evidencia suficiente");
});

test("la eficacia usa la primera respuesta y no el acierto posterior", () => {
  const summary = summarizeStudent({ cohortCode: "HD1", results: [
    { activity_id: "actividad-a", competency_id: "Seguridad", first_correct: 0, solved: 1, attempt_count: 3 },
    { activity_id: "actividad-a", competency_id: "Seguridad", first_correct: 1, solved: 1, attempt_count: 1 }
  ] });
  assert.equal(summary.efficacy, 50);
  assert.equal(summary.solved, 2);
  assert.equal(summary.averageAttempts, 2);
});
