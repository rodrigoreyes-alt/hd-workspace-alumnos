import { cookie, normalizeEmail, randomToken, sha256Hex } from "./security.js";

// Cuatro horas cubren una jornada de uso y reducen el riesgo en equipos compartidos.
const SESSION_SECONDS = 60 * 60 * 4;

function teacherEmailSet(env) {
  return new Set(String(env.TEACHER_EMAILS || "").split(",").map(normalizeEmail).filter(Boolean));
}

export function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.display_name,
    role: user.role,
    group: user.cohort_code,
    driveFolderConfirmed: Boolean(user.drive_folder_confirmed_at),
    status: user.status,
    accessKeyConfigured: Boolean(user.access_key_hash),
    accessKeyIssuedAt: user.access_key_issued_at || null,
    accessKeyLastUsedAt: user.access_key_last_used_at || null,
    lastLoginAt: user.last_login_at || null
  };
}

export async function provisionTeacher(env, identity) {
  const now = new Date().toISOString();
  const email = normalizeEmail(identity.email);
  if (!teacherEmailSet(env).has(email)) throw new Error("teacher_not_allowed");
  let user = await env.DB.prepare("SELECT * FROM users WHERE email = ? COLLATE NOCASE").bind(email).first();
  if (!user) {
    const id = crypto.randomUUID();
    await env.DB.prepare(`
      INSERT INTO users (id, email, display_name, role, cohort_code, status, created_at, updated_at, last_login_at)
      VALUES (?, ?, ?, 'teacher', NULL, 'active', ?, ?, ?)
    `).bind(id, email, "Rodrigo Reyes", now, now, now).run();
  } else {
    await env.DB.prepare(`
      UPDATE users SET role = 'teacher', status = 'active', last_login_at = ?, updated_at = ? WHERE id = ?
    `).bind(now, now, user.id).run();
  }
  user = await env.DB.prepare("SELECT * FROM users WHERE email = ? COLLATE NOCASE").bind(email).first();
  return user;
}

export async function createSession(env, user, request) {
  const rawToken = randomToken(32);
  const tokenHash = await sha256Hex(rawToken);
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_SECONDS * 1000);
  await env.DB.prepare(`
    INSERT INTO sessions (token_hash, user_id, created_at, expires_at, last_seen_at) VALUES (?, ?, ?, ?, ?)
  `).bind(tokenHash, user.id, now.toISOString(), expires.toISOString(), now.toISOString()).run();
  return cookie("hd_session", rawToken, request, { maxAge: SESSION_SECONDS, sameSite: "Lax" });
}

export async function getSessionUser(env, request) {
  const rawCookie = (request.headers.get("Cookie") || "").split(";").map((part) => part.trim())
    .find((part) => part.startsWith("hd_session="));
  if (!rawCookie) return null;
  const rawToken = decodeURIComponent(rawCookie.slice("hd_session=".length));
  if (!rawToken) return null;
  const tokenHash = await sha256Hex(rawToken);
  const now = new Date().toISOString();
  const user = await env.DB.prepare(`
    SELECT users.* FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token_hash = ? AND sessions.expires_at > ? AND users.status = 'active'
  `).bind(tokenHash, now).first();
  if (!user) return null;
  await env.DB.prepare("UPDATE sessions SET last_seen_at = ? WHERE token_hash = ?").bind(now, tokenHash).run();
  return user;
}

export async function deleteSession(env, request) {
  const rawCookie = (request.headers.get("Cookie") || "").split(";").map((part) => part.trim())
    .find((part) => part.startsWith("hd_session="));
  if (!rawCookie) return;
  const rawToken = decodeURIComponent(rawCookie.slice("hd_session=".length));
  await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256Hex(rawToken)).run();
}

export async function deleteUserSessions(env, userId) {
  await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(userId).run();
}

export async function audit(env, actorId, action, targetType = null, targetId = null, details = null) {
  await env.DB.prepare(`
    INSERT INTO audit_events (id, actor_user_id, action, target_type, target_id, details_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).bind(
    crypto.randomUUID(), actorId || null, action, targetType, targetId,
    details ? JSON.stringify(details).slice(0, 2000) : null,
    new Date().toISOString()
  ).run();
}
