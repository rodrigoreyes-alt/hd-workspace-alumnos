/* Entrada de texto controlada para simular nombres de carpetas y archivos. */
window.HD = window.HD || {};
window.HD.activityTypes = window.HD.activityTypes || {};

window.HD.activityTypes.textEntry = {
  getInitialAnswer() {
    return "";
  },

  render(step, answer = "", escapeHTML, isLocked = false) {
    return `
      <label class="text-entry">
        <span>${escapeHTML(step.inputLabel)}</span>
        <input type="text" name="activity-text" value="${escapeHTML(answer)}"
               maxlength="${Number(step.maxLength || 60)}" autocomplete="off" spellcheck="false"
               placeholder="${escapeHTML(step.placeholder || "Escribe tu respuesta")}" ${isLocked ? "disabled" : ""}>
      </label>
      ${step.rule ? `<p class="input-rule"><strong>Regla:</strong> ${escapeHTML(step.rule)}</p>` : ""}
    `;
  },

  readAnswer(form) {
    return String(new FormData(form).get("activity-text") || "");
  },

  isComplete(answer) {
    return typeof answer === "string" && answer.trim().length > 0;
  }
};
