/* Utilidades de seguridad compartidas por todas las rutas del Worker. */

const encoder = new TextEncoder();

export function base64UrlEncode(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/u, "");
}

export function base64UrlDecode(value) {
  const normalized = value.replaceAll("-", "+").replaceAll("_", "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

export function randomToken(byteLength = 32) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

export async function sha256Hex(value) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function parseCookies(request) {
  const cookieHeader = request.headers.get("Cookie") || "";
  return Object.fromEntries(cookieHeader.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
    const separator = part.indexOf("=");
    return separator < 0 ? [part, ""] : [part.slice(0, separator), decodeURIComponent(part.slice(separator + 1))];
  }));
}

export function cookie(name, value, request, options = {}) {
  const secure = new URL(request.url).protocol === "https:";
  const attributes = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    `SameSite=${options.sameSite || "Lax"}`,
    options.httpOnly === false ? "" : "HttpOnly",
    secure ? "Secure" : "",
    Number.isFinite(options.maxAge) ? `Max-Age=${options.maxAge}` : ""
  ];
  return attributes.filter(Boolean).join("; ");
}

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, private",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  });
}

export function apiError(message, status = 400, code = "request_error") {
  return json({ ok: false, error: code, message }, status);
}

export function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  return origin === new URL(request.url).origin;
}

export function validateCsrf(request) {
  if (!sameOrigin(request)) return false;
  const cookies = parseCookies(request);
  const header = request.headers.get("X-HD-CSRF");
  return Boolean(cookies.hd_csrf && header && cookies.hd_csrf === header);
}

export async function readJson(request, maxBytes = 16_384) {
  const declaredLength = Number(request.headers.get("Content-Length") || 0);
  if (declaredLength > maxBytes) throw new Error("payload_too_large");
  const text = await request.text();
  if (text.length > maxBytes) throw new Error("payload_too_large");
  return JSON.parse(text || "{}");
}

export function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

export function isInstitutionalEmail(email, domain) {
  const normalized = normalizeEmail(email);
  return normalized.endsWith(`@${String(domain || "").toLowerCase()}`) && normalized.length > domain.length + 1;
}

export function sanitizePlainText(value, maxLength = 160) {
  return String(value || "").replace(/[\u0000-\u001F\u007F]/gu, " ").replace(/\s+/gu, " ").trim().slice(0, maxLength);
}

export function withSecurityHeaders(response, { api = false } = {}) {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  headers.set("X-Frame-Options", "DENY");
  if (api) headers.set("Cache-Control", "no-store, private");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
