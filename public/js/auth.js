/*
  ACCESO DEL PILOTO

  El alumno usa una clave exclusiva de HD Workspace. Esta pantalla jamás debe
  solicitar la contraseña de Google. El profesor entra mediante Cloudflare
  Access, que envía un código temporal a su correo autorizado.
*/
window.HD = window.HD || {};

window.HD.auth = {
  user: null,
  config: null,
  turnstileWidgetId: null,

  async init() {
    this.config = await window.HD.api.request("/api/config");
    try {
      const response = await window.HD.api.request("/api/me");
      this.user = response.user;
      return this.user;
    } catch (error) {
      if (error.status !== 401) console.warn("No fue posible comprobar la sesión:", error.message);
      await this.renderLogin();
      return null;
    }
  },

  async renderLogin() {
    const form = document.querySelector("#student-login-form");
    const status = document.querySelector("#login-status");
    const devLogin = document.querySelector("#dev-login");
    const teacherLink = document.querySelector("#teacher-login-link");
    form.addEventListener("submit", (event) => this.handleStudentLogin(event));

    if (this.config.devAuth) {
      devLogin.hidden = false;
      devLogin.addEventListener("click", (event) => this.handleDevLogin(event));
    }
    teacherLink.hidden = !this.config.teacherAccessConfigured || this.config.devAuth;

    if (this.config.turnstileSiteKey && !this.config.turnstileSiteKey.startsWith("REEMPLAZAR")) {
      try {
        await this.loadTurnstile();
        this.turnstileWidgetId = window.turnstile.render("#turnstile-widget", {
          sitekey: this.config.turnstileSiteKey,
          action: "student_login",
          theme: "auto",
          language: "es"
        });
      } catch {
        status.textContent = "No se pudo cargar la comprobación de seguridad. Recarga la página.";
        form.querySelector('button[type="submit"]').disabled = true;
        return;
      }
    }
    status.textContent = this.config.devAuth
      ? "Puedes usar una cuenta ficticia o probar una clave cargada en la base local."
      : "Escribe exactamente el correo y la clave que te entregó el profesor.";
  },

  loadTurnstile() {
    if (window.turnstile) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  },

  async handleStudentLogin(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    const status = document.querySelector("#login-status");
    const token = this.turnstileWidgetId === null ? null : window.turnstile.getResponse(this.turnstileWidgetId);
    button.disabled = true;
    status.textContent = "Comprobando tu acceso…";
    try {
      await window.HD.api.request("/api/auth/access-key", {
        method: "POST",
        body: {
          email: form.elements.email.value,
          accessKey: form.elements.accessKey.value,
          turnstileToken: token
        }
      });
      form.elements.accessKey.value = "";
      window.location.reload();
    } catch (error) {
      status.textContent = error.message;
      button.disabled = false;
      if (this.turnstileWidgetId !== null) window.turnstile.reset(this.turnstileWidgetId);
    }
  },

  async handleDevLogin(event) {
    const button = event.target.closest("[data-dev-login]");
    if (!button) return;
    button.disabled = true;
    try {
      await window.HD.api.request("/api/auth/dev", {
        method: "POST", body: { role: button.dataset.devLogin, group: button.dataset.group || null }
      });
      window.location.reload();
    } catch (error) {
      document.querySelector("#login-status").textContent = error.message;
      button.disabled = false;
    }
  },

  async logout() {
    await window.HD.api.request("/api/logout", { method: "POST", body: {} });
    window.location.hash = "#inicio";
    window.location.reload();
  },

  isTeacher() {
    return ["teacher", "admin"].includes(this.user?.role);
  },

  gradeId() {
    return this.user?.group?.toLowerCase() || "hd1";
  },

  driveFolderName() {
    if (!this.user?.group || !this.user?.name) return "";
    const grade = this.user.group.replace("HD", "");
    const normalizedName = this.user.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
    return `Habilidades_Digitales_${grade}_${normalizedName}`;
  }
};
