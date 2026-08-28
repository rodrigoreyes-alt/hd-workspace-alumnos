/* Genera datos completamente ficticios para probar el dashboard local. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ACTIVITY_KEY, CONTENT_VERSION } from "../src/generated/activity-key.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "seed");
const lines = [
  "-- DATOS FICTICIOS: usar exclusivamente en la base D1 local.",
  "-- Nunca ejecute este archivo sobre la base de producción.",
  "PRAGMA foreign_keys = ON;"
];
const quote = (value) => `'${String(value).replaceAll("'", "''")}'`;
const now = "2026-08-28T12:00:00.000Z";

for (const group of ["HD1", "HD2", "HD3"]) {
  const gradeId = group.toLowerCase();
  for (let number = 1; number <= 19; number += 1) {
    const padded = String(number).padStart(2, "0");
    const id = `fake-${gradeId}-${padded}`;
    const name = `Alumno Ficticio ${group}-${padded}`;
    const email = `alumno${padded}.${gradeId}@institutomigueldecervantes.com.mx`;
    lines.push(`INSERT OR IGNORE INTO users (id,email,display_name,role,cohort_code,status,created_at,updated_at) VALUES (${quote(id)},${quote(email)},${quote(name)},'student',${quote(group)},'active',${quote(now)},${quote(now)});`);

    // Seis alumnos por grupo reciben avance simulado para poblar gráficas.
    if (number <= 6) {
      const completedActivityCount = Math.min(number - 1, ACTIVITY_KEY[gradeId].length);
      for (const activity of ACTIVITY_KEY[gradeId].slice(0, completedActivityCount)) {
        lines.push(`INSERT OR IGNORE INTO activity_progress (user_id,activity_id,grade_code,started_at,completed_at,content_version) VALUES (${quote(id)},${quote(activity.id)},${quote(group)},${quote(now)},${quote(now)},${quote(CONTENT_VERSION)});`);
        for (const step of activity.steps) {
          const firstCorrect = (number + step.sequence) % 3 === 0 ? 0 : 1;
          const attempts = firstCorrect ? 1 : 2;
          lines.push(`INSERT OR IGNORE INTO step_results (user_id,activity_id,step_id,competency_id,first_answer_json,last_answer_json,first_correct,solved,attempt_count,first_answered_at,solved_at,updated_at,content_version) VALUES (${quote(id)},${quote(activity.id)},${quote(step.id)},${quote(step.competencyId)},'"demo"','"demo"',${firstCorrect},1,${attempts},${quote(now)},${quote(now)},${quote(now)},${quote(CONTENT_VERSION)});`);
        }
      }
    }
  }
}

fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(path.join(outputDirectory, "seed-demo.sql"), `${lines.join("\n")}\n`, "utf8");
console.log("Base ficticia creada en seed/seed-demo.sql (sólo para uso local). ");
