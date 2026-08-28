/* Clasifica varios elementos mediante listas cerradas y fáciles de validar. */
window.HD = window.HD || {};
window.HD.activityTypes = window.HD.activityTypes || {};

window.HD.activityTypes.classification = {
  getInitialAnswer() {
    return {};
  },

  render(step, answers = {}, escapeHTML, isLocked = false) {
    return `
      <div class="classification-list">
        ${step.items.map((item) => `
          <label class="classification-item">
            <span class="classification-item__file">
              <span aria-hidden="true">${escapeHTML(item.icon || "▤")}</span>
              <strong>${escapeHTML(item.label)}</strong>
            </span>
            <select name="classify-${escapeHTML(item.id)}" data-classification-id="${escapeHTML(item.id)}"
                    aria-label="Clasificar ${escapeHTML(item.label)}" ${isLocked ? "disabled" : ""}>
              <option value="">Selecciona el tipo</option>
              ${step.categories.map((category) => `
                <option value="${escapeHTML(category.value)}" ${answers[item.id] === category.value ? "selected" : ""}>
                  ${escapeHTML(category.label)}
                </option>
              `).join("")}
            </select>
          </label>
        `).join("")}
      </div>
    `;
  },

  readAnswer(form) {
    const answers = {};
    form.querySelectorAll("[data-classification-id]").forEach((select) => {
      answers[select.dataset.classificationId] = select.value;
    });
    return answers;
  },

  isComplete(answer, step) {
    return step.items.every((item) => Boolean(answer?.[item.id]));
  }
};
