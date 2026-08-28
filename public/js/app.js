/* Punto de entrada: autentica, recupera el progreso y finalmente abre la UI. */
window.HD = window.HD || {};

window.HD.app = {
  async init() {
    try {
      const user = await window.HD.auth.init();
      if (!user) return;
      await window.HD.progress.init();
      this.showApplication(user);
      this.restorePreferences();
      this.connectControls();
      window.HD.router.init();
    } catch (error) {
      const status = document.querySelector("#login-status");
      if (status) status.textContent = `No fue posible iniciar HD Workspace: ${error.message}`;
    }
  },

  showApplication(user) {
    document.querySelector("#login-screen").hidden = true;
    document.querySelector("#application").hidden = false;
    document.body.classList.add("is-authenticated");
    document.querySelector("#user-name").textContent = user.name;
    document.querySelector("#user-group").textContent = user.role === "student" ? user.group : "Profesor";
    document.querySelector("#user-initials").textContent = user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
    document.querySelector(".nav-link--teacher").hidden = !window.HD.auth.isTeacher();
    document.querySelectorAll('[data-route="inicio"], [data-route="proyectos"], [data-route="progreso"], [data-route="final"]').forEach((link) => {
      link.hidden = window.HD.auth.isTeacher();
    });
  },

  restorePreferences() {
    this.applyTheme(window.HD.storage.get("theme", "light"));
  },

  connectControls() {
    document.querySelector("#theme-button")?.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme || "light";
      const next = current === "dark" ? "light" : "dark";
      window.HD.storage.set("theme", next);
      this.applyTheme(next);
    });
    document.querySelector("#logout-button")?.addEventListener("click", () => window.HD.auth.logout());
  },

  applyTheme(theme) {
    const button = document.querySelector("#theme-button");
    const dark = theme === "dark";
    document.documentElement.dataset.theme = theme;
    if (button) {
      button.innerHTML = `<span aria-hidden="true">${dark ? "☀" : "☾"}</span>`;
      button.setAttribute("aria-label", dark ? "Activar tema claro" : "Activar tema oscuro");
    }
  }
};

document.addEventListener("DOMContentLoaded", () => window.HD.app.init());
