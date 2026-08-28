import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cookie, isInstitutionalEmail, validateCsrf } from "../src/security.js";

test("la cookie de sesión es HttpOnly, Secure y SameSite", () => {
  const value = cookie("hd_session", "secreto", new Request("https://example.com"));
  assert.match(value, /HttpOnly/u); assert.match(value, /Secure/u); assert.match(value, /SameSite=Lax/u);
});

test("CSRF exige origen y coincidencia entre cookie y encabezado", () => {
  const request = new Request("https://example.com/api/test", { method: "POST", headers: { Origin: "https://example.com", Cookie: "hd_csrf=abc", "X-HD-CSRF": "abc" } });
  assert.equal(validateCsrf(request), true);
  assert.equal(validateCsrf(new Request("https://example.com/api/test", { method: "POST", headers: { Origin: "https://evil.example", Cookie: "hd_csrf=abc", "X-HD-CSRF": "abc" } })), false);
});

test("no confunde subdominios con el dominio institucional", () => {
  assert.equal(isInstitutionalEmail("ana.perez@institutomigueldecervantes.com.mx", "institutomigueldecervantes.com.mx"), true);
  assert.equal(isInstitutionalEmail("ana@evil-institutomigueldecervantes.com.mx", "institutomigueldecervantes.com.mx"), false);
});

test("los archivos públicos no contienen claves de respuesta", () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "data", "prerequisites");
  const text = fs.readdirSync(root).filter((name) => name.endsWith(".js")).map((name) => fs.readFileSync(path.join(root, name), "utf8")).join("\n");
  assert.doesNotMatch(text, /correctAnswer|correctAnswers|acceptedAnswerSets|correctOrder|correctCategories|acceptedAnswers|"explanation"/u);
});

test("las pantallas marcadas como hidden no pueden reaparecer por reglas CSS", () => {
  const css = fs.readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "css", "base.css"), "utf8");
  assert.match(css, /\[hidden\]\s*\{\s*display:\s*none\s*!important/u);
});
