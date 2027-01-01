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

  function parseRows(text) {
    const rows = [];
    let headerSeen = false;
    const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
    text.split(/\r\n?|\n/).forEach((line, index) => {
      // Split before trimming so leading and trailing empty spreadsheet cells survive.
      if (/^ *$/.test(line)) return;
      const cells = line.split(/[\t,;]/).map(cell => cell.trim());
      if (!headerSeen && !rows.length && /^time$/i.test(cells[0]) && cells.length === 2 && cells[1] && !decimal.test(cells[1])) {
        headerSeen = true;
        return;
      }
      if (cells.length !== 2 || cells.some(cell => !decimal.test(cell) || !Number.isFinite(Number(cell)))) {
        throw Error('Row ' + (index + 1) + ': enter two numbers (time and concentration). Check empty or extra cells.');
      }
      const [time, ct] = cells.map(Number);
      if (time < 0 || ct < 0) throw Error('Row ' + (index + 1) + ': time and concentration must be non-negative.');
      rows.push({ time, ct });
    });
    return rows;
  }

  // Round only the display, never the exported values.
  function formatValue(value) {
    if (value === 0) return '0.00';
    if (Math.abs(value) < 0.0001) return value.toExponential(4);
    return String(Number(value.toPrecision(6)));
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { calculate, parseRows, formatValue };
  else global.Adsorption = { calculate, parseRows, formatValue };
})(typeof globalThis !== "undefined" ? globalThis : this);
