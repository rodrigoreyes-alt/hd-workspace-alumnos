/*
  GENERADOR DE CONTENIDO SEGURO

  Las actividades originales funcionan como fuente editorial. Este script crea:
  1. una copia pública sin soluciones ni explicaciones finales;
  2. una clave privada importable únicamente por el Worker.

  Nunca se debe copiar src/generated/activity-key.js dentro de public/.
*/
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, "..");
const sourceDirectory = path.join(projectRoot, "content-source");
const publicDirectory = path.join(projectRoot, "public", "data", "prerequisites");
const generatedDirectory = path.join(projectRoot, "src", "generated");
const sourceFiles = ["hd1.js", "hd2.js", "hd3.js"];
const context = vm.createContext({ window: { HD_DATA: {} } });

for (const filename of sourceFiles) {
  const source = fs.readFileSync(path.join(sourceDirectory, filename), "utf8");
  vm.runInContext(source, context, { filename });
}

const prerequisites = context.window.HD_DATA.prerequisites;
const privateKey = {};
const privateFields = [
  "correctAnswer",
  "correctAnswers",
  "acceptedAnswerSets",
  "correctOrder",
  "correctCategories",
  "acceptedAnswers",
  "caseSensitive",
  "explanation"
];

fs.mkdirSync(publicDirectory, { recursive: true });
fs.mkdirSync(generatedDirectory, { recursive: true });

for (const [gradeId, activities] of Object.entries(prerequisites)) {
  privateKey[gradeId] = activities.map((activity, activityIndex) => ({
    id: activity.id,
    sequence: activityIndex,
    isIntegrator: Boolean(activity.isIntegrator),
    steps: activity.steps.map((step, stepIndex) => {
      const answerKey = {
        id: step.id,
        sequence: stepIndex,
        type: step.type,
        // Los valores permiten crear un orden estable por alumno desde el
        // Worker. No se incluyen textos visuales ni se exponen al navegador.
        optionValues: Array.isArray(step.options) ? step.options.map((option) => option.value) : [],
        competencyId: step.competencyId || activity.competencyId || activity.diagnoses,
        difficulty: step.difficulty || "diagnostic"
      };

      for (const field of privateFields) {
        if (Object.hasOwn(step, field)) answerKey[field] = step[field];
      }

      return answerKey;
    })
  }));

  const publicActivities = structuredClone(activities);
  for (const activity of publicActivities) {
    for (const step of activity.steps) {
      for (const field of privateFields) delete step[field];
    }
  }

  const output = `/* Archivo generado. Edite content-source/${gradeId}.js y ejecute npm run build:content. */\n` +
    `window.HD_DATA = window.HD_DATA || {};\n` +
    `window.HD_DATA.prerequisites = window.HD_DATA.prerequisites || {};\n` +
    `window.HD_DATA.prerequisites.${gradeId} = ${JSON.stringify(publicActivities, null, 2)};\n`;
  fs.writeFileSync(path.join(publicDirectory, `${gradeId}.js`), output, "utf8");
}

const privateOutput = `/* Generado automáticamente; no publicar como archivo estático. */\n` +
  `export const CONTENT_VERSION = "2026.08.28-pilot.1";\n` +
  `export const ACTIVITY_KEY = ${JSON.stringify(privateKey, null, 2)};\n`;
fs.writeFileSync(path.join(generatedDirectory, "activity-key.js"), privateOutput, "utf8");

console.log("Contenido público sanitizado y clave privada generados correctamente.");
