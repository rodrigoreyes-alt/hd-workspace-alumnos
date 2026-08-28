import { isInstitutionalEmail, normalizeEmail, sanitizePlainText } from "./security.js";

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"' && quoted && text[index + 1] === '"') {
      field += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some((value) => value.trim())) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }
  row.push(field);
  if (row.some((value) => value.trim())) rows.push(row);
  return rows;
}

export function validateRosterCsv(text, domain) {
  const rows = parseCsv(String(text || "").replace(/^\uFEFF/u, ""));
  if (!rows.length) return { accepted: [], rejected: [{ row: 1, reason: "El archivo está vacío." }] };
  const headers = rows[0].map((value) => value.trim().toLowerCase());
  const required = ["nombre_completo", "correo", "grupo"];
  if (!required.every((header) => headers.includes(header))) {
    throw new Error("missing_csv_headers");
  }

  const indexes = Object.fromEntries(headers.map((header, index) => [header, index]));
  const accepted = [];
  const rejected = [];
  const seenEmails = new Set();

  rows.slice(1).forEach((row, offset) => {
    const rowNumber = offset + 2;
    const name = sanitizePlainText(row[indexes.nombre_completo], 120);
    const email = normalizeEmail(row[indexes.correo]);
    const group = sanitizePlainText(row[indexes.grupo], 3).toUpperCase();
    if (!name || !isInstitutionalEmail(email, domain) || !["HD1", "HD2", "HD3"].includes(group)) {
      rejected.push({ row: rowNumber, reason: "Nombre, correo institucional o grupo inválido." });
    } else if (seenEmails.has(email)) {
      rejected.push({ row: rowNumber, reason: "Correo duplicado dentro del archivo." });
    } else {
      seenEmails.add(email);
      accepted.push({ name, email, group });
    }
  });

  return { accepted, rejected };
}

export function csvEscape(value) {
  // Evita que Excel o Google Sheets interpreten datos del padrón como fórmula.
  const original = String(value ?? "");
  const text = /^[=+\-@]/u.test(original) ? `'${original}` : original;
  return /[",\r\n]/u.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}
