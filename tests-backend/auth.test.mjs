import test from "node:test";
import assert from "node:assert/strict";
import { constantTimeEqual, generateAccessKey, normalizeAccessKey } from "../src/auth.js";

test("genera claves de alumno largas y fáciles de separar", () => {
  const key = generateAccessKey("HD2");
  assert.match(key, /^HD2-[0-9A-HJKMNP-TV-Z]{5}(?:-[0-9A-HJKMNP-TV-Z]{5}){3}$/u);
  assert.equal(normalizeAccessKey(key).length, 23);
});

test("normaliza guiones, espacios y minúsculas sin cambiar la clave", () => {
  assert.equal(normalizeAccessKey("hd1-abcd2 efgh3- jkmn4-pqrst"), "HD1ABCD2EFGH3JKMN4PQRST");
});

test("compara huellas completas", () => {
  assert.equal(constantTimeEqual("abc", "abc"), true);
  assert.equal(constantTimeEqual("abc", "abd"), false);
  assert.equal(constantTimeEqual("abc", "abc0"), false);
});
