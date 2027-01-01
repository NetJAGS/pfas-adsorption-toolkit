(function (global) {
  "use strict";
  function calculate(c0, volumeMl, massMg, rows) {
    for (const [value, label] of [[c0, "Initial concentration"], [volumeMl, "Volume"], [massMg, "Adsorbent mass"]]) {
      if (!Number.isFinite(value) || value <= 0) throw new Error(label + " must be a positive number.");
    }
    if (!Array.isArray(rows) || !rows.length) throw new Error("Enter at least one observation.");
    return rows.map(({ time, ct }) => {
      if (!Number.isFinite(time) || time < 0 || !Number.isFinite(ct) || ct < 0) {
        throw new Error("Time and concentration must be non-negative numbers.");
      }
      const delta = c0 - ct;
      const qt = delta * volumeMl / massMg;
      const removal = 100 * delta / c0;
      if (!Number.isFinite(qt) || !Number.isFinite(removal)) throw Error("Result exceeds numeric limits.");
      return { time, ct, qt, removal };
    }).sort((a, b) => a.time - b.time);
  }

  function parseRows(input) {
    const lines = input.trim().split(/\r?\n/).filter(line => line.trim());
    if (lines.length && /^time\s*[,;\t]/i.test(lines[0].trim())) lines.shift();
    return lines.map((line, i) => {
      const fields = line.trim().split(/[,;\t]/).map(s => s.trim());
      if (fields.length !== 2 || fields.some(s => !s || !Number.isFinite(Number(s)))) throw new Error("Row " + (i+1) + ": enter two numbers separated by commas, semicolons or tabs.");
      return { time: Number(fields[0]), ct: Number(fields[1]) };
    });
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { calculate, parseRows };
  else global.Adsorption = { calculate, parseRows };
})(typeof globalThis !== "undefined" ? globalThis : this);
