/*
  ORDENAMIENTO ACCESIBLE
  Los botones Subir/Bajar reemplazan el arrastre obligatorio y funcionan con
  teclado, mouse o pantalla táctil.
*/
window.HD = window.HD || {};
window.HD.activityTypes = window.HD.activityTypes || {};

window.HD.activityTypes.sorting = {
  getInitialAnswer(step) {
    return [...step.initialOrder];
  },

  render(step, order, escapeHTML, isLocked = false) {
    const currentOrder = Array.isArray(order) ? order : this.getInitialAnswer(step);
    const itemMap = Object.fromEntries(step.items.map((item) => [item.id, item]));

    return `
      <ol class="sorting-list" aria-label="Orden actual">
        ${currentOrder.map((id, index) => {
          const item = itemMap[id];
          return `
            <li class="sorting-item">
              <span class="sorting-item__position">${index + 1}</span>
              <span class="sorting-item__label">${escapeHTML(item.label)}</span>
              <span class="sorting-item__controls">
                <button type="button" class="sort-button" data-action="sort-up" data-item-id="${escapeHTML(id)}"
                        aria-label="Subir ${escapeHTML(item.label)}" ${index === 0 || isLocked ? "disabled" : ""}>↑</button>
                <button type="button" class="sort-button" data-action="sort-down" data-item-id="${escapeHTML(id)}"
                        aria-label="Bajar ${escapeHTML(item.label)}" ${index === currentOrder.length - 1 || isLocked ? "disabled" : ""}>↓</button>
              </span>
              <input type="hidden" name="sort-order" value="${escapeHTML(id)}">
            </li>
          `;
        }).join("")}
      </ol>
    `;
  },

  readAnswer(form) {
    return new FormData(form).getAll("sort-order");
  },

  handleAction(action, itemId, answer) {
    const order = [...answer];
    const index = order.indexOf(itemId);
    const target = action === "sort-up" ? index - 1 : index + 1;

    if (index < 0 || target < 0 || target >= order.length) return order;
    [order[index], order[target]] = [order[target], order[index]];
    return order;
  },

  isComplete(answer, step) {
    return Array.isArray(answer) && answer.length === step.items.length;
  }
};
