/* Saves "known" word ticks, spaced-repetition (SRS) schedules, Learn section review progress, and daily streak in the browser.
   Optional: the site works without this file (ticks then last for one visit). */
window.N1Store = {
  srs: {},
  learn: null,
  streak: { count: 0, lastDate: "", best: 0 },
  load() {
    try { JSON.parse(localStorage.getItem("n1m-known") || "[]").forEach((n) => this.known.add(typeof n === "number" ? "1-" + n : n)); } catch (e) {}
    try { const raw = JSON.parse(localStorage.getItem("n1m-srs") || "{}"); if (raw && typeof raw === "object") this.srs = raw; } catch (e) {}
    try { const lr = JSON.parse(localStorage.getItem("n1m-learn") || "null"); if (lr && typeof lr === "object") this.learn = lr; } catch (e) {}
    try { const sk = JSON.parse(localStorage.getItem("n1m-streak") || "null"); if (sk && typeof sk === "object") this.streak = Object.assign({ count: 0, lastDate: "", best: 0 }, sk); } catch (e) {}
  },
  save() {
    try { localStorage.setItem("n1m-known", JSON.stringify([...this.known])); } catch (e) {}
    try { localStorage.setItem("n1m-srs", JSON.stringify(this.srs)); } catch (e) {}
    try { if (this.learn) localStorage.setItem("n1m-learn", JSON.stringify(this.learn)); } catch (e) {}
    try { localStorage.setItem("n1m-streak", JSON.stringify(this.streak)); } catch (e) {}
  },
  exportData() {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      known: [...(this.known || [])],
      srs: this.srs || {},
      learn: this.learn || null,
      streak: this.streak || { count: 0, lastDate: "", best: 0 }
    };
  },
  importData(data) {
    if (!data || typeof data !== "object") return false;
    if (Array.isArray(data.known)) {
      this.known.clear();
      data.known.forEach((n) => this.known.add(typeof n === "number" ? "1-" + n : String(n)));
    }
    if (data.srs && typeof data.srs === "object") this.srs = data.srs;
    if (data.learn && typeof data.learn === "object") this.learn = data.learn;
    if (data.streak && typeof data.streak === "object") {
      this.streak = Object.assign({ count: 0, lastDate: "", best: 0 }, data.streak);
    }
    this.save();
    return true;
  }
};
