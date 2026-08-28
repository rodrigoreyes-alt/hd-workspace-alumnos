import { ACTIVITY_KEY, CONTENT_VERSION } from "./generated/activity-key.js";

export { CONTENT_VERSION };

export function gradeFromCohort(cohortCode) {
  return String(cohortCode || "").toLowerCase();
}

export function getGradeActivities(gradeId) {
  return ACTIVITY_KEY[gradeId] || [];
}

export function findActivity(activityId) {
  for (const [gradeId, activities] of Object.entries(ACTIVITY_KEY)) {
    const activity = activities.find((candidate) => candidate.id === activityId);
    if (activity) return { ...activity, gradeId };
  }
  return null;
}

export function findStep(activity, stepId) {
  return activity?.steps.find((step) => step.id === stepId) || null;
}

function normalizeText(value) {
  return String(value ?? "").trim().replace(/\s+/gu, " ").toLocaleLowerCase("es");
}

function sameSet(received, expected) {
  if (!Array.isArray(received) || received.length !== expected.length) return false;
  return expected.every((value) => received.includes(value));
}

export function validateAnswer(step, answer) {
  if (!step) return false;

  if (step.type === "single-choice") {
    return (step.acceptedAnswers || [step.correctAnswer]).includes(answer);
  }
  if (step.type === "multiple-choice") {
    return (step.acceptedAnswerSets || [step.correctAnswers]).some((expected) => sameSet(answer, expected));
  }
  if (step.type === "sorting") {
    return Array.isArray(answer) && answer.length === step.correctOrder.length &&
      answer.every((value, index) => value === step.correctOrder[index]);
  }
  if (step.type === "classification") {
    return Boolean(answer) && Object.entries(step.correctCategories).every(([itemId, category]) => answer[itemId] === category);
  }
  if (step.type === "text-entry") {
    const normalized = normalizeText(answer);
    return (step.acceptedAnswers || []).some((accepted) => normalizeText(accepted) === normalized);
  }
  return false;
}

export function compactAnswer(step, answer) {
  // Solo guardamos códigos de opción y texto breve. Nunca aceptamos HTML.
  if (step.type === "text-entry") return normalizeText(answer).slice(0, 200);
  return answer;
}

export function totalDiagnosticSteps(gradeId) {
  return getGradeActivities(gradeId)
    .filter((activity) => !activity.isIntegrator)
    .reduce((sum, activity) => sum + activity.steps.length, 0);
}

export function totalRouteActivities(gradeId) {
  return getGradeActivities(gradeId).length;
}

/*
  El orden se calcula en el servidor con una semilla estable por alumno. Así
  no cambia al recargar y tampoco revela la solución en los archivos públicos.
*/
async function seededNumbers(seed, count) {
  const values = [];
  let block = 0;
  while (values.length < count) {
    const bytes = new TextEncoder().encode(`${seed}:${block}`);
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    for (let index = 0; index + 3 < digest.length && values.length < count; index += 4) {
      values.push(new DataView(digest.buffer).getUint32(index, false) / 0x100000000);
    }
    block += 1;
  }
  return values;
}

function acceptedSingleValues(step) {
  return step.acceptedAnswers || [step.correctAnswer];
}

function acceptedMultipleSets(step) {
  return step.acceptedAnswerSets || [step.correctAnswers];
}

export async function stableOptionOrder(userId, activity, step) {
  const original = [...(step.optionValues || [])];
  if (original.length < 2) return original;
  const randomValues = await seededNumbers(`${CONTENT_VERSION}:${userId}:${activity.id}:${step.id}`, original.length);
  const shuffled = [...original];

  for (let index = shuffled.length - 1, randomIndex = 0; index > 0; index -= 1, randomIndex += 1) {
    const target = Math.floor(randomValues[randomIndex] * (index + 1));
    [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
  }

  if (shuffled.every((value, index) => value === original[index])) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }

  if (step.type === "single-choice") {
    const accepted = acceptedSingleValues(step);
    if (accepted.includes(shuffled[0])) {
      const distractor = shuffled.findIndex((value, index) => index > 0 && !accepted.includes(value));
      if (distractor > 0) [shuffled[0], shuffled[distractor]] = [shuffled[distractor], shuffled[0]];
    }
  }

  if (step.type === "multiple-choice") {
    for (const accepted of acceptedMultipleSets(step)) {
      const firstBlock = shuffled.slice(0, accepted.length);
      if (accepted.every((value) => firstBlock.includes(value))) {
        const distractor = shuffled.findIndex((value, index) => index >= accepted.length && !accepted.includes(value));
        if (distractor >= accepted.length) [shuffled[0], shuffled[distractor]] = [shuffled[distractor], shuffled[0]];
      }
    }
  }

  return shuffled;
}
