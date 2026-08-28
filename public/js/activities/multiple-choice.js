/*
  COMPONENTE DE OPCIÓN ÚNICA

  Presenta opciones como tarjetas seleccionables. Usa controles de formulario
  reales para que también pueda responderse con teclado o lector de pantalla.
*/
window.HD = window.HD || {};
window.HD.activityTypes = window.HD.activityTypes || {};

window.HD.activityTypes.singleChoice = {
  render(step, selectedAnswer, escapeHTML, isLocked = false) {
    const options = step.options.map((option) => {
      const value = escapeHTML(option.value);
      const isChecked = selectedAnswer === option.value;

      return `
        <label class="choice-card">
          <input type="radio" name="activity-answer" value="${value}"
                 ${isChecked ? "checked" : ""} ${isLocked ? "disabled" : ""}>
          <span class="choice-card__marker" aria-hidden="true"></span>
          <span>${escapeHTML(option.label)}</span>
        </label>
      `;
    }).join("");

    return `
      <fieldset class="choice-group">
        <legend class="sr-only">Elige una respuesta</legend>
        ${options}
      </fieldset>
    `;
  },

  readAnswer(form) {
    const formData = new FormData(form);
    return formData.get("activity-answer");
  },

  isComplete(answer) {
    return typeof answer === "string" && answer.length > 0;
  }
};

/* Variante con varias respuestas correctas. */
window.HD.activityTypes.multipleChoice = {
  render(step, selectedAnswers = [], escapeHTML, isLocked = false) {
    const selected = Array.isArray(selectedAnswers) ? selectedAnswers : [];
    const options = step.options.map((option) => `
      <label class="choice-card choice-card--checkbox">
        <input type="checkbox" name="activity-answer" value="${escapeHTML(option.value)}"
               ${selected.includes(option.value) ? "checked" : ""} ${isLocked ? "disabled" : ""}>
        <span class="choice-card__marker" aria-hidden="true"></span>
        <span>${escapeHTML(option.label)}</span>
      </label>
    `).join("");

    return `
      <fieldset class="choice-group">
        <legend class="choice-instruction">Selecciona todas las opciones correctas.</legend>
        ${options}
      </fieldset>
    `;
  },

  readAnswer(form) {
    return new FormData(form).getAll("activity-answer");
  },

  getInitialAnswer() {
    return [];
  },

  isComplete(answer) {
    return Array.isArray(answer) && answer.length > 0;
  }
};
