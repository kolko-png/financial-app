const ns = "ledgerly:";
window.storage = {
  async get(key) {
    const raw = localStorage.getItem(ns + key);
    if (raw === null) throw new Error("not found");
    return { key, value: raw };
  },
  async set(key, value) {
    localStorage.setItem(ns + key, value);
    return { key, value };
  },
  async delete(key) {
    localStorage.removeItem(ns + key);
    return { key, deleted: true };
  },
  async list(prefix = "") {
    const keys = Object.keys(localStorage)
      .filter((k) => k.startsWith(ns + prefix))
      .map((k) => k.slice(ns.length));
    return { keys, prefix };
  },
};