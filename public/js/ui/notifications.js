/* Pequeños mensajes temporales que no interrumpen el trabajo del alumno. */
window.HD = window.HD || {};

window.HD.notifications = {
  timeoutId: null,

  show(message) {
    const notification = document.querySelector("#notification");
    if (!notification) return;

    clearTimeout(this.timeoutId);
    notification.textContent = message;
    notification.hidden = false;

    this.timeoutId = setTimeout(() => {
      notification.hidden = true;
    }, 2600);
  }
};
