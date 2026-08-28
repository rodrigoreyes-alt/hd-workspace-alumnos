/* Dashboard protegido: nunca se muestra una fila sin autorización del Worker. */
window.HD = window.HD || {};

window.HD.dashboard = {
  root: null,
  group: "",
  generatedCredentials: [],

  async mount(root) {
    this.root = root;
    root.innerHTML = `
      <section class="content-section dashboard" aria-labelledby="dashboard-title">
        <div class="dashboard-heading"><div><p class="eyebrow">Acceso docente autorizado</p><h2 id="dashboard-title">Seguimiento del diagnóstico</h2><p>Consulta avance, efectividad inicial e indicadores de acompañamiento.</p></div>
          <div class="inline-actions"><a class="button button--secondary" data-export-link href="/api/teacher/export.csv">Descargar informe CSV</a><button class="button button--primary" data-open-import type="button">Cargar alumnos</button></div></div>
        <article class="roster-panel" data-import-panel hidden><h3>Importar padrón seguro</h3><p>El archivo debe tener las columnas <code>nombre_completo, correo, grupo</code>. Sólo se aceptan correos institucionales y grupos HD1, HD2 o HD3.</p><div class="inline-actions"><a class="text-link" href="/api/teacher/roster/template.csv">Descargar plantilla</a><input type="file" data-roster-file accept=".csv,text/csv"><button class="button button--primary" data-import-roster type="button">Validar e importar</button></div><div data-import-result role="status"></div></article>
        <div class="dashboard-filters"><label>Grupo <select data-group-filter><option value="">Todos</option><option>HD1</option><option>HD2</option><option>HD3</option></select></label><button class="button button--secondary" data-refresh type="button">Actualizar</button></div>
        <div class="stats-grid" data-dashboard-stats></div>
        <div class="table-wrap"><table class="dashboard-table"><thead><tr><th>Alumno</th><th>Grupo</th><th>Avance</th><th>Efectividad inicial</th><th>Nivel</th><th>Intentos</th><th>Acceso</th><th>Detalle</th></tr></thead><tbody data-student-rows></tbody></table></div>
        <section data-student-detail class="student-detail" hidden></section>
      </section>`;
    this.bind();
    await this.load();
  },

  bind() {
    this.root.querySelector("[data-group-filter]").addEventListener("change", async (event) => { this.group = event.target.value; await this.load(); });
    this.root.querySelector("[data-refresh]").addEventListener("click", () => this.load());
    this.root.querySelector("[data-open-import]").addEventListener("click", () => { const panel = this.root.querySelector("[data-import-panel]"); panel.hidden = !panel.hidden; });
    this.root.querySelector("[data-import-roster]").addEventListener("click", () => this.importRoster());
    this.root.querySelector("[data-student-rows]").addEventListener("click", (event) => { const button = event.target.closest("[data-student-id]"); if (button) this.loadStudent(button.dataset.studentId); });
    this.root.querySelector("[data-student-detail]").addEventListener("click", (event) => this.handleStudentAction(event));
  },

  async load() {
    const tbody = this.root.querySelector("[data-student-rows]");
    tbody.textContent = "";
    this.rowMessage(tbody, "Cargando información…");
    try {
      const query = this.group ? `?group=${encodeURIComponent(this.group)}` : "";
      const payload = await window.HD.api.request(`/api/teacher/overview${query}`);
      tbody.textContent = "";
      payload.students.forEach((item) => tbody.append(this.studentRow(item)));
      if (!payload.students.length) this.rowMessage(tbody, "No hay alumnos cargados en este grupo.");
      this.stats(payload.students);
      this.root.querySelector("[data-export-link]").href = `/api/teacher/export.csv${query}`;
    } catch (error) {
      tbody.textContent = "";
      this.rowMessage(tbody, error.message);
    }
  },

  studentRow({ user, summary }) {
    const row = document.createElement("tr");
    const access = user.status === "disabled" ? "Desactivado" : user.accessKeyConfigured ? "Listo" : "Sin clave";
    [user.name, user.group, `${summary.completedActivities} actividades`, `${summary.efficacy}%`, summary.level, String(summary.averageAttempts), access].forEach((value) => { const cell = document.createElement("td"); cell.textContent = value; row.append(cell); });
    const actionCell = document.createElement("td");
    const button = document.createElement("button");
    button.type = "button"; button.className = "text-button"; button.dataset.studentId = user.id; button.textContent = "Ver";
    actionCell.append(button); row.append(actionCell);
    return row;
  },

  rowMessage(tbody, message) {
    const row = document.createElement("tr"); const cell = document.createElement("td"); cell.colSpan = 8; cell.textContent = message; cell.className = "table-message"; row.append(cell); tbody.append(row);
  },

  stats(students) {
    const count = students.length;
    const completed = students.filter((item) => item.summary.routeCompleted).length;
    const withEvidence = students.filter((item) => item.summary.answered > 0);
    const efficacy = withEvidence.length ? Math.round(withEvidence.reduce((sum, item) => sum + item.summary.efficacy, 0) / withEvidence.length) : 0;
    const attention = students.filter((item) => item.summary.answered && item.summary.level === "Requiere acompañamiento").length;
    const values = [[count, "Alumnos"], [completed, "Rutas finalizadas"], [`${efficacy}%`, "Efectividad promedio"], [attention, "Requieren acompañamiento"]];
    const root = this.root.querySelector("[data-dashboard-stats]"); root.textContent = "";
    values.forEach(([value, label]) => { const article = document.createElement("article"); article.className = "stat-card"; const strong = document.createElement("strong"); strong.textContent = value; const span = document.createElement("span"); span.textContent = label; article.append(strong, span); root.append(article); });
  },

  async loadStudent(id) {
    const panel = this.root.querySelector("[data-student-detail]"); panel.hidden = false; panel.textContent = "Cargando detalle…";
    try {
      const payload = await window.HD.api.request(`/api/teacher/students/${encodeURIComponent(id)}`);
      panel.textContent = "";
      const heading = document.createElement("h3"); heading.textContent = payload.student.name;
      const meta = document.createElement("p"); meta.textContent = `${payload.student.group} · ${payload.student.email}`;
      const summary = document.createElement("p"); summary.textContent = `Efectividad inicial: ${payload.summary.efficacy}% · Nivel: ${payload.summary.level} · Intentos promedio: ${payload.summary.averageAttempts} · Pistas: ${payload.summary.hintsUsed}`;
      const access = document.createElement("p");
      access.textContent = `Acceso: ${payload.student.status === "disabled" ? "desactivado" : payload.student.accessKeyConfigured ? "clave configurada" : "sin clave"}. Último ingreso: ${this.formatDate(payload.student.lastLoginAt)}.`;
      const actions = document.createElement("div"); actions.className = "inline-actions";
      const reset = document.createElement("button"); reset.type = "button"; reset.className = "button button--secondary"; reset.dataset.resetAccess = payload.student.id; reset.textContent = "Generar clave nueva";
      const toggle = document.createElement("button"); toggle.type = "button"; toggle.className = "button button--secondary"; toggle.dataset.toggleStatus = payload.student.id; toggle.dataset.nextStatus = payload.student.status === "disabled" ? "active" : "disabled"; toggle.textContent = payload.student.status === "disabled" ? "Reactivar alumno" : "Desactivar alumno";
      actions.append(reset, toggle);
      const title = document.createElement("h4"); title.textContent = "Habilidades observadas";
      const list = document.createElement("ul"); list.className = "competency-list";
      (payload.summary.competencies || []).forEach((item) => { const li = document.createElement("li"); const name = document.createElement("span"); name.textContent = item.name; const value = document.createElement("strong"); value.textContent = `${item.score}% · ${item.level}`; li.append(name, value); list.append(li); });
      const resultTitle = document.createElement("h4"); resultTitle.textContent = "Resultado por desafío";
      const tableWrap = document.createElement("div"); tableWrap.className = "table-wrap";
      const table = document.createElement("table"); table.className = "dashboard-table dashboard-table--compact";
      const head = document.createElement("thead");
      const headRow = document.createElement("tr");
      ["Desafío", "Primera respuesta", "Estado", "Intentos"].forEach((label) => { const th = document.createElement("th"); th.textContent = label; headRow.append(th); });
      head.append(headRow);
      const body = document.createElement("tbody");
      (payload.results || []).forEach((result) => {
        const activity = window.HD.router.findActivity(result.activityId);
        const step = activity?.steps.find((item) => item.id === result.stepId);
        const row = document.createElement("tr");
        const values = [
          step?.prompt || result.stepId,
          result.firstCorrect ? "Correcta" : "Requirió revisión",
          result.solved ? "Resuelto" : "Pendiente",
          String(result.attempts)
        ];
        values.forEach((value) => { const cell = document.createElement("td"); cell.textContent = value; row.append(cell); });
        body.append(row);
      });
      table.append(head, body); tableWrap.append(table);
      panel.append(heading, meta, summary, access, actions, title, list, resultTitle, tableWrap);
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (error) { panel.textContent = error.message; }
  },

  async importRoster() {
    const file = this.root.querySelector("[data-roster-file]").files[0];
    const result = this.root.querySelector("[data-import-result]");
    if (!file) { result.textContent = "Selecciona primero un archivo CSV."; return; }
    if (file.size > 140000) { result.textContent = "El archivo excede el límite permitido."; return; }
    result.textContent = "Validando…";
    try {
      const payload = await window.HD.api.request("/api/teacher/roster/import", { method: "POST", body: { filename: file.name, csv: await file.text() } });
      this.generatedCredentials = payload.credentials || [];
      result.textContent = `${payload.accepted} alumnos importados. ${payload.rejected.length} filas rechazadas. ${this.generatedCredentials.length} claves nuevas generadas.`;
      if (this.generatedCredentials.length) {
        const warning = document.createElement("p"); warning.textContent = "Descarga ahora las claves: el servidor no conserva una copia legible y no podrá mostrarlas otra vez.";
        const download = document.createElement("button"); download.type = "button"; download.className = "button button--secondary"; download.textContent = "Descargar claves nuevas";
        download.addEventListener("click", () => this.downloadCredentials(this.generatedCredentials, "claves-hd-workspace.csv"));
        result.append(warning, download);
      }
      if (payload.rejected.length) {
        const list = document.createElement("ul");
        payload.rejected.slice(0, 20).forEach((item) => { const li = document.createElement("li"); li.textContent = `Fila ${item.row}: ${item.reason}`; list.append(li); });
        result.append(list);
      }
      await this.load();
    } catch (error) { result.textContent = error.message; }
  },

  formatDate(value) {
    if (!value) return "sin registro";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "sin registro" : date.toLocaleString("es-MX");
  },

  csvCell(value) {
    const original = String(value ?? "");
    const safe = /^[=+\-@]/u.test(original) ? `'${original}` : original;
    return /[",\r\n]/u.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
  },

  downloadCredentials(credentials, filename) {
    const rows = [["grupo", "nombre", "correo", "clave_hd_workspace"], ...credentials.map((item) => [item.group, item.name, item.email, item.accessKey])];
    const csv = `\uFEFF${rows.map((row) => row.map((value) => this.csvCell(value)).join(",")).join("\r\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = filename; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  async handleStudentAction(event) {
    const reset = event.target.closest("[data-reset-access]");
    const toggle = event.target.closest("[data-toggle-status]");
    if (!reset && !toggle) return;
    const button = reset || toggle;
    button.disabled = true;
    try {
      if (reset) {
        if (!window.confirm("La clave anterior dejará de funcionar y se cerrarán las sesiones del alumno. ¿Continuar?")) return;
        const payload = await window.HD.api.request(`/api/teacher/students/${encodeURIComponent(reset.dataset.resetAccess)}/access-key/reset`, { method: "POST", body: {} });
        this.downloadCredentials([payload.credential], `clave-${payload.credential.group}-${payload.credential.email.split("@")[0]}.csv`);
        window.alert("La clave nueva se descargó. Guárdala y entrégala de forma privada; no podrá consultarse otra vez.");
      } else {
        const action = toggle.dataset.nextStatus === "disabled" ? "desactivar" : "reactivar";
        if (!window.confirm(`¿Deseas ${action} a este alumno?`)) return;
        await window.HD.api.request(`/api/teacher/students/${encodeURIComponent(toggle.dataset.toggleStatus)}/status`, { method: "POST", body: { status: toggle.dataset.nextStatus } });
      }
      await this.load();
      this.root.querySelector("[data-student-detail]").hidden = true;
    } catch (error) {
      window.alert(error.message);
    } finally {
      button.disabled = false;
    }
  }
};
