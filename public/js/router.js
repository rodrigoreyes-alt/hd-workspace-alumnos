/* Navegación de alumnos: el grupo procede del padrón, nunca de un selector. */
window.HD = window.HD || {};

window.HD.router = {
  routes: ["inicio", "proyectos", "progreso", "final", "ayuda", "autoria", "docente", "actividad"],
  titles: { inicio: "Inicio", proyectos: "Actividades", progreso: "Mi diagnóstico", final: "Ruta finalizada", ayuda: "Ayuda", autoria: "Autoría", docente: "Dashboard del profesor", actividad: "Actividad" },

  init() {
    window.addEventListener("hashchange", () => this.render());
    if (window.HD.auth.isTeacher() && !window.location.hash) window.location.hash = "#docente";
    this.render();
  },

  current() {
    const value = window.location.hash.replace("#", "");
    if (value.startsWith("actividad/")) return { name: "actividad", activityId: value.split("/")[1] || "" };
    return { name: this.routes.includes(value) ? value : (window.HD.auth.isTeacher() ? "docente" : "inicio") };
  },

  render() {
    const route = this.current();
    const main = document.querySelector("#main-content");
    const heading = document.querySelector("#view-title");
    if (!main || !heading) return;
    if (route.name === "docente" && !window.HD.auth.isTeacher()) return this.go("inicio");
    if (route.name === "actividad" && window.HD.auth.isTeacher()) return this.go("docente");

    heading.textContent = this.titles[route.name];
    document.title = `${this.titles[route.name]} · HD Workspace`;
    main.innerHTML = this.view(route);

    if (route.name === "actividad") {
      const activity = this.findActivity(route.activityId);
      if (activity && this.canOpen(activity.id)) {
        heading.textContent = activity.title;
        window.HD.activityEngine.mount(main.querySelector("#activity-root"), activity);
      }
    }
    if (route.name === "inicio") this.bindDriveActions();
    if (route.name === "final") document.querySelector("[data-print-final]")?.addEventListener("click", () => window.print());
    if (route.name === "docente") window.HD.dashboard.mount(main.querySelector("#teacher-dashboard"));

    document.querySelectorAll("[data-route]").forEach((link) => {
      const active = (route.name === "actividad" ? "proyectos" : route.name) === link.dataset.route;
      link.classList.toggle("is-active", active);
      active ? link.setAttribute("aria-current", "page") : link.removeAttribute("aria-current");
    });
    window.HD.accessibility.focusMainContent();
  },

  go(route) { window.location.hash = `#${route}`; },
  grade() { return window.HD.auth.gradeId(); },
  view(route) {
    return ({ inicio: () => this.home(), proyectos: () => this.activities(), progreso: () => this.progress(), final: () => this.final(), ayuda: () => this.help(), autoria: () => this.authorship(), docente: () => '<div id="teacher-dashboard"></div>', actividad: () => this.activity(route.activityId) })[route.name]();
  },

  home() {
    const user = window.HD.auth.user;
    const folder = window.HD.auth.driveFolderName();
    const confirmed = user.driveFolderConfirmed;
    return `<section class="content-section" aria-labelledby="welcome-title">
      <article class="welcome-card"><div class="welcome-card__content"><p class="eyebrow light-eyebrow">${this.esc(user.group)}</p><h2 id="welcome-title">Hola, ${this.esc(user.name)}</h2><p>Completa tu diagnóstico paso a paso. Tus respuestas se guardan en tu perfil de HD Workspace, aunque cambies de computadora.</p><a class="button button--light" href="#proyectos">Ir a mis actividades →</a></div><div class="welcome-card__visual" aria-hidden="true"><div class="welcome-card__symbol">⌘</div></div></article>
      <article class="onboarding-card ${confirmed ? "onboarding-card--done" : ""}"><div class="onboarding-card__number">${confirmed ? "✓" : "1"}</div><div><p class="eyebrow">Preparación obligatoria</p><h2>Crea tu carpeta de Habilidades Digitales en Drive</h2><p>Todos tus archivos del ciclo deben salir de esta carpeta. Copia exactamente este nombre:</p><div class="folder-name"><code>${this.esc(folder)}</code><button class="button button--secondary" data-copy-folder type="button">Copiar nombre</button></div><ol class="steps-list"><li>Abre Google Drive con tu cuenta institucional.</li><li>Pulsa <strong>Nuevo → Nueva carpeta</strong>, pega el nombre y créala.</li><li>Vuelve aquí y confirma sólo cuando la carpeta exista.</li></ol><div class="inline-actions"><a class="button button--secondary" href="https://drive.google.com/drive/my-drive" target="_blank" rel="noopener noreferrer">Abrir mi Drive ↗</a><button class="button button--primary" data-confirm-drive type="button" ${confirmed ? "disabled" : ""}>${confirmed ? "Carpeta confirmada" : "Ya creé mi carpeta"}</button></div><p class="security-note">No compartas esta carpeta públicamente. Adjunta archivos únicamente en las tareas indicadas en Classroom.</p></div></article>
    </section>`;
  },

  activities() {
    const gradeId = this.grade();
    const grade = window.HD_DATA.grades[gradeId];
    const list = window.HD_DATA.prerequisites[gradeId] || [];
    const project = { hd1: "Del pasado al presente: la evolución de la computadora", hd2: "Música de la Naturaleza", hd3: "Mi primera página web profesional" }[gradeId];
    const items = list.map((activity, index) => {
      const available = index === 0 || window.HD.progress.isCompleted(list[index - 1].id);
      const completed = window.HD.progress.isCompleted(activity.id);
      return `<li class="path-item ${completed ? "path-item--completed" : ""} ${activity.isIntegrator ? "path-item--integrator" : ""}"><div class="path-item__number">${completed ? "✓" : this.esc(activity.number)}</div><div class="path-item__content"><div class="path-item__heading"><div><span class="status-pill ${available ? "" : "status-pill--locked"}">${activity.isIntegrator ? "Reto integrador · " : ""}${completed ? "Completada" : available ? "Disponible" : "Bloqueada"}</span><h3>${this.esc(activity.title)}</h3></div>${available || completed ? `<a class="button ${completed ? "button--secondary" : "button--primary"}" href="#actividad/${this.esc(activity.id)}">${completed ? "Repasar" : "Comenzar"}</a>` : '<span class="path-item__lock">🔒</span>'}</div><p>${this.esc(activity.shortDescription)}</p><small>${this.esc(activity.estimatedMinutes)} min · ${this.esc(activity.diagnoses)}</small></div></li>`;
    }).join("");
    return `<section class="content-section"><div><p class="eyebrow">${this.esc(grade.name)}</p><h2>Ruta diagnóstica</h2><p>Resuelve en orden. La siguiente actividad se desbloquea al completar la anterior.</p></div><ol class="learning-path">${items}</ol><article class="future-project"><span aria-hidden="true">◆</span><div><p class="eyebrow">Proyecto posterior</p><h3>${this.esc(project)}</h3><p>Se habilitará en la etapa correspondiente después del diagnóstico.</p></div></article></section>`;
  },

  progress() {
    const summary = window.HD.progress.getSummary(this.grade());
    const d = summary.diagnostic || {};
    const competencies = (d.competencies || []).map((item) => `<li><span>${this.esc(item.name)}</span><strong>${item.score}% · ${this.esc(item.level)}</strong></li>`).join("") || "<li>Aún no hay evidencia suficiente.</li>";
    return `<section class="content-section"><div><p class="eyebrow">Registro institucional</p><h2>Tu avance y punto de partida</h2><p>Este indicador usa tu primera respuesta de cada desafío, además de intentos y pistas. No es una calificación final.</p></div><div class="stats-grid"><article class="stat-card"><strong>${summary.percentage}%</strong><span>Ruta completada</span></article><article class="stat-card"><strong>${d.efficacy ?? 0}%</strong><span>Efectividad inicial</span></article><article class="stat-card"><strong>${this.esc(d.level || "Sin evidencia")}</strong><span>Nivel diagnóstico</span></article><article class="stat-card"><strong>${d.averageAttempts ?? 0}</strong><span>Intentos promedio</span></article></div><article class="card card--auto"><h3>Perfil por habilidad</h3><ul class="competency-list">${competencies}</ul></article><p class="security-note">Tus resultados sólo son visibles para ti y para las cuentas docentes autorizadas.</p></section>`;
  },

  final() {
    const d = window.HD.progress.diagnosticSummary || {};
    if (!d.routeCompleted) return `<section class="empty-state"><div class="empty-state__icon">🔒</div><h2>La ruta todavía no termina</h2><p>Completa todas las actividades y el reto integrador para generar tu evidencia final.</p><a class="button button--primary" href="#proyectos">Continuar mi ruta</a></section>`;
    return `<section class="completion-certificate"><img src="assets/branding/instituto-miguel-cervantes.png" alt="Instituto Miguel de Cervantes"><p class="eyebrow">Habilidades Digitales · ${this.esc(window.HD.auth.user.group)}</p><h2>¡Ruta diagnóstica completada!</h2><p class="certificate-name">${this.esc(window.HD.auth.user.name)}</p><p>Tu avance ya quedó registrado en tu cuenta institucional.</p><div class="verification-code"><span>Código de verificación</span><strong>${this.esc(d.verificationCode)}</strong></div><article class="screenshot-help"><h3>Toma una captura de esta pantalla</h3><p><strong>Windows:</strong> presiona <kbd>Windows</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>, marca esta tarjeta y guarda la imagen en tu carpeta de Drive.</p><p><strong>Chromebook:</strong> presiona <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Mostrar ventanas</kbd>, selecciona esta tarjeta y mueve el archivo a Drive.</p><p>Después adjunta la captura en la tarea indicada por tu profesor en Classroom.</p></article><div class="inline-actions no-print"><button class="button button--primary" data-print-final type="button">Imprimir o guardar como PDF</button><a class="button button--secondary" href="https://drive.google.com/drive/my-drive" target="_blank" rel="noopener noreferrer">Abrir Drive ↗</a></div></section>`;
  },

  help() {
    return `<section class="content-section"><div><p class="eyebrow">Guía rápida</p><h2>Ayuda para trabajar con seguridad</h2></div><div class="help-list"><details class="help-item" open><summary>¿Cómo inicio sesión?</summary><p>Escribe tu correo institucional y la clave exclusiva de HD Workspace que te entregó el profesor. Esa clave no es tu contraseña de Google.</p></details><details class="help-item"><summary>¿Qué pasa si cambio de computadora?</summary><p>Tu avance se recupera al entrar con el mismo correo y clave. Al terminar, cierra sesión, especialmente en equipos compartidos.</p></details><details class="help-item"><summary>¿Qué hago si pierdo mi clave?</summary><p>No intentes usar la clave de otra persona. Pide al profesor que genere una nueva; la anterior dejará de funcionar.</p></details><details class="help-item"><summary>¿Cómo preparo mi carpeta de Drive?</summary><p>En Inicio encontrarás el nombre exacto. Créala en Mi unidad y úsala para cada archivo de Habilidades Digitales.</p></details><details class="help-item"><summary>¿Cómo entrego la evidencia?</summary><p>Al finalizar se habilita una pantalla con instrucciones de captura para Windows y Chromebook. Guarda la captura en Drive y adjúntala en Classroom.</p></details><details class="help-item"><summary>¿Qué hago si alguien pide mi contraseña o código?</summary><p>No compartas la contraseña de Google, códigos temporales ni tu clave de HD Workspace. Cierra la página y avisa al profesor.</p></details></div></section>`;
  },

  authorship() {
    return `<section class="content-section"><article class="authorship-card"><img src="assets/branding/instituto-miguel-cervantes.png" alt="Instituto Miguel de Cervantes, Semper Maior"><div><p class="eyebrow">Planeación e implementación</p><h2>HD Workspace</h2><p><strong>Rodrigo Reyes Hernández</strong></p><p>Diseño pedagógico, planeación de actividades e implementación tecnológica para Habilidades Digitales.</p><p class="muted">Proyecto desarrollado para el Instituto Miguel de Cervantes.</p></div></article></section>`;
  },

  activity(id) {
    const activity = this.findActivity(id);
    if (!activity) return '<section class="empty-state"><h2>Actividad no encontrada</h2><a class="button button--primary" href="#proyectos">Volver</a></section>';
    if (!this.canOpen(id)) return '<section class="empty-state"><div class="empty-state__icon">🔒</div><h2>Actividad bloqueada</h2><p>Completa primero la actividad anterior.</p><a class="button button--primary" href="#proyectos">Volver</a></section>';
    return '<div id="activity-root"></div>';
  },

  async bindDriveActions() {
    document.querySelector("[data-copy-folder]")?.addEventListener("click", async () => { await navigator.clipboard.writeText(window.HD.auth.driveFolderName()); window.HD.notifications?.show?.("Nombre copiado."); });
    document.querySelector("[data-confirm-drive]")?.addEventListener("click", async (event) => {
      event.currentTarget.disabled = true;
      try { await window.HD.api.request("/api/drive/confirm", { method: "POST", body: {} }); window.HD.auth.user.driveFolderConfirmed = true; this.render(); }
      catch (error) { event.currentTarget.disabled = false; window.HD.notifications?.show?.(error.message); }
    });
  },

  findActivity(id) { return Object.values(window.HD_DATA.prerequisites || {}).flat().find((item) => item.id === id) || null; },
  canOpen(id) { const list = window.HD_DATA.prerequisites[this.grade()] || []; const index = list.findIndex((item) => item.id === id); return index >= 0 && (index === 0 || window.HD.progress.isCompleted(list[index - 1].id)); },
  esc(value) { const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }; return String(value ?? "").replace(/[&<>"']/g, (character) => map[character]); }
};
