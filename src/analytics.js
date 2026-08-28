import { totalDiagnosticSteps } from "./content.js";

export function diagnosticLevel(score, answered) {
  if (!answered) return "Sin evidencia suficiente";
  if (score >= 80) return "Autónomo";
  if (score >= 50) return "En desarrollo";
  return "Requiere acompañamiento";
}

export function summarizeStudent({ cohortCode, results = [], activities = [], hints = [], routeCompletion = null }) {
  const diagnosticRows = results.filter((row) => !String(row.activity_id).includes("reto-integrador"));
  const answered = diagnosticRows.length;
  const firstCorrect = diagnosticRows.filter((row) => Number(row.first_correct) === 1).length;
  const solved = diagnosticRows.filter((row) => Number(row.solved) === 1).length;
  const attempts = diagnosticRows.reduce((sum, row) => sum + Number(row.attempt_count || 0), 0);
  const hintsUsed = hints.reduce((sum, row) => sum + Number(row.hints_used || 0), 0);
  const efficacy = answered ? Math.round((firstCorrect / answered) * 100) : 0;
  const totalSteps = totalDiagnosticSteps(String(cohortCode || "").toLowerCase());

  const competencies = {};
  for (const row of diagnosticRows) {
    const key = row.competency_id || "Sin clasificación";
    competencies[key] ||= { answered: 0, firstCorrect: 0, solved: 0, attempts: 0 };
    competencies[key].answered += 1;
    competencies[key].firstCorrect += Number(row.first_correct) === 1 ? 1 : 0;
    competencies[key].solved += Number(row.solved) === 1 ? 1 : 0;
    competencies[key].attempts += Number(row.attempt_count || 0);
  }

  const competencyProfile = Object.entries(competencies).map(([name, value]) => {
    const score = value.answered ? Math.round((value.firstCorrect / value.answered) * 100) : 0;
    return { name, ...value, score, level: diagnosticLevel(score, value.answered) };
  }).sort((a, b) => a.score - b.score || a.name.localeCompare(b.name, "es"));

  return {
    efficacy,
    level: diagnosticLevel(efficacy, answered),
    answered,
    firstCorrect,
    solved,
    totalSteps,
    attempts,
    averageAttempts: answered ? Number((attempts / answered).toFixed(1)) : 0,
    hintsUsed,
    completedActivities: activities.filter((row) => row.completed_at).length,
    routeCompleted: Boolean(routeCompletion),
    verificationCode: routeCompletion?.verification_code || null,
    completedAt: routeCompletion?.completed_at || null,
    competencies: competencyProfile
  };
}
