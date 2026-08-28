/* Herramientas de accesibilidad utilizadas por toda la interfaz. */
window.HD = window.HD || {};

window.HD.accessibility = {
  /* Mueve el foco al contenido cuando se cambia de sección. */
  focusMainContent() {
    const mainContent = document.querySelector("#main-content");
    if (mainContent) {
      mainContent.focus({ preventScroll: true });
    }
  }
};
