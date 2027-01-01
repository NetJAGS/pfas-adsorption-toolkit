# PFAS Adsorption Toolkit

A lightweight, browser-based calculator for batch adsorption experiments. It converts residual concentration measurements into time-dependent adsorption capacity and removal efficiency.

## Features

- Input initial concentration, liquid volume and dry adsorbent mass.
- Paste time and concentration observations from a spreadsheet.
- Calculate adsorption capacity (mg/g) and removal (%).
- Plot capacity against time and export the calculated data as CSV.
- Run locally in a browser without installing dependencies or uploading experimental data.

## Run

Open `index.html` in a modern browser. Keep `core.js` in the same folder.

For a public demo, enable GitHub Pages for this repository from the main branch and root directory.

## Equations

```
qt = (C0 - Ct) * V / m
Removal (%) = 100 * (C0 - Ct) / C0
```

Use concentration in mg/L, volume in L, and dry adsorbent mass in g. The interface accepts mL and mg; their ratio is equivalent.

For instance, with synthetic data C0 = 100 mg/L, Ct = 50 mg/L, V = 60 mL, and m = 30 mg, qt = 100 mg/g and removal = 50%.

## Assumptions and limitations

This is a basic mass-balance calculator, not a kinetic model fitting package. It assumes constant liquid volume and known adsorbent mass, with aqueous concentration loss attributed to adsorption. Correct for volume changes and other loss mechanisms before applying it. Negative calculated capacity is preserved as a diagnostic. The example observations are synthetic; they are not published research results. Actual experimental data should be shared only with appropriate research permissions.

## Test

```bash
node --test tests/core.test.js
```

## Author

Joy Anjora Ginting — Environmental Engineering graduate student, National Chung Hsing University, Taiwan.

This project is an initial portfolio tool; the implementation was prepared with AI coding assistance. Review and adapt it before presenting it as your own technical work.
