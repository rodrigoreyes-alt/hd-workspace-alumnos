/*
  RETROALIMENTACIÓN

  Los errores no descuentan puntos. El mensaje orienta y permite intentar de
  nuevo sin revelar inmediatamente la solución.
*/
window.HD = window.HD || {};

window.HD.feedback = {
  getIncorrectMessage(attemptNumber) {
    if (attemptNumber === 1) {
      return "Todavía no. Observa nuevamente la situación y prueba otra opción.";
    }

    return "Buen intento. Usa la pista y relaciona cada dispositivo con su función.";
  },

  getCorrectMessage(isLastStep) {
    return isLastStep
      ? "¡Muy bien! Completaste la última situación."
      : "¡Correcto! Ya puedes continuar con la siguiente situación.";
  }
};
