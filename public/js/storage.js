/*
  ALMACENAMIENTO LOCAL

  localStorage es una pequeña memoria que ofrece el navegador. En esta versión
  guarda únicamente preferencias visuales. El progreso oficial vive en D1.
*/
window.HD = window.HD || {};

window.HD.storage = {
  prefix: "hd-workspace-",

  /* Recupera un dato. Si no existe o está dañado, devuelve fallback. */
  get(key, fallback = null) {
    try {
      const savedValue = localStorage.getItem(this.prefix + key);
      return savedValue === null ? fallback : JSON.parse(savedValue);
    } catch (error) {
      console.warn("No fue posible leer el almacenamiento local:", error);
      return fallback;
    }
  },

  /* Guarda cualquier dato convirtiéndolo primero a texto JSON. */
  set(key, value) {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn("No fue posible guardar en el almacenamiento local:", error);
      return false;
    }
  }
};
