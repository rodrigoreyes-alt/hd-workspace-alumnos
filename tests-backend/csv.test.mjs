import test from "node:test";
import assert from "node:assert/strict";
import { csvEscape, parseCsv, validateRosterCsv } from "../src/csv.js";

const domain = "institutomigueldecervantes.com.mx";

test("admite campos CSV entre comillas", () => {
  assert.deepEqual(parseCsv('nombre,correo\r\n"Pérez, Ana",ana.perez@example.com')[1], ["Pérez, Ana", "ana.perez@example.com"]);
});

test("neutraliza fórmulas al exportar CSV", () => {
  assert.equal(csvEscape("=IMPORTXML('x')"), "'=IMPORTXML('x')");
});

test("sólo acepta dominio institucional y grupos autorizados", () => {
  const csv = "nombre_completo,correo,grupo\nAna Pérez,ana.perez@institutomigueldecervantes.com.mx,HD1\nEva Externa,eva@gmail.com,HD2\nLuis Pérez,luis.perez@institutomigueldecervantes.com.mx,HD9";
  const result = validateRosterCsv(csv, domain);
  assert.equal(result.accepted.length, 1);
  assert.equal(result.rejected.length, 2);
});
