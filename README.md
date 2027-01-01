# PFAS Adsorption Toolkit

Explore how residual PFAS concentration affects estimated adsorption capacity and removal in a constant-volume batch experiment. The calculator sorts observations by time and uses the last time point for the summary.

[![Live Demo for PFAS Adsorption Toolkit](docs/live-demo.svg)](https://netjags.github.io/pfas-adsorption-toolkit/)

![Synthetic adsorption curve and removal results](docs/preview.png)

In the synthetic example, the concentration falls from 100 to 50 mg/L over 48 hours. With 60 mL of solution and 30 mg of adsorbent, that corresponds to 100 mg/g of estimated uptake and 50% removal.

## Features

- Input initial concentration, liquid volume and dry adsorbent mass.
- Paste time and concentration observations from a spreadsheet.
- Calculate adsorption capacity (mg/g) and removal (%).
- Plot capacity against time and export the calculated data as CSV.
- Run locally in a browser without installing dependencies or uploading experimental data.

## Run

Select **Live Demo** above or open `index.html` locally in a modern browser. Keep `style.css`, `app.js` and `core.js` in the same folder. Select **Reset example** to restore the synthetic observations.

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

## Input and privacy

Use synthetic data with decimal points. Scientific notation is supported. Leave no empty spreadsheet cells or extra tab-separated columns. Error messages count lines from the start of the pasted text.

The table and summary show up to six significant digits, with scientific notation below 0.0001 in magnitude. CSV export uses the underlying numeric values.

The chart includes a text summary. The app calculates locally and does not upload inputs. Browser settings can override autocomplete preferences. Downloaded CSV files remain on your device until you remove them.
