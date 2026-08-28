/*
  MOTOR DE ACTIVIDADES

  Coordina cualquier actividad descrita con datos: dibuja el escenario,
  obtiene la respuesta del componente adecuado, valida, ofrece pistas y guarda
  el avance. No contiene respuestas específicas de una materia.
*/
window.HD = window.HD || {};

window.HD.activityEngine = {
  root: null,
  activity: null,
  state: null,
  selectedAnswer: null,
  feedbackState: null,
  visibleHintIndex: -1,

  mount(root, activity) {
    this.root = root;
    this.activity = activity;
    this.state = window.HD.progress.getActivityState(activity.id);
    this.state.answersByStep = this.state.answersByStep || {};
    this.state.optionOrderByStep = this.state.optionOrderByStep || {};
    this.state.currentStep = Math.min(this.state.currentStep, activity.steps.length - 1);
    this.selectedAnswer = null;
    this.feedbackState = null;
    this.visibleHintIndex = -1;

    this.root.addEventListener("input", (event) => this.handleFormInput(event));
    this.root.addEventListener("change", (event) => this.handleFormInput(event));
    this.root.addEventListener("submit", (event) => this.handleSubmit(event));
    this.root.addEventListener("click", (event) => this.handleClick(event));

    if (window.HD.progress.isCompleted(activity.id)) {
      this.renderCompletion();
      return;
    }

    this.renderStep();
  },

  getCurrentStep() {
    return this.activity.steps[this.state.currentStep];
  },

  getActivityType(step = this.getCurrentStep()) {
    const registryNames = {
      "single-choice": "singleChoice",
      "multiple-choice": "multipleChoice",
      sorting: "sorting",
      classification: "classification",
      "text-entry": "textEntry"
    };

    return window.HD.activityTypes[registryNames[step.type]];
  },

  /*
    El Worker asigna un orden estable a cada alumno. La alternativa local sólo
    sirve como respaldo visual si un contenido nuevo aún no tiene ese orden.
  */
  getPresentedStep(step) {
    if (!Array.isArray(step.options) || step.options.length < 2 || step.shuffleOptions === false) {
      return step;
    }

    this.state.optionOrderByStep = this.state.optionOrderByStep || {};
    const savedOrder = this.state.optionOrderByStep[step.id];
    const currentValues = step.options.map((option) => option.value);
    const savedOrderIsValid = Array.isArray(savedOrder) &&
      savedOrder.length === currentValues.length &&
      currentValues.every((value) => savedOrder.includes(value));

    const optionOrder = savedOrderIsValid
      ? savedOrder
      : this.createOptionOrder(step);

    if (!savedOrderIsValid) {
      this.state.optionOrderByStep[step.id] = optionOrder;
      window.HD.progress.saveActivityState(this.activity.id, this.state);
    }

    const optionByValue = new Map(step.options.map((option) => [option.value, option]));

    return {
      ...step,
      options: optionOrder.map((value) => optionByValue.get(value))
    };
  },

  /*
    Este respaldo no conoce respuestas correctas: esa información existe
    únicamente dentro del Worker.
  */
  createOptionOrder(step, randomSource = Math.random) {
    const originalOrder = step.options.map((option) => option.value);
    const shuffledOrder = [...originalOrder];

    for (let index = shuffledOrder.length - 1; index > 0; index -= 1) {
      const randomValue = Math.max(0, Math.min(0.999999999, Number(randomSource()) || 0));
      const targetIndex = Math.floor(randomValue * (index + 1));
      [shuffledOrder[index], shuffledOrder[targetIndex]] = [shuffledOrder[targetIndex], shuffledOrder[index]];
    }

    const stayedIdentical = shuffledOrder.every((value, index) => value === originalOrder[index]);

    if (stayedIdentical) {
      [shuffledOrder[0], shuffledOrder[1]] = [shuffledOrder[1], shuffledOrder[0]];
    }

    return shuffledOrder;
  },

  handleFormInput(event) {
    const form = event.target.closest("[data-activity-form]");
    if (!form || this.feedbackState?.type === "success") return;

    const step = this.getCurrentStep();
    const activityType = this.getActivityType(step);
    this.selectedAnswer = activityType.readAnswer(form);
    this.state.answersByStep[step.id] = this.cloneAnswer(this.selectedAnswer);
    this.feedbackState = null;
    window.HD.progress.saveActivityState(this.activity.id, this.state);

    this.root.querySelector(".activity-feedback--error")?.remove();

    const submitButton = this.root.querySelector("[data-action='check']");
    if (submitButton) {
      submitButton.disabled = !activityType.isComplete(this.selectedAnswer, step);
    }
  },

  async handleSubmit(event) {
    if (!event.target.matches("[data-activity-form]")) return;
    event.preventDefault();

    const step = this.getCurrentStep();
    const activityType = this.getActivityType(step);
    const answer = activityType.readAnswer(event.target);

    if (!activityType.isComplete(answer, step)) return;

    this.selectedAnswer = answer;
    this.state.answersByStep[step.id] = this.cloneAnswer(answer);

    const submitButton = event.target.querySelector("[data-action='check']");
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Comprobando…";
    }

    try {
      const result = await window.HD.api.request("/api/attempts/answer", {
        method: "POST",
        body: { activityId: this.activity.id, stepId: step.id, answer }
      });
      window.HD.progress.applyAnswerResult(this.activity.id, step.id, result);
      this.state = window.HD.progress.getActivityState(this.activity.id);

      if (result.correct) {
        this.feedbackState = {
          type: "success",
          message: window.HD.feedback.getCorrectMessage(this.isLastStep()),
          explanation: result.explanation
        };
      } else {
        const attemptCount = result.attemptCount || 1;
        this.visibleHintIndex = Math.min(attemptCount - 1, step.hints.length - 1);
        this.feedbackState = {
          type: "error",
          message: window.HD.feedback.getIncorrectMessage(attemptCount)
        };
      }

      this.renderStep();
    } catch (error) {
      this.feedbackState = { type: "error", message: error.message };
      this.renderStep();
    }
  },

  handleClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const action = button.dataset.action;

    if (action === "sort-up" || action === "sort-down") {
      this.reorderItem(action, button.dataset.itemId);
      return;
    }

    if (action === "next") this.goToNextStep();
    if (action === "hint") this.showNextHint();
    if (action === "review") this.restartForReview();
  },

  reorderItem(action, itemId) {
    if (this.feedbackState?.type === "success") return;

    const step = this.getCurrentStep();
    const activityType = this.getActivityType(step);
    this.selectedAnswer = activityType.handleAction(action, itemId, this.selectedAnswer);
    this.state.answersByStep[step.id] = this.cloneAnswer(this.selectedAnswer);
    this.feedbackState = null;
    window.HD.progress.saveActivityState(this.activity.id, this.state);
    this.renderStep();
  },

  goToNextStep() {
    if (!this.feedbackState || this.feedbackState.type !== "success") return;

    if (this.isLastStep()) {
      window.HD.progress.completeActivity(this.activity.id);
      this.renderCompletion();
      return;
    }

    this.state.currentStep += 1;
    this.selectedAnswer = null;
    this.feedbackState = null;
    this.visibleHintIndex = -1;
    window.HD.progress.saveActivityState(this.activity.id, this.state);
    this.renderStep();
  },

  async showNextHint() {
    const step = this.getCurrentStep();
    this.visibleHintIndex = Math.min(this.visibleHintIndex + 1, step.hints.length - 1);
    try {
      await window.HD.api.request("/api/attempts/hint", {
        method: "POST",
        body: { activityId: this.activity.id, stepId: step.id, maxHints: step.hints.length }
      });
    } catch (error) {
      window.HD.notifications?.show?.("La pista se mostró, pero no pudo registrarse todavía.");
    }
    this.renderStep();
  },

  restartForReview() {
    this.state.currentStep = 0;
    this.selectedAnswer = null;
    this.feedbackState = null;
    this.visibleHintIndex = -1;
    this.renderStep();
  },

  isLastStep() {
    return this.state.currentStep === this.activity.steps.length - 1;
  },

  renderStep() {
    const step = this.getCurrentStep();
    const presentedStep = this.getPresentedStep(step);
    const activityType = this.getActivityType(step);

    if (!activityType) {
      this.renderEngineError(step.type);
      return;
    }

    if (this.selectedAnswer === null) {
      const savedAnswer = this.state.answersByStep[step.id];
      this.selectedAnswer = savedAnswer !== undefined
        ? this.cloneAnswer(savedAnswer)
        : activityType.getInitialAnswer?.(step) ?? null;
    }

    const total = this.activity.steps.length;
    const current = this.state.currentStep + 1;
    const answerWasCorrect = this.feedbackState?.type === "success";
    const answerIsComplete = activityType.isComplete(this.selectedAnswer, step);
    const progressPercentage = Math.round((this.state.completedSteps.length / total) * 100);
    const activityLabel = this.activity.isIntegrator
      ? "Reto integrador"
      : `Prerrequisito ${this.activity.number}`;

    this.root.innerHTML = `
      <section class="activity" aria-labelledby="activity-title">
        <header class="activity__header">
          <div>
            <a class="back-link" href="#proyectos">← Volver a la ruta</a>
            <p class="eyebrow">${activityLabel}</p>
            <h2 id="activity-title">${this.escapeHTML(this.activity.title)}</h2>
          </div>
          <span class="activity__counter">Desafío ${current} de ${total}</span>
        </header>

        <div class="activity-progress">
          <div class="activity-progress__labels">
            <span>Tu recorrido</span><span>${progressPercentage}%</span>
          </div>
          <div class="progress-track" role="progressbar" aria-label="Progreso de la actividad"
               aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPercentage}">
            <div class="progress-track__fill" style="width: ${progressPercentage}%"></div>
          </div>
        </div>

        <div class="activity-stage">
          <div class="device-scene ${step.scene ? "device-scene--context" : ""}"
               role="region" aria-label="${this.escapeHTML(step.scene?.label || step.visualLabel || "Escenario del desafío")}">
            ${this.getSceneMarkup(step)}
          </div>

          <form class="activity-question" data-activity-form>
            <p class="activity-question__number">${this.escapeHTML(step.kicker || `Desafío ${current}`)}</p>
            <h3 tabindex="-1">${this.escapeHTML(step.prompt)}</h3>

            ${activityType.render(
              presentedStep,
              this.selectedAnswer,
              (value) => this.escapeHTML(value),
              answerWasCorrect
            )}

            ${this.getHintMarkup(step)}
            ${this.getFeedbackMarkup()}

            <div class="activity-actions">
              ${answerWasCorrect
                ? `<button class="button button--primary" type="button" data-action="next">
                    ${this.isLastStep() ? "Finalizar actividad" : "Continuar"} <span aria-hidden="true">→</span>
                  </button>`
                : `<button class="button button--primary" type="submit" data-action="check" ${answerIsComplete ? "" : "disabled"}>
                    Comprobar solución
                  </button>
                  <button class="button button--secondary" type="button" data-action="hint">Necesito una pista</button>`}
            </div>
          </form>
        </div>
      </section>
    `;

    if (this.feedbackState?.type === "error") {
      this.root.querySelector(".activity-question h3")?.focus();
    }
  },

  getHintMarkup(step) {
    if (this.visibleHintIndex < 0) return "";

    return `
      <aside class="activity-hint" aria-live="polite">
        <strong>Pista ${this.visibleHintIndex + 1}:</strong>
        ${this.escapeHTML(step.hints[this.visibleHintIndex])}
      </aside>
    `;
  },

  getFeedbackMarkup() {
    if (!this.feedbackState) return "";

    return `
      <div class="activity-feedback activity-feedback--${this.feedbackState.type}" role="status">
        <strong>${this.feedbackState.type === "success" ? "¡Solución correcta!" : "Revisa tu estrategia"}</strong>
        <span>${this.escapeHTML(this.feedbackState.message)}</span>
        ${this.feedbackState.explanation
          ? `<small>${this.escapeHTML(this.feedbackState.explanation)}</small>`
          : ""}
      </div>
    `;
  },

  renderCompletion() {
    const attempts = Object.values(this.state.attemptsByStep || {}).reduce((sum, value) => sum + value, 0);
    const title = this.activity.completionTitle || "¡Actividad completada!";
    const message = this.activity.completionMessage ||
      "Resolviste todos los desafíos. Tu avance quedó guardado en tu cuenta institucional.";

    this.root.innerHTML = `
      <section class="activity-completion" aria-labelledby="completion-title">
        <div class="activity-completion__badge" aria-hidden="true">${this.activity.isIntegrator ? "★" : "✓"}</div>
        <p class="eyebrow">${this.activity.isIntegrator ? "Reto superado" : "Actividad completada"}</p>
        <h2 id="completion-title">${this.escapeHTML(title)}</h2>
        <p>${this.escapeHTML(message)}</p>
        <div class="completion-summary">
          <span><strong>${this.activity.steps.length}</strong> desafíos resueltos</span>
          <span><strong>${attempts}</strong> intentos realizados</span>
        </div>
        <div class="activity-actions activity-actions--center">
          <a class="button button--primary" href="${this.activity.isIntegrator ? "#final" : "#proyectos"}">
            ${this.activity.isIntegrator ? "Ver mi pantalla final" : "Volver a mi ruta"}
          </a>
          <button class="button button--secondary" type="button" data-action="review">Repasar actividad</button>
        </div>
      </section>
    `;
  },

  renderEngineError(type) {
    this.root.innerHTML = `
      <section class="empty-state">
        <h2>No fue posible abrir este desafío</h2>
        <p>El tipo de actividad “${this.escapeHTML(type)}” todavía no está disponible.</p>
        <a class="button button--primary" href="#proyectos">Volver a mi ruta</a>
      </section>
    `;
  },

  getSceneMarkup(step) {
    if (!step.scene) return this.getVisualMarkup(step.visual);

    const sceneRenderers = {
      "file-browser": () => this.renderFileBrowser(step.scene),
      workflow: () => this.renderWorkflow(step.scene),
      message: () => this.renderMessage(step.scene),
      "search-results": () => this.renderSearchResults(step.scene),
      "data-table": () => this.renderDataTable(step.scene),
      pseudocode: () => this.renderPseudocode(step.scene),
      "web-page": () => this.renderWebPage(step.scene),
      wireframe: () => this.renderWireframe(step.scene),
      "ai-response": () => this.renderAIResponse(step.scene),
      "tool-grid": () => this.renderToolGrid(step.scene),
      mission: () => this.renderMission(step.scene)
    };

    return sceneRenderers[step.scene.type]?.() || this.renderMission(step.scene);
  },

  renderFileBrowser(scene) {
    const typeIcons = {
      folder: "📁", document: "▤", image: "▧", audio: "♪",
      presentation: "▦", pdf: "▥", unknown: "?"
    };

    return `
      <div class="window-simulation">
        <div class="window-simulation__bar"><span></span><span></span><span></span><strong>Archivos</strong></div>
        <nav class="file-breadcrumb" aria-label="Ubicación simulada">
          ${(scene.breadcrumb || ["Mi unidad"]).map((part) => `<span>${this.escapeHTML(part)}</span>`).join("")}
        </nav>
        <div class="file-list">
          ${(scene.items || []).map((item) => `
            <div class="file-row">
              <span class="file-row__icon" aria-hidden="true">${typeIcons[item.type] || typeIcons.unknown}</span>
              <span><strong>${this.escapeHTML(item.name)}</strong><small>${this.escapeHTML(item.meta || "")}</small></span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  },

  renderWorkflow(scene) {
    return `
      <div class="workflow-simulation">
        <strong>${this.escapeHTML(scene.title || "Registro de acciones")}</strong>
        <ol>
          ${(scene.items || []).map((item, index) => `
            <li class="${scene.flaggedIndex === index ? "is-flagged" : ""}">
              <span>${index + 1}</span>${this.escapeHTML(item)}
            </li>
          `).join("")}
        </ol>
      </div>
    `;
  },

  renderMessage(scene) {
    return `
      <div class="message-simulation">
        <div class="message-simulation__header">
          <span class="message-avatar" aria-hidden="true">${this.escapeHTML(scene.avatar || "?")}</span>
          <span><strong>${this.escapeHTML(scene.sender || "Mensaje")}</strong><small>${this.escapeHTML(scene.meta || "Ahora")}</small></span>
        </div>
        <p>${this.escapeHTML(scene.text || "")}</p>
        ${scene.link ? `<div class="suspicious-link">🔗 ${this.escapeHTML(scene.link)}</div>` : ""}
        ${scene.note ? `<small class="scene-note">${this.escapeHTML(scene.note)}</small>` : ""}
      </div>
    `;
  },

  renderSearchResults(scene) {
    return `
      <div class="search-simulation">
        <div class="search-box">⌕ ${this.escapeHTML(scene.query || "Búsqueda")}</div>
        <div class="search-results">
          ${(scene.results || []).map((result, index) => `
            <article class="search-result">
              <small>${index + 1}. ${this.escapeHTML(result.url)}</small>
              <strong>${this.escapeHTML(result.title)}</strong>
              <p>${this.escapeHTML(result.snippet)}</p>
              <span>${this.escapeHTML(result.author || "Sin autor")} · ${this.escapeHTML(result.date || "Sin fecha")}</span>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  },

  /* Tabla compacta para interpretar datos sin depender de una hoja externa. */
  renderDataTable(scene) {
    return `
      <div class="data-simulation">
        <div class="simulation-title"><span aria-hidden="true">▦</span><strong>${this.escapeHTML(scene.title || "Tabla de datos")}</strong></div>
        <div class="data-table-scroll">
          <table>
            <caption>${this.escapeHTML(scene.caption || scene.title || "Datos del desafío")}</caption>
            <thead><tr>${(scene.headers || []).map((header) => `<th scope="col">${this.escapeHTML(header)}</th>`).join("")}</tr></thead>
            <tbody>${(scene.rows || []).map((row, rowIndex) => `
              <tr class="${scene.flaggedRow === rowIndex ? "is-flagged" : ""}">
                ${row.map((cell, cellIndex) => cellIndex === 0
                  ? `<th scope="row">${this.escapeHTML(cell)}</th>`
                  : `<td>${this.escapeHTML(cell)}</td>`).join("")}
              </tr>`).join("")}</tbody>
          </table>
        </div>
        ${scene.note ? `<p class="scene-note">${this.escapeHTML(scene.note)}</p>` : ""}
      </div>`;
  },

  /* Pseudocódigo deliberadamente sencillo: evalúa lógica, no sintaxis. */
  renderPseudocode(scene) {
    return `
      <div class="code-simulation">
        <div class="simulation-title"><span aria-hidden="true">◇</span><strong>${this.escapeHTML(scene.title || "Algoritmo")}</strong></div>
        <ol>${(scene.lines || []).map((line, index) => `
          <li class="${scene.flaggedLine === index ? "is-flagged" : ""}"><code>${this.escapeHTML(line)}</code></li>
        `).join("")}</ol>
        ${scene.output ? `<p><strong>Resultado:</strong> ${this.escapeHTML(scene.output)}</p>` : ""}
      </div>`;
  },

  /* Miniatura semántica de una página para reconocer función y jerarquía. */
  renderWebPage(scene) {
    return `
      <div class="web-simulation">
        <div class="web-simulation__browser">● ● ● <span>${this.escapeHTML(scene.url || "escuela.example")}</span></div>
        <header><strong>${this.escapeHTML(scene.brand || "Sitio escolar")}</strong><nav>${(scene.nav || []).map((item) => `<span>${this.escapeHTML(item)}</span>`).join("")}</nav></header>
        <main>
          <p class="eyebrow">${this.escapeHTML(scene.eyebrow || "Información")}</p>
          <h3>${this.escapeHTML(scene.heading || "Título principal")}</h3>
          <p>${this.escapeHTML(scene.text || "Contenido principal de la página.")}</p>
          ${scene.button ? `<span class="web-simulation__button">${this.escapeHTML(scene.button)}</span>` : ""}
        </main>
        <footer>${this.escapeHTML(scene.footer || "Contacto · Aviso de privacidad")}</footer>
      </div>`;
  },

  /* Boceto de baja fidelidad: muestra estructura, no una página terminada. */
  renderWireframe(scene) {
    return `
      <div class="wireframe-simulation">
        <div class="simulation-title"><span aria-hidden="true">▤</span><strong>${this.escapeHTML(scene.title || "Boceto")}</strong></div>
        <div class="wireframe-block wireframe-block--header">${this.escapeHTML(scene.header || "Encabezado + navegación")}</div>
        <div class="wireframe-layout">
          ${(scene.blocks || []).map((block) => `<div class="wireframe-block ${block.wide ? "wireframe-block--wide" : ""}">${this.escapeHTML(block.label)}</div>`).join("")}
        </div>
        <div class="wireframe-block wireframe-block--footer">${this.escapeHTML(scene.footer || "Pie de página")}</div>
      </div>`;
  },

  renderAIResponse(scene) {
    return `
      <div class="ai-simulation">
        <div class="ai-simulation__prompt"><strong>Petición</strong><p>${this.escapeHTML(scene.prompt || "Haz esta tarea.")}</p></div>
        <div class="ai-simulation__response"><strong>Respuesta de IA</strong><p>${this.escapeHTML(scene.response || "Respuesta generada.")}</p>
          ${(scene.claims || []).length ? `<ul>${scene.claims.map((claim) => `<li>${this.escapeHTML(claim)}</li>`).join("")}</ul>` : ""}
        </div>
        ${scene.sourceNote ? `<small class="scene-note">${this.escapeHTML(scene.sourceNote)}</small>` : ""}
      </div>`;
  },

  renderToolGrid(scene) {
    return `
      <div class="tool-simulation">
        <div class="simulation-title"><span aria-hidden="true">⊞</span><strong>${this.escapeHTML(scene.title || "Herramientas disponibles")}</strong></div>
        <div class="tool-grid">${(scene.tools || []).map((tool) => `
          <article><span aria-hidden="true">${this.escapeHTML(tool.icon || "◆")}</span><strong>${this.escapeHTML(tool.name)}</strong><small>${this.escapeHTML(tool.use || "")}</small></article>
        `).join("")}</div>
      </div>`;
  },

  renderMission(scene) {
    return `
      <div class="mission-card">
        <span class="mission-card__icon" aria-hidden="true">${this.escapeHTML(scene.icon || "◎")}</span>
        <p class="eyebrow">${this.escapeHTML(scene.eyebrow || "Misión")}</p>
        <h3>${this.escapeHTML(scene.title || "Analiza la situación")}</h3>
        ${scene.text ? `<p>${this.escapeHTML(scene.text)}</p>` : ""}
        ${(scene.items || []).length ? `
          <ul>${scene.items.map((item) => `<li>${this.escapeHTML(item)}</li>`).join("")}</ul>
        ` : ""}
      </div>
    `;
  },

  escapeHTML(value) {
    const characters = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return String(value ?? "").replace(/[&<>"']/g, (character) => characters[character]);
  },

  cloneAnswer(answer) {
    if (answer === null || answer === undefined) return answer;
    return JSON.parse(JSON.stringify(answer));
  },

  /* Ilustraciones internas de la primera actividad. */
  getVisualMarkup(type) {
    const visuals = {
      monitor: `<svg viewBox="0 0 260 190" aria-hidden="true"><rect class="device-fill" x="35" y="20" width="190" height="120" rx="12"/><rect class="device-screen" x="48" y="34" width="164" height="91" rx="5"/><path class="device-line" d="M130 140v25M95 170h70"/></svg>`,
      keyboard: `<svg viewBox="0 0 280 170" aria-hidden="true"><path class="device-fill" d="M28 42h224l17 88H11z"/><g class="device-keys">${Array.from({ length: 30 }, (_, index) => `<rect x="${31 + (index % 10) * 22}" y="${58 + Math.floor(index / 10) * 21}" width="15" height="12" rx="2"/>`).join("")}</g><rect class="device-screen" x="88" y="122" width="104" height="10" rx="4"/></svg>`,
      mouse: `<svg viewBox="0 0 240 190" aria-hidden="true"><path class="device-fill" d="M120 20c43 0 68 35 68 82v18c0 34-27 55-68 55s-68-21-68-55v-18c0-47 25-82 68-82z"/><path class="device-line" d="M120 21v57M53 99h134"/><rect class="device-screen" x="111" y="39" width="18" height="33" rx="9"/></svg>`,
      computer: `<svg viewBox="0 0 220 210" aria-hidden="true"><rect class="device-fill" x="54" y="12" width="112" height="186" rx="12"/><circle class="device-screen" cx="137" cy="42" r="8"/><rect class="device-screen" x="75" y="65" width="70" height="8" rx="4"/><rect class="device-screen" x="75" y="84" width="70" height="8" rx="4"/><circle class="device-line device-line--fill" cx="110" cy="150" r="25"/></svg>`,
      speakers: `<svg viewBox="0 0 280 190" aria-hidden="true"><g class="device-fill"><rect x="30" y="18" width="82" height="154" rx="12"/><rect x="168" y="18" width="82" height="154" rx="12"/></g><g class="device-screen"><circle cx="71" cy="73" r="22"/><circle cx="209" cy="73" r="22"/><circle cx="71" cy="131" r="29"/><circle cx="209" cy="131" r="29"/></g></svg>`,
      usb: `<svg viewBox="0 0 300 180" aria-hidden="true"><rect class="device-fill" x="22" y="59" width="136" height="67" rx="13"/><path class="device-screen" d="M158 73h57v39h-57z"/><rect class="device-line device-line--fill" x="177" y="81" width="8" height="12" rx="2"/><rect class="device-line device-line--fill" x="193" y="81" width="8" height="12" rx="2"/><rect class="device-fill" x="238" y="47" width="42" height="90" rx="8"/><rect class="device-screen" x="246" y="72" width="26" height="40" rx="3"/></svg>`
    };

    return visuals[type] || visuals.monitor;
  }
};
