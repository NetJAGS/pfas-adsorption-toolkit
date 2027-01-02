# PFAS Adsorption Toolkit

For students and researchers reviewing a batch time series, a fall in concentration is only part of the calculation. Use the solution volume and dry adsorbent mass to express uptake per gram.

[![Live Demo for PFAS Adsorption Toolkit](docs/live-demo.svg)](https://netjags.github.io/pfas-adsorption-toolkit/) · [Source code](https://github.com/NetJAGS/pfas-adsorption-toolkit) · [Verification](#verification)

![Synthetic adsorption curve and removal results](docs/preview.png)

## Quick start

Open **Live Demo** or download the repository and open `index.html` in a browser. **Reset example** restores the synthetic data.

1. Enter the initial concentration in mg/L, solution volume in mL and dry adsorbent mass in mg.
2. Paste two columns: time in hours and residual concentration in mg/L. Separate the values with commas, tabs or semicolons. An optional `time,Ct` header is supported.
3. Select **Calculate adsorption**. The chart and table show observations in time order. The summary uses the last time point.

Use decimal points or scientific notation. Empty cells and extra columns trigger an error with the original line number.

## Method

The mass balance uses initial concentration C0 and residual concentration Ct in mg/L, volume V in L and dry mass m in g. The input ratio mL/mg is numerically equal to L/g. Capacity qt is expressed in mg/g.

```
qt = (C0 - Ct) * V / m
Removal (%) = 100 * (C0 - Ct) / C0
```

In the synthetic example, concentration falls from 100 to 50 mg/L over 48 hours. With 60 mL of solution and 30 mg of adsorbent, the estimated capacity is 100 mg/g and removal is 50%.

## Limits of interpretation

The calculation assumes constant liquid volume and adsorbent mass and attributes all solute loss to adsorption. Account for sampling losses, degradation and volume changes before interpreting results. Negative capacity means Ct exceeds C0 and warrants review. The tool does not fit kinetic models.

The table and summary show up to six significant digits. Nonzero values below 0.0001 in magnitude use scientific notation. CSV exports retain the underlying numeric values.

This calculator has not been validated for routine laboratory use.

## Data and export

Calculations run in your browser. The app does not upload inputs. **Export CSV** saves a local file containing observations and calculated results. Browser settings may override autocomplete preferences.

## Synthetic check

Use 100 mg/L initially, 60 mL of solution and 30 mg of dry adsorbent. Enter `48,50` for time in hours and residual concentration in mg/L. The concentration change gives 3 mg removed from solution. Dividing by 0.030 g yields **100 mg/g** at 48 h and **50% removal**. This balance assumes constant volume and attributes the change to adsorption.

## Verification

The application uses JavaScript, HTML and CSS.

[Automated tests](tests/core.test.js) cover mass balance, unit conversions and input validation.

Run the following command from the project folder with Node.js installed.

```sh
node --test tests/core.test.js
```

## Reproduce and cite

Record the Git commit, units, input values and calculation settings alongside your results. See [citation metadata](CITATION.cff) for the software author and repository.

For calculation issues, include a minimal synthetic input, expected result with units, actual output and browser version. For a proposed fix, include a regression test. Never post private measurements or credentials.

[MIT license](LICENSE)

[Joy Anjora Ginting](https://github.com/NetJAGS) · [Portfolio](https://netjags.github.io/) · Environmental lab tools
