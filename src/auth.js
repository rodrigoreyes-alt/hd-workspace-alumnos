/*
  IDENTIDAD SIN GOOGLE WORKSPACE ADMIN

  - Los alumnos usan una clave aleatoria de alta entropía. D1 conserva sólo
    SHA-256 de su forma normalizada, nunca la clave que recibe el alumno.
  - El profesor se identifica mediante un JWT firmado por Cloudflare Access.
    No confiamos en un encabezado de correo que un visitante pueda falsificar.
*/
import { base64UrlDecode, normalizeEmail } from "./security.js";

const encoder = new TextEncoder();
const decoder = new TextDecoder();
const ACCESS_KEY_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
let cachedAccessKeys = null;
let accessKeysExpireAt = 0;

function decodeJwtPart(value) {
  return JSON.parse(decoder.decode(base64UrlDecode(value)));
}

export function normalizeAccessKey(value) {
  return String(value || "").toUpperCase().replace(/[^0-9A-Z]/gu, "");
}

export function generateAccessKey(group = "HD") {
  // 20 caracteres base32 aportan 100 bits de entropía. El prefijo de grupo
  // ayuda a entregar la tarjeta correcta y también forma parte de la clave.
  const bytes = new Uint8Array(20);
  crypto.getRandomValues(bytes);
  const body = [...bytes].map((byte) => ACCESS_KEY_ALPHABET[byte & 31]).join("");
  return `${group}-${body.match(/.{1,5}/gu).join("-")}`;
}

export function constantTimeEqual(left, right) {
  const a = encoder.encode(String(left || ""));
  const b = encoder.encode(String(right || ""));
  let difference = a.length ^ b.length;
  const length = Math.max(a.length, b.length);
  for (let index = 0; index < length; index += 1) difference |= (a[index] || 0) ^ (b[index] || 0);
  return difference === 0;
}

function configuredTeamDomain(env) {
  const value = String(env.ACCESS_TEAM_DOMAIN || "").trim().toLowerCase();
  if (!value || value.startsWith("reemplazar")) throw new Error("access_not_configured");
  if (!/^[a-z0-9-]+\.cloudflareaccess\.com$/u.test(value)) throw new Error("invalid_access_team_domain");
  return value;
}

async function getAccessPublicKeys(teamDomain) {
  if (cachedAccessKeys && Date.now() < accessKeysExpireAt) return cachedAccessKeys;
  const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`, { cf: { cacheTtl: 3600 } });
  if (!response.ok) throw new Error("access_keys_unavailable");
  const payload = await response.json();
  cachedAccessKeys = payload.keys || [];
  accessKeysExpireAt = Date.now() + 55 * 60 * 1000;
  return cachedAccessKeys;
}

export async function verifyCloudflareAccess(request, env) {
  const teamDomain = configuredTeamDomain(env);
  const expectedAudiences = String(env.ACCESS_AUD || "").split(",").map((value) => value.trim()).filter(Boolean);
  if (!expectedAudiences.length || expectedAudiences.some((value) => value.startsWith("REEMPLAZAR"))) {
    throw new Error("access_not_configured");
  }

  const token = request.headers.get("Cf-Access-Jwt-Assertion") ||
    (request.headers.get("Cookie") || "").split(";").map((part) => part.trim())
      .find((part) => part.startsWith("CF_Authorization="))?.slice("CF_Authorization=".length);
  const parts = String(token || "").split(".");
  if (parts.length !== 3) throw new Error("access_token_missing");

  const header = decodeJwtPart(parts[0]);
  const payload = decodeJwtPart(parts[1]);
  if (header.alg !== "RS256" || !header.kid) throw new Error("invalid_access_algorithm");
  const jwk = (await getAccessPublicKeys(teamDomain)).find((candidate) => candidate.kid === header.kid);
  if (!jwk) throw new Error("access_key_not_found");
  const key = await crypto.subtle.importKey(
    "jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]
  );
  const validSignature = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5", key, base64UrlDecode(parts[2]), encoder.encode(`${parts[0]}.${parts[1]}`)
  );
  const now = Math.floor(Date.now() / 1000);
  const audience = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  const issuer = String(payload.iss || "").replace(/\/$/u, "");
  if (!validSignature || issuer !== `https://${teamDomain}` || !expectedAudiences.some((value) => audience.includes(value)) ||
      Number(payload.exp || 0) <= now || Number(payload.nbf || 0) > now + 60 || Number(payload.iat || 0) > now + 60) {
    throw new Error("invalid_access_claims");
  }
  return { email: normalizeEmail(payload.email), sub: String(payload.sub || "") };
}

export async function verifyTurnstile(request, env, token) {
  const secret = String(env.TURNSTILE_SECRET || "").trim();
  const local = ["localhost", "127.0.0.1", "::1"].includes(new URL(request.url).hostname);
  if (!secret) {
    if (local && env.DEV_AUTH_ENABLED === "true") return true;
    throw new Error("turnstile_not_configured");
  }
  if (!token) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", String(token));
  const remoteIp = request.headers.get("CF-Connecting-IP");
  if (remoteIp) form.append("remoteip", remoteIp);
  form.append("idempotency_key", crypto.randomUUID());
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  if (!response.ok) throw new Error("turnstile_unavailable");
  const result = await response.json();
  const expectedHostname = new URL(request.url).hostname;
  return result.success === true && result.hostname === expectedHostname &&
    (!result.action || result.action === "student_login");
}
