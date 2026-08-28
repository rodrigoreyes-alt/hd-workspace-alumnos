/* Cliente único para comunicarse con el Worker de manera consistente. */
window.HD = window.HD || {};

window.HD.api = {
  csrf: null,

  async ensureCsrf() {
    if (this.csrf) return this.csrf;
    const response = await fetch("/api/auth/csrf", { credentials: "same-origin", cache: "no-store" });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || "No fue posible preparar la sesión.");
    this.csrf = payload.csrf;
    return this.csrf;
  },

  async request(path, options = {}) {
    const method = String(options.method || "GET").toUpperCase();
    const headers = new Headers(options.headers || {});
    if (options.body !== undefined && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
    if (!["GET", "HEAD"].includes(method)) headers.set("X-HD-CSRF", await this.ensureCsrf());
    const response = await fetch(path, {
      method,
      headers,
      body: options.body === undefined ? undefined : typeof options.body === "string" ? options.body : JSON.stringify(options.body),
      credentials: "same-origin",
      cache: "no-store"
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(payload.message || "No fue posible completar la solicitud.");
      error.status = response.status;
      error.code = payload.error;
      throw error;
    }
    return payload;
  }
};
