import {
  constantTimeEqual,
  generateAccessKey,
  normalizeAccessKey,
  verifyCloudflareAccess,
  verifyTurnstile
} from "./auth.js";
import { summarizeStudent } from "./analytics.js";
import {
  CONTENT_VERSION,
  compactAnswer,
  findActivity,
  findStep,
  getGradeActivities,
  gradeFromCohort,
  stableOptionOrder,
  totalRouteActivities,
  validateAnswer
} from "./content.js";
import {
  audit,
  createSession,
  deleteSession,
  deleteUserSessions,
  getSessionUser,
  provisionTeacher,
  publicUser
} from "./db.js";
import { csvEscape, validateRosterCsv } from "./csv.js";
import {
  apiError,
  cookie,
  json,
  normalizeEmail,
  randomToken,
  readJson,
  sanitizePlainText,
  sha256Hex,
  validateCsrf,
  withSecurityHeaders
} from "./security.js";

const STATIC_CSP = [
  "default-src 'self'",
  "script-src 'self' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "frame-src https://challenges.cloudflare.com",
  "connect-src 'self' https://challenges.cloudflare.com",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join("; ");

function isLocalRequest(request) {
  return ["localhost", "127.0.0.1", "::1"].includes(new URL(request.url).hostname);
}

function teacherEmails(env) {
  return new Set(String(env.TEACHER_EMAILS || "").split(",").map(normalizeEmail).filter(Boolean));
}

function requireRole(user, roles) {
  return user && roles.includes(user.role);
}

async function requireAuthenticated(env, request) {
  return getSessionUser(env, request);
}

async function loadStudentRecords(env, userId, cohortCode) {
  const [resultsResponse, activitiesResponse, hintsResponse, routeCompletion] = await Promise.all([
    env.DB.prepare("SELECT * FROM step_results WHERE user_id = ?").bind(userId).all(),
    env.DB.prepare("SELECT * FROM activity_progress WHERE user_id = ? ORDER BY started_at").bind(userId).all(),
    env.DB.prepare("SELECT * FROM hint_usage WHERE user_id = ?").bind(userId).all(),
    env.DB.prepare("SELECT * FROM route_completions WHERE user_id = ? AND grade_code = ?")
      .bind(userId, cohortCode).first()
  ]);
  return {
    results: resultsResponse.results || [],
    activities: activitiesResponse.results || [],
    hints: hintsResponse.results || [],
    routeCompletion
  };
}

async function buildProgressState(user, records) {
  const gradeId = gradeFromCohort(user.cohort_code);
  const activityStates = {};
  const completedActivities = records.activities.filter((item) => item.completed_at).map((item) => item.activity_id);

  for (const activity of getGradeActivities(gradeId)) {
    const activityResults = records.results.filter((row) => row.activity_id === activity.id);
    const completedSteps = activityResults.filter((row) => Number(row.solved) === 1).map((row) => row.step_id);
    const attemptsByStep = Object.fromEntries(activityResults.map((row) => [row.step_id, Number(row.attempt_count || 0)]));
    const firstIncompleteIndex = activity.steps.findIndex((step) => !completedSteps.includes(step.id));
    const optionOrderByStep = {};
    for (const step of activity.steps) {
      if (step.optionValues?.length > 1) {
        optionOrderByStep[step.id] = await stableOptionOrder(user.id, activity, step);
      }
    }
    activityStates[activity.id] = {
      currentStep: firstIncompleteIndex < 0 ? Math.max(0, activity.steps.length - 1) : firstIncompleteIndex,
      completedSteps,
      attemptsByStep,
      answersByStep: {},
      optionOrderByStep
    };
  }

  return {
    version: 3,
    completedActivities,
    activityStates,
    lastActivity: records.activities.at(-1)?.activity_id || null
  };
}

async function progressPayload(env, user) {
  const records = await loadStudentRecords(env, user.id, user.cohort_code);
  return {
    state: await buildProgressState(user, records),
    summary: summarizeStudent({ cohortCode: user.cohort_code, ...records })
  };
}

async function canOpenActivity(env, user, activity) {
  if (user.role !== "student") return true;
  if (gradeFromCohort(user.cohort_code) !== activity.gradeId) return false;
  if (activity.sequence === 0) return true;
  const previous = getGradeActivities(activity.gradeId)[activity.sequence - 1];
  const completed = await env.DB.prepare(
    "SELECT completed_at FROM activity_progress WHERE user_id = ? AND activity_id = ?"
  ).bind(user.id, previous.id).first();
  return Boolean(completed?.completed_at);
}

async function previousStepsSolved(env, userId, activity, step) {
  if (step.sequence === 0) return true;
  const previousIds = activity.steps.slice(0, step.sequence).map((candidate) => candidate.id);
  const placeholders = previousIds.map(() => "?").join(",");
  const row = await env.DB.prepare(`
    SELECT COUNT(*) AS count FROM step_results
    WHERE user_id = ? AND activity_id = ? AND solved = 1 AND step_id IN (${placeholders})
  `).bind(userId, activity.id, ...previousIds).first();
  return Number(row?.count || 0) === previousIds.length;
}

async function recordAnswer(env, user, activity, step, answer) {
  const correct = validateAnswer(step, answer);
  const compact = compactAnswer(step, answer);
  const serialized = JSON.stringify(compact).slice(0, 4000);
  const now = new Date().toISOString();
  await env.DB.prepare(`
    INSERT INTO activity_progress (user_id, activity_id, grade_code, started_at, completed_at, content_version)
    VALUES (?, ?, ?, ?, NULL, ?)
    ON CONFLICT(user_id, activity_id) DO NOTHING
  `).bind(user.id, activity.id, user.cohort_code || activity.gradeId.toUpperCase(), now, CONTENT_VERSION).run();

  await env.DB.prepare(`
    INSERT INTO step_results (
      user_id, activity_id, step_id, competency_id,
      first_answer_json, last_answer_json, first_correct, solved,
      attempt_count, first_answered_at, solved_at, updated_at, content_version
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)
    ON CONFLICT(user_id, activity_id, step_id) DO UPDATE SET
      last_answer_json = excluded.last_answer_json,
      solved = CASE WHEN step_results.solved = 1 OR excluded.solved = 1 THEN 1 ELSE 0 END,
      attempt_count = step_results.attempt_count + 1,
      solved_at = COALESCE(step_results.solved_at, excluded.solved_at),
      updated_at = excluded.updated_at
  `).bind(
    user.id, activity.id, step.id, step.competencyId,
    serialized, serialized, correct ? 1 : 0, correct ? 1 : 0,
    now, correct ? now : null, now, CONTENT_VERSION
  ).run();

  const result = await env.DB.prepare(`
    SELECT attempt_count, solved FROM step_results WHERE user_id = ? AND activity_id = ? AND step_id = ?
  `).bind(user.id, activity.id, step.id).first();

  let activityCompleted = false;
  let routeCompleted = false;
  let verificationCode = null;

  if (correct) {
    const solvedRow = await env.DB.prepare(`
      SELECT COUNT(*) AS count FROM step_results WHERE user_id = ? AND activity_id = ? AND solved = 1
    `).bind(user.id, activity.id).first();
    activityCompleted = Number(solvedRow?.count || 0) === activity.steps.length;

    if (activityCompleted) {
      await env.DB.prepare(`
        UPDATE activity_progress SET completed_at = COALESCE(completed_at, ?) WHERE user_id = ? AND activity_id = ?
      `).bind(now, user.id, activity.id).run();

      const completionCount = await env.DB.prepare(`
        SELECT COUNT(*) AS count FROM activity_progress WHERE user_id = ? AND grade_code = ? AND completed_at IS NOT NULL
      `).bind(user.id, user.cohort_code).first();
      routeCompleted = Number(completionCount?.count || 0) === totalRouteActivities(activity.gradeId);

      if (routeCompleted) {
        const existing = await env.DB.prepare(`
          SELECT verification_code FROM route_completions WHERE user_id = ? AND grade_code = ?
        `).bind(user.id, user.cohort_code).first();
        verificationCode = existing?.verification_code || `${user.cohort_code}-${new Date().getUTCFullYear()}-${randomToken(5).toUpperCase()}`;
        await env.DB.prepare(`
          INSERT INTO route_completions (user_id, grade_code, completed_at, verification_code, content_version)
          VALUES (?, ?, ?, ?, ?)
          ON CONFLICT(user_id, grade_code) DO NOTHING
        `).bind(user.id, user.cohort_code, now, verificationCode, CONTENT_VERSION).run();
      }
    }
  }

  return {
    correct,
    attemptCount: Number(result?.attempt_count || 1),
    activityCompleted,
    routeCompleted,
    verificationCode,
    explanation: correct ? step.explanation : null
  };
}

async function handleAuthCsrf(request) {
  const token = randomToken(24);
  return json({ ok: true, csrf: token }, 200, {
    "Set-Cookie": cookie("hd_csrf", token, request, { httpOnly: false, maxAge: 600, sameSite: "Strict" })
  });
}

function redirect(location, headers = {}) {
  return new Response(null, { status: 302, headers: { Location: location, "Cache-Control": "no-store", ...headers } });
}

async function rateLimitKey(value) {
  return sha256Hex(`hd-login-v1:${value}`);
}

async function consumeLoginLimit(env, request, email) {
  const now = new Date();
  const windowStart = new Date(now.getTime() - 15 * 60 * 1000).toISOString();
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const keys = await Promise.all([rateLimitKey(`account:${email}`), rateLimitKey(`origin:${ip}`)]);
  const limits = [10, 40];
  for (let index = 0; index < keys.length; index += 1) {
    const row = await env.DB.prepare("SELECT * FROM auth_rate_limits WHERE bucket_key = ?").bind(keys[index]).first();
    if (row?.blocked_until && row.blocked_until > now.toISOString()) return false;
    if (!row || row.window_started_at < windowStart) {
      await env.DB.prepare(`
        INSERT INTO auth_rate_limits (bucket_key, window_started_at, attempt_count, blocked_until)
        VALUES (?, ?, 1, NULL)
        ON CONFLICT(bucket_key) DO UPDATE SET window_started_at = excluded.window_started_at,
          attempt_count = 1, blocked_until = NULL
      `).bind(keys[index], now.toISOString()).run();
    } else {
      const attempts = Number(row.attempt_count || 0) + 1;
      const blockedUntil = attempts > limits[index] ? new Date(now.getTime() + 15 * 60 * 1000).toISOString() : null;
      await env.DB.prepare("UPDATE auth_rate_limits SET attempt_count = ?, blocked_until = ? WHERE bucket_key = ?")
        .bind(attempts, blockedUntil, keys[index]).run();
      if (blockedUntil) return false;
    }
  }
  return true;
}

async function registerFailedStudentLogin(env, user) {
  if (!user) return;
  const failed = Number(user.failed_login_count || 0) + 1;
  const lockedUntil = failed >= 5 ? new Date(Date.now() + 15 * 60 * 1000).toISOString() : null;
  await env.DB.prepare("UPDATE users SET failed_login_count = ?, locked_until = ?, updated_at = ? WHERE id = ?")
    .bind(lockedUntil ? 0 : failed, lockedUntil, new Date().toISOString(), user.id).run();
}

async function handleStudentLogin(request, env) {
  if (!validateCsrf(request)) return apiError("La solicitud de acceso no es válida.", 403, "csrf_failed");
  const body = await readJson(request, 20_000);
  const email = normalizeEmail(body.email);
  const key = normalizeAccessKey(body.accessKey);
  const generic = () => apiError("El correo o la clave de acceso no coinciden. Solicita apoyo al profesor.", 403, "invalid_credentials");
  if (!email || !key || !email.endsWith(`@${String(env.INSTITUTION_DOMAIN).toLowerCase()}`)) return generic();

  let human;
  try {
    human = await verifyTurnstile(request, env, body.turnstileToken);
  } catch (error) {
    console.error("Turnstile failed", error.message);
    return apiError("No fue posible realizar la comprobación de seguridad. Inténtalo nuevamente.", 503, "turnstile_unavailable");
  }
  if (!human) return apiError("Completa la comprobación de seguridad.", 403, "turnstile_failed");
  if (!(await consumeLoginLimit(env, request, email))) {
    return apiError("Demasiados intentos. Espera 15 minutos antes de volver a intentar.", 429, "login_rate_limited");
  }

  const user = await env.DB.prepare("SELECT * FROM users WHERE email = ? COLLATE NOCASE AND role = 'student'").bind(email).first();
  if (user?.locked_until && user.locked_until > new Date().toISOString()) {
    return apiError("La cuenta está temporalmente bloqueada. Espera 15 minutos o solicita una clave nueva.", 429, "account_locked");
  }
  const suppliedHash = await sha256Hex(key);
  const valid = user?.status === "active" && user.access_key_hash && constantTimeEqual(suppliedHash, user.access_key_hash);
  if (!valid) {
    await registerFailedStudentLogin(env, user);
    return generic();
  }

  const now = new Date().toISOString();
  await env.DB.prepare(`
    UPDATE users SET failed_login_count = 0, locked_until = NULL,
      access_key_last_used_at = ?, last_login_at = ?, updated_at = ? WHERE id = ?
  `).bind(now, now, now, user.id).run();
  await audit(env, user.id, "auth.student_login", "user", user.id);
  return json({ ok: true, user: publicUser({ ...user, access_key_last_used_at: now, last_login_at: now }) }, 200, {
    "Set-Cookie": await createSession(env, user, request)
  });
}

async function handleTeacherAccessStart(request, env) {
  if (isLocalRequest(request) && env.DEV_AUTH_ENABLED === "true") return redirect("/#inicio");
  try {
    const identity = await verifyCloudflareAccess(request, env);
    if (!teacherEmails(env).has(identity.email)) throw new Error("teacher_not_allowed");
    const user = await provisionTeacher(env, identity);
    await audit(env, user.id, "auth.teacher_login", "user", user.id);
    return redirect("/#docente", { "Set-Cookie": await createSession(env, user, request) });
  } catch (error) {
    console.error("Teacher Access failed", error.message);
    return apiError("Cloudflare Access no pudo verificar el permiso de profesor.", 403, "teacher_access_failed");
  }
}

async function handleDevLogin(request, env) {
  if (!isLocalRequest(request) || env.DEV_AUTH_ENABLED !== "true") return apiError("Acceso no disponible.", 404);
  if (!validateCsrf(request)) return apiError("La solicitud de acceso no es válida.", 403, "csrf_failed");
  const body = await readJson(request);
  const role = body.role === "teacher" ? "teacher" : "student";
  const group = role === "student" && ["HD1", "HD2", "HD3"].includes(body.group) ? body.group : null;
  const email = role === "teacher"
    ? "rodrigo.reyes@institutomigueldecervantes.com.mx"
    : `alumno.demo.${String(group || "HD1").toLowerCase()}@institutomigueldecervantes.com.mx`;
  const now = new Date().toISOString();
  const id = role === "teacher" ? "demo-teacher" : `demo-${group.toLowerCase()}`;
  await env.DB.prepare(`
    INSERT INTO users (id, google_sub, email, display_name, google_name, role, cohort_code, status, created_at, updated_at, last_login_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?, ?)
    ON CONFLICT(email) DO UPDATE SET role = excluded.role, cohort_code = excluded.cohort_code,
      display_name = excluded.display_name, status = 'active', updated_at = excluded.updated_at
  `).bind(id, `local-${id}`, email, role === "teacher" ? "Rodrigo Reyes" : `Alumno de prueba ${group}`, role === "teacher" ? "Rodrigo Reyes" : "Alumno de prueba", role, group, now, now, now).run();
  const user = await env.DB.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
  return json({ ok: true, user: publicUser(user) }, 200, { "Set-Cookie": await createSession(env, user, request) });
}

async function handleAnswer(request, env, user) {
  if (user.role !== "student") return apiError("Esta acción corresponde únicamente a alumnos.", 403, "student_required");
  if (!validateCsrf(request)) return apiError("La sesión de la página expiró. Recarga e inténtalo nuevamente.", 403, "csrf_failed");
  const body = await readJson(request);
  const activity = findActivity(body.activityId);
  const step = findStep(activity, body.stepId);
  if (!activity || !step) return apiError("La actividad o el desafío no existe.", 404, "content_not_found");
  if (!(await canOpenActivity(env, user, activity))) return apiError("Completa primero la actividad anterior.", 403, "activity_locked");
  if (!(await previousStepsSolved(env, user.id, activity, step))) return apiError("Completa primero el desafío anterior.", 409, "step_locked");
  return json({ ok: true, ...(await recordAnswer(env, user, activity, step, body.answer)) });
}

async function handleHint(request, env, user) {
  if (user.role !== "student") return apiError("Esta acción corresponde únicamente a alumnos.", 403, "student_required");
  if (!validateCsrf(request)) return apiError("La sesión de la página expiró.", 403, "csrf_failed");
  const body = await readJson(request);
  const activity = findActivity(body.activityId);
  const step = findStep(activity, body.stepId);
  if (!activity || !step || !(await canOpenActivity(env, user, activity))) return apiError("Actividad no disponible.", 403);
  const now = new Date().toISOString();
  await env.DB.prepare(`
    INSERT INTO hint_usage (user_id, activity_id, step_id, hints_used, updated_at)
    VALUES (?, ?, ?, 1, ?)
    ON CONFLICT(user_id, activity_id, step_id) DO UPDATE SET
      hints_used = MIN(hint_usage.hints_used + 1, ?), updated_at = excluded.updated_at
  `).bind(user.id, activity.id, step.id, now, Math.max(1, Number(body.maxHints || 1))).run();
  return json({ ok: true });
}

async function handleDriveConfirmation(request, env, user) {
  if (user.role !== "student") return apiError("Esta acción corresponde únicamente a alumnos.", 403, "student_required");
  if (!validateCsrf(request)) return apiError("La sesión de la página expiró.", 403, "csrf_failed");
  const now = new Date().toISOString();
  await env.DB.prepare("UPDATE users SET drive_folder_confirmed_at = ?, updated_at = ? WHERE id = ?")
    .bind(now, now, user.id).run();
  await audit(env, user.id, "drive.folder_confirmed", "user", user.id);
  return json({ ok: true, confirmedAt: now });
}

async function handleRosterImport(request, env, teacher) {
  if (!validateCsrf(request)) return apiError("La sesión de la página expiró.", 403, "csrf_failed");
  const body = await readJson(request, 150_000);
  let validation;
  try {
    validation = validateRosterCsv(body.csv, env.INSTITUTION_DOMAIN);
  } catch (error) {
    if (error.message === "missing_csv_headers") {
      return apiError("El CSV debe incluir nombre_completo, correo y grupo.", 400, "missing_csv_headers");
    }
    throw error;
  }
  const accepted = validation.accepted.filter((row) => !teacherEmails(env).has(row.email));
  const rejected = [...validation.rejected];
  for (const row of validation.accepted) {
    if (teacherEmails(env).has(row.email)) rejected.push({ row: "—", reason: `${row.email} está reservado como profesor.` });
  }
  const now = new Date().toISOString();
  const credentials = [];
  for (const row of accepted) {
    const existing = await env.DB.prepare("SELECT id, access_key_hash, access_key_version FROM users WHERE email = ? COLLATE NOCASE")
      .bind(row.email).first();
    let accessKey = null;
    let accessHash = existing?.access_key_hash || null;
    if (!accessHash) {
      accessKey = generateAccessKey(row.group);
      accessHash = await sha256Hex(normalizeAccessKey(accessKey));
      credentials.push({ name: row.name, email: row.email, group: row.group, accessKey });
    }
    if (existing) {
      await env.DB.prepare(`
        UPDATE users SET display_name = ?, role = 'student', cohort_code = ?, status = 'active',
          access_key_hash = ?, access_key_version = ?, access_key_issued_at = COALESCE(access_key_issued_at, ?),
          failed_login_count = 0, locked_until = NULL, updated_at = ? WHERE id = ?
      `).bind(row.name, row.group, accessHash, Number(existing.access_key_version || 0) + (accessKey ? 1 : 0), now, now, existing.id).run();
    } else {
      await env.DB.prepare(`
        INSERT INTO users (
          id, email, display_name, role, cohort_code, status, created_at, updated_at,
          access_key_hash, access_key_version, access_key_issued_at
        ) VALUES (?, ?, ?, 'student', ?, 'active', ?, ?, ?, 1, ?)
      `).bind(crypto.randomUUID(), row.email, row.name, row.group, now, now, accessHash, now).run();
    }
  }
  const importId = crypto.randomUUID();
  await env.DB.prepare(`
    INSERT INTO roster_imports (id, imported_by, imported_at, filename, accepted_rows, rejected_rows)
    VALUES (?, ?, ?, ?, ?, ?)
  `).bind(importId, teacher.id, now, sanitizePlainText(body.filename, 120), accepted.length, rejected.length).run();
  await audit(env, teacher.id, "roster.import", "roster_import", importId, { accepted: accepted.length, rejected: rejected.length });
  return json({ ok: true, accepted: accepted.length, rejected, credentials });
}

async function handleAccessKeyReset(request, env, teacher, studentId) {
  if (!validateCsrf(request)) return apiError("La sesión de la página expiró.", 403, "csrf_failed");
  const student = await env.DB.prepare("SELECT * FROM users WHERE id = ? AND role = 'student'").bind(studentId).first();
  if (!student) return apiError("Alumno no encontrado.", 404, "student_not_found");
  const accessKey = generateAccessKey(student.cohort_code);
  const now = new Date().toISOString();
  await env.DB.prepare(`
    UPDATE users SET access_key_hash = ?, access_key_version = access_key_version + 1,
      access_key_issued_at = ?, failed_login_count = 0, locked_until = NULL, updated_at = ? WHERE id = ?
  `).bind(await sha256Hex(normalizeAccessKey(accessKey)), now, now, student.id).run();
  await deleteUserSessions(env, student.id);
  await audit(env, teacher.id, "teacher.access_key_reset", "user", student.id);
  return json({ ok: true, credential: { name: student.display_name, email: student.email, group: student.cohort_code, accessKey } });
}

async function handleStudentStatus(request, env, teacher, studentId) {
  if (!validateCsrf(request)) return apiError("La sesión de la página expiró.", 403, "csrf_failed");
  const body = await readJson(request, 2_000);
  const status = body.status === "active" ? "active" : body.status === "disabled" ? "disabled" : null;
  if (!status) return apiError("Estado no válido.", 400, "invalid_status");
  const student = await env.DB.prepare("SELECT * FROM users WHERE id = ? AND role = 'student'").bind(studentId).first();
  if (!student) return apiError("Alumno no encontrado.", 404, "student_not_found");
  await env.DB.prepare("UPDATE users SET status = ?, failed_login_count = 0, locked_until = NULL, updated_at = ? WHERE id = ?")
    .bind(status, new Date().toISOString(), student.id).run();
  if (status === "disabled") await deleteUserSessions(env, student.id);
  await audit(env, teacher.id, `teacher.student_${status}`, "user", student.id);
  return json({ ok: true, status });
}

async function teacherOverview(env, groupFilter) {
  const group = ["HD1", "HD2", "HD3"].includes(groupFilter) ? groupFilter : null;
  const usersResponse = group
    ? await env.DB.prepare("SELECT * FROM users WHERE role = 'student' AND cohort_code = ? ORDER BY status, display_name").bind(group).all()
    : await env.DB.prepare("SELECT * FROM users WHERE role = 'student' ORDER BY cohort_code, status, display_name").all();
  const users = usersResponse.results || [];
  if (!users.length) return [];

  // Una consulta por tabla, no una serie por alumno. Esto mantiene el
  // dashboard por debajo de los límites del plan gratuito de Workers.
  const ids = users.map((user) => user.id);
  const placeholders = ids.map(() => "?").join(",");
  const [resultsResponse, activitiesResponse, hintsResponse, completionsResponse] = await Promise.all([
    env.DB.prepare(`SELECT * FROM step_results WHERE user_id IN (${placeholders})`).bind(...ids).all(),
    env.DB.prepare(`SELECT * FROM activity_progress WHERE user_id IN (${placeholders})`).bind(...ids).all(),
    env.DB.prepare(`SELECT * FROM hint_usage WHERE user_id IN (${placeholders})`).bind(...ids).all(),
    env.DB.prepare(`SELECT * FROM route_completions WHERE user_id IN (${placeholders})`).bind(...ids).all()
  ]);
  const byUser = (rows, id) => (rows || []).filter((row) => row.user_id === id);

  return users.map((user) => ({
    user: publicUser(user),
    summary: summarizeStudent({
      cohortCode: user.cohort_code,
      results: byUser(resultsResponse.results, user.id),
      activities: byUser(activitiesResponse.results, user.id),
      hints: byUser(hintsResponse.results, user.id),
      routeCompletion: (completionsResponse.results || []).find((row) => row.user_id === user.id) || null
    })
  }));
}

async function handleTeacherStudent(env, teacher, studentId) {
  const student = await env.DB.prepare("SELECT * FROM users WHERE id = ? AND role = 'student'").bind(studentId).first();
  if (!student) return apiError("Alumno no encontrado.", 404);
  const records = await loadStudentRecords(env, student.id, student.cohort_code);
  await audit(env, teacher.id, "teacher.student_view", "user", student.id);
  const safeResults = records.results.map((row) => ({
    activityId: row.activity_id,
    stepId: row.step_id,
    competencyId: row.competency_id,
    firstCorrect: Boolean(row.first_correct),
    solved: Boolean(row.solved),
    attempts: Number(row.attempt_count || 0),
    firstAnsweredAt: row.first_answered_at,
    solvedAt: row.solved_at
  }));
  return json({ ok: true, student: publicUser(student), summary: summarizeStudent({ cohortCode: student.cohort_code, ...records }), results: safeResults });
}

async function handleTeacherExport(env, teacher, group) {
  const students = await teacherOverview(env, group);
  const header = ["grupo", "nombre", "correo", "avance_actividades", "eficacia_inicial", "nivel", "intentos_promedio", "pistas", "ruta_finalizada", "codigo"];
  const rows = students.map(({ user, summary }) => [
    user.group, user.name, user.email, `${summary.completedActivities}/${totalRouteActivities(user.group.toLowerCase())}`,
    summary.efficacy, summary.level, summary.averageAttempts, summary.hintsUsed,
    summary.routeCompleted ? "Sí" : "No", summary.verificationCode || ""
  ]);
  const csv = [header, ...rows].map((row) => row.map(csvEscape).join(",")).join("\r\n");
  await audit(env, teacher.id, "teacher.export", "cohort", group || "all", { count: students.length });
  return new Response(`\uFEFF${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="hd-workspace-${group || "todos"}.csv"`,
      "Cache-Control": "no-store, private",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

async function handleApi(request, env) {
  const url = new URL(request.url);
  const method = request.method.toUpperCase();

  if (url.pathname === "/api/config" && method === "GET") {
    return json({
      institutionName: env.INSTITUTION_NAME,
      institutionDomain: env.INSTITUTION_DOMAIN,
      turnstileSiteKey: env.TURNSTILE_SITE_KEY || null,
      teacherAccessConfigured: Boolean(env.ACCESS_TEAM_DOMAIN && env.ACCESS_AUD && !env.ACCESS_AUD.startsWith("REEMPLAZAR")),
      devAuth: isLocalRequest(request) && env.DEV_AUTH_ENABLED === "true",
      contentVersion: CONTENT_VERSION
    });
  }
  if (url.pathname === "/api/auth/csrf" && method === "GET") return handleAuthCsrf(request);
  if (url.pathname === "/api/auth/access-key" && method === "POST") return handleStudentLogin(request, env);
  if (url.pathname === "/api/auth/teacher/start" && method === "GET") return handleTeacherAccessStart(request, env);
  if (url.pathname === "/api/auth/dev" && method === "POST") return handleDevLogin(request, env);

  const user = await requireAuthenticated(env, request);
  if (!user) return apiError("Necesitas iniciar sesión con tu correo y clave de acceso.", 401, "authentication_required");

  if (url.pathname === "/api/logout" && method === "POST") {
    if (!validateCsrf(request)) return apiError("La sesión de la página expiró.", 403, "csrf_failed");
    await deleteSession(env, request);
    return json({ ok: true }, 200, { "Set-Cookie": cookie("hd_session", "", request, { maxAge: 0 }) });
  }
  if (url.pathname === "/api/me" && method === "GET") return json({ ok: true, user: publicUser(user) });
  if (url.pathname === "/api/progress" && method === "GET") {
    if (user.role !== "student") return json({ ok: true, state: { completedActivities: [], activityStates: {}, lastActivity: null }, summary: null });
    return json({ ok: true, ...(await progressPayload(env, user)) });
  }
  if (url.pathname === "/api/attempts/answer" && method === "POST") return handleAnswer(request, env, user);
  if (url.pathname === "/api/attempts/hint" && method === "POST") return handleHint(request, env, user);
  if (url.pathname === "/api/drive/confirm" && method === "POST") return handleDriveConfirmation(request, env, user);
  if (url.pathname === "/api/report" && method === "GET") {
    if (user.role !== "student") return apiError("Este informe corresponde únicamente a alumnos.", 403, "student_required");
    return json({ ok: true, ...(await progressPayload(env, user)) });
  }

  if (url.pathname.startsWith("/api/teacher/")) {
    if (!requireRole(user, ["teacher", "admin"])) return apiError("No tienes permiso para consultar información de alumnos.", 403, "teacher_required");
    // Access debe seguir delante de cada consulta sensible, no sólo del inicio
    // de sesión. Esta validación también bloquea una ruta mal configurada.
    if (!isLocalRequest(request)) {
      try {
        const identity = await verifyCloudflareAccess(request, env);
        if (identity.email !== normalizeEmail(user.email) || !teacherEmails(env).has(identity.email)) throw new Error("teacher_identity_mismatch");
      } catch (error) {
        console.error("Teacher API Access failed", error.message);
        return apiError("Cloudflare Access no pudo confirmar esta consulta docente.", 403, "teacher_access_required");
      }
    }
    if (url.pathname === "/api/teacher/overview" && method === "GET") {
      return json({ ok: true, students: await teacherOverview(env, url.searchParams.get("group")) });
    }
    if (url.pathname === "/api/teacher/roster/import" && method === "POST") return handleRosterImport(request, env, user);
    if (url.pathname === "/api/teacher/roster/template.csv" && method === "GET") {
      return new Response("nombre_completo,correo,grupo\r\nAna Pérez López,ana.perez@institutomigueldecervantes.com.mx,HD1\r\n", {
        headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": "attachment; filename=plantilla-alumnos.csv", "Cache-Control": "no-store" }
      });
    }
    if (url.pathname === "/api/teacher/export.csv" && method === "GET") return handleTeacherExport(env, user, url.searchParams.get("group"));
    const resetMatch = url.pathname.match(/^\/api\/teacher\/students\/([^/]+)\/access-key\/reset$/u);
    if (resetMatch && method === "POST") return handleAccessKeyReset(request, env, user, decodeURIComponent(resetMatch[1]));
    const statusMatch = url.pathname.match(/^\/api\/teacher\/students\/([^/]+)\/status$/u);
    if (statusMatch && method === "POST") return handleStudentStatus(request, env, user, decodeURIComponent(statusMatch[1]));
    const studentMatch = url.pathname.match(/^\/api\/teacher\/students\/([^/]+)$/u);
    if (studentMatch && method === "GET") return handleTeacherStudent(env, user, decodeURIComponent(studentMatch[1]));
  }

  return apiError("Ruta de API no encontrada.", 404, "api_not_found");
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);
      if (url.pathname.startsWith("/api/")) {
        const response = await handleApi(request, env);
        return withSecurityHeaders(response, { api: true });
      }

      const assetResponse = await env.ASSETS.fetch(request);
      const response = withSecurityHeaders(assetResponse);
      response.headers.set("Content-Security-Policy", STATIC_CSP);
      if (url.protocol === "https:") response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
      return response;
    } catch (error) {
      // El detalle queda disponible en logs del Worker, pero nunca se envían
      // tokens, consultas o trazas internas al navegador.
      console.error("Request failed", error?.message || "unknown_error");
      const status = error?.message === "payload_too_large" ? 413 : 500;
      const message = status === 413 ? "La solicitud es demasiado grande." : "Ocurrió un problema inesperado. Inténtalo nuevamente.";
      return withSecurityHeaders(apiError(message, status, "server_error"), { api: true });
    }
  }
};
