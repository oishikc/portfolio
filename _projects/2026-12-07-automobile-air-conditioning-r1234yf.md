---
layout: project
title: Automobile Air-Conditioning System — R-134a to R-1234yf Conversion
description: Swapping a car air conditioner from R-134a to R-1234yf at the same 6.50 kW of cooling — operating pressures, cycle states, performance, and what the hardware change means.
technologies:
  - Thermodynamics
  - Refrigeration
  - R-1234yf
featured: true
image: /assets/images/r1234yf-ph-diagram.svg
imagealt: "Pressure–enthalpy diagram for R-1234yf showing the saturation dome and the vapor-compression cycle through states 1, 2s, 2, 3, and 4"
permalink: /projects/automobile-air-conditioning-r1234yf/
---

## The conversion in brief

A car air-conditioning system that runs on R-134a today is being reworked to run on
R-1234yf, a refrigerant with a much lower global warming potential. Nothing about the job
changes: the system still has to deliver 6.50 kW of cooling, and the evaporator still sits
at 5 °C. What changes is what the refrigerant can do per kilogram — and that turns out to
matter more than the pressures.

The headline is a split one. The operating pressures barely move: the evaporator lands at
3.73 bar and the condenser at 13.02 bar, against 3.626 and 13.189 bar for R-134a. But
R-1234yf picks up only 96.67 kJ/kg in the evaporator, against 129.20 kJ/kg for R-134a, so
the loop has to circulate 33.7% more refrigerant to deliver the same cooling. The
compressor draws 10.6% more power, the COP falls 9.6% to 3.28, and the compressor needs
roughly 15% more displacement. Same duty, same temperatures — not a drop-in swap.

## The system

The loop is the standard four-part vapor-compression cycle, with the refrigerant travelling
1 → 2 → 3 → 4 → 1:

| Component | Process | Notes |
|---|---|---|
| Evaporator | 4 → 1 | Takes in heat, Q̇<sub>e</sub> = 6.50 kW |
| Compressor | 1 → 2 | Work in, η<sub>c</sub> = 0.75 |
| Condenser | 2 → 3 | Rejects heat, Q̇<sub>c</sub> = 8.48 kW |
| Expansion valve | 3 → 4 | Throttling, h<sub>4</sub> = h<sub>3</sub> |

The calculations rest on a handful of simplifications:

- The cycle runs at steady state.
- Pressure drops through the evaporator, condenser and connecting lines are neglected.
- The compressor takes in saturated vapor — no suction superheat.
- The condenser discharges saturated liquid — no subcooling.
- Throttling across the valve is isenthalpic, so h<sub>4</sub> = h<sub>3</sub>.
- The compressor is 75% efficient, isentropically.
- Changes in kinetic and potential energy are ignored.

## Fixed requirements

These are the same for both refrigerants, so any difference in the results comes from the
refrigerant rather than the duty. In a real car the condensing temperature would drift with
the weather and the airflow; pinning it at 50 °C here keeps the comparison clean.

| What stays the same | Value |
|---|---|
| Evaporator temperature | 5 °C |
| Condenser temperature | 50 °C |
| Cooling duty | 6.50 kW |
| Compressor efficiency | 0.75 |
| Superheat at compressor inlet | 0 K |
| Subcooling at condenser outlet | 0 K |
| Expansion valve | Isenthalpic |

## Operating pressures

Because 5 °C and 50 °C are both tabulated temperatures for R-1234yf, the saturation
pressures are read off the table as-is — 3.73 bar at the evaporator end, 13.02 bar at the
condenser end — with no interpolation in between.

- Evaporator pressure: P<sub>1</sub> = P<sub>4</sub> = **3.73 bar absolute**
- Condenser pressure: P<sub>2</sub> = P<sub>3</sub> = **13.02 bar absolute**

The pressure ratio follows from those two numbers:

r<sub>p</sub> = P<sub>2</sub> / P<sub>1</sub> = (13.02 bar) / (3.73 bar) = **3.49**

Against the R-134a baseline ratio of 3.64, that is a 4.1% drop — the evaporator pressure
climbs a little while the condenser pressure falls a little.

## Cycle states

Everything below comes from two rows of the R-1234yf saturation-temperature table,
rearranged so each property can be read across the two temperatures:

| Property | At 5 °C | At 50 °C |
|---|---|---|
| h<sub>f</sub> (kJ/kg) | 206.51 | 269.85 |
| h<sub>g</sub> (kJ/kg) | 366.52 | 391.98 |
| s<sub>f</sub> (kJ/(kg·K)) | 1.0234 | 1.2312 |
| s<sub>g</sub> (kJ/(kg·K)) | 1.5987 | 1.6092 |
| v<sub>g</sub> (m³/kg) | 0.048235 | – |

### State 1 — saturated vapor, compressor inlet

The compressor draws in saturated vapor at 5 °C, so state 1 simply takes the vapor values
from the 5 °C column:

h<sub>1</sub> = h<sub>g</sub> = 366.52 kJ/kg, s<sub>1</sub> = s<sub>g</sub> = 1.5987 kJ/(kg·K), v<sub>1</sub> = v<sub>g</sub> = 0.048235 m³/kg

### State 2 — actual compressor discharge

Compression is where the ideal and the real part company. Start with the isentropic
outlet, state 2s: it leaves at 13.02 bar carrying the same entropy it entered with,
s<sub>2s</sub> = s<sub>1</sub> = 1.5987 kJ/(kg·K). At 50 °C the saturated-vapor entropy is
s<sub>g</sub> = 1.6092 kJ/(kg·K) — higher than s<sub>2s</sub> — so 2s is still a mixture
under the dome, not a superheated vapor, and the saturation table is all that is needed.
Its quality comes from the entropy balance:

x<sub>2s</sub> = (s<sub>2s</sub> − s<sub>f</sub>) / (s<sub>g</sub> − s<sub>f</sub>) = (1.5987 − 1.2312) / (1.6092 − 1.2312) = 0.3675 / 0.3780 = **0.9722**

and its enthalpy from that quality:

h<sub>2s</sub> = h<sub>f</sub> + x<sub>2s</sub>(h<sub>g</sub> − h<sub>f</sub>) = 269.85 + 0.9722 × 122.13 = 269.85 + 118.73 = **388.58 kJ/kg**

The real compressor is only 75% efficient, so the actual discharge enthalpy is higher:

h<sub>2</sub> = h<sub>1</sub> + (h<sub>2s</sub> − h<sub>1</sub>) / η<sub>c</sub> = 366.52 + (388.58 − 366.52) / 0.75 = 366.52 + 22.06 / 0.75 = 366.52 + 29.41 = **395.93 kJ/kg**

That is above h<sub>g</sub> = 391.98 kJ/kg at 13.02 bar, which puts state 2 just past the
dome, as a slightly superheated vapor.

### State 3 — saturated liquid, condenser outlet

Leaving the condenser, the refrigerant is a saturated liquid at 50 °C, so h<sub>3</sub> is
just h<sub>f</sub> at 50 °C:

h<sub>3</sub> = h<sub>f</sub> = 269.85 kJ/kg

### State 4 — after the expansion valve

The valve throttles without exchanging heat or doing work, so enthalpy carries straight
through:

h<sub>4</sub> = h<sub>3</sub> = 269.85 kJ/kg

At 5 °C that enthalpy sits between h<sub>f</sub> and h<sub>g</sub>, so state 4 is a mixture,
and its quality is:

x<sub>4</sub> = (h<sub>4</sub> − h<sub>f</sub>) / (h<sub>g</sub> − h<sub>f</sub>) = (269.85 − 206.51) / (366.52 − 206.51) = 63.34 / 160.01 = **0.396**

### State summary

| State | Description | P (bar abs) | T (°C) | h (kJ/kg) | Other properties |
|---|---|---|---|---|---|
| 1 | Saturated vapor (compressor inlet) | 3.73 | 5 | 366.52 | s<sub>1</sub> = 1.5987 kJ/(kg·K), v<sub>1</sub> = 0.048235 m³/kg |
| 2s | Isentropic outlet (two-phase) | 13.02 | 50 | 388.58 | s<sub>2s</sub> = 1.5987 kJ/(kg·K), x<sub>2s</sub> = 0.972 |
| 2 | Actual outlet (superheated vapor) | 13.02 | > 50 | 395.93 | η<sub>c</sub> = 0.75 |
| 3 | Saturated liquid (condenser outlet) | 13.02 | 50 | 269.85 | x<sub>3</sub> = 0 |
| 4 | Two-phase mixture (valve outlet) | 3.73 | 5 | 269.85 | x<sub>4</sub> = 0.396 |

The states are plotted on the pressure–enthalpy diagram at the top of this page: the
saturation dome is drawn from the workbook temperature table, state 2s sits just inside
the dome at 13.02 bar, and the actual discharge state 2 sits just outside it, in the
superheated region.

## Performance

With the states fixed, the rest of the cycle follows from six short calculations, all at
the same 6.50 kW duty:

| Quantity | Formula | Result |
|---|---|---|
| Refrigeration effect | q<sub>e</sub> = h<sub>1</sub> − h<sub>4</sub> | 96.67 kJ/kg |
| Mass flow rate | ṁ = Q̇<sub>e</sub> / q<sub>e</sub> | 0.06724 kg/s |
| Compressor power | Ẇ<sub>c</sub> = ṁ (h<sub>2</sub> − h<sub>1</sub>) | 1.98 kW |
| Cooling COP | COP<sub>R</sub> = Q̇<sub>e</sub> / Ẇ<sub>c</sub> | 3.28 |
| Condenser heat rejection | Q̇<sub>c</sub> = Q̇<sub>e</sub> + Ẇ<sub>c</sub> | 8.48 kW |
| Compressor inlet volume flow | V̇<sub>1</sub> = ṁ v<sub>1</sub> | 0.003243 m³/s = 11.68 m³/h |

In numbers: q<sub>e</sub> = 366.52 − 269.85 = 96.67 kJ/kg; ṁ = 6.50 / 96.67 = 0.06724 kg/s;
Ẇ<sub>c</sub> = 0.06724 × (395.93 − 366.52) = 0.06724 × 29.41 = 1.98 kW;
COP<sub>R</sub> = 6.50 / 1.98 = 3.28; Q̇<sub>c</sub> = 6.50 + 1.98 = 8.48 kW;
V̇<sub>1</sub> = 0.06724 × 0.048235 = 0.003243 m³/s, which is 11.68 m³/h.

## R-134a vs R-1234yf

Side by side, the two refrigerants tell a split story — the pressures barely shift, while
the performance moves a lot.

### Pressures

| Quantity | R-134a | R-1234yf | Change |
|---|---|---|---|
| Evaporator pressure (bar abs) | 3.626 | 3.73 | +2.9% |
| Condenser pressure (bar abs) | 13.189 | 13.02 | −1.3% |
| Compressor pressure ratio | 3.64 | 3.49 | −4.1% |

### Performance side by side

| Quantity | R-134a | R-1234yf | Change |
|---|---|---|---|
| Refrigeration effect (kJ/kg) | 129.20 | 96.67 | −25.2% |
| Refrigerant mass flow rate (kg/s) | 0.05031 | 0.06724 | +33.7% |
| Compressor discharge enthalpy (kJ/kg) | 286.22 | 395.93 | – |
| Compressor power (kW) | 1.79 | 1.98 | +10.6% |
| Cooling COP | 3.63 | 3.28 | −9.6% |
| Condenser heat rejection (kW) | 8.29 | 8.48 | +2.3% |
| Compressor inlet volume flow (m³/s) | 0.002830 | 0.003243 | +14.6% |
| Compressor inlet volume flow (m³/h) | 10.19 | 11.68 | +14.6% |

The discharge enthalpy has no percent change: the two tables measure enthalpy from
different reference points, so a percent comparison would be meaningless.

## Verdict: what has to change

### More refrigerant, more volume

The first thing that jumps out is how much more refrigerant has to move: 0.06724 kg/s
instead of 0.05031 kg/s, a 33.7% rise. Each kilogram of R-1234yf soaks up only 96.67 kJ
against R-134a's 129.20 kJ/kg, so the loop has to push a third more mass around to deliver
the same 6.50 kW. That extra mass shows up at the compressor inlet too — the volume flow
climbs 14.6%, from 10.19 to 11.68 m³/h — even though R-1234yf vapor is denser at 5 °C.

### A bigger compressor, and a harder-working one

That volume is what sizes the compressor. At the same speed and volumetric efficiency the
displacement has to grow in step with the inlet volume flow: 11.68 / 10.19 = 1.15, so call
it about 15% larger. It also has to work harder — power climbs 10.6%, from 1.79 kW to
1.98 kW.

### Less cooling per unit of work

The efficiency penalty follows directly: the same 6.50 kW of cooling now costs 1.98 kW of
compressor work instead of 1.79 kW, so the COP drops 9.6%, from 3.63 to 3.28.

### More heat to throw away

Everything the compressor adds ends up as heat at the condenser, so heat rejection rises
with the power — 8.48 kW instead of 8.29 kW, up 2.3%.

### Pressures barely move

The pressures, meanwhile, are almost a non-event. The evaporator rises 0.10 bar (3.626 to
3.73, +2.9%) and the condenser falls 0.17 bar (13.189 to 13.02, −1.3%), leaving the
pressure ratio 4.1% lower at 3.49 instead of 3.64. Nothing in the pressure picture forces
a redesign.

### So both parts get resized

The redesign is driven by flow, not pressure. The compressor needs roughly 15% more
displacement plus the extra power, and the expansion valve has to pass about 34% more mass
across a slightly smaller drop — 9.29 bar rather than 9.56 bar — or it will starve the
evaporator. Both parts have to be resized, even though the cooling duty and the evaporator
temperature never change.

## Sources

- Supplied R-1234yf property workbook: saturation tables from the *2025 ASHRAE Handbook —
  Fundamentals* (SI edition), temperature table in 5 °C increments (critical point 94.70 °C,
  33.822 bar), and superheated-vapor tables from Chemours Opteon™ YF. Both 5 °C and 50 °C
  appear directly in the temperature table, so no interpolation was needed for the R-1234yf
  saturation properties; the state-2s dome check resolved that state from the saturation
  table alone.
- R-134a baseline values as supplied in the assignment (course-text R-134a saturation and
  superheated-vapor tables).
- All pressures are absolute. Enthalpy values for R-134a and R-1234yf use different
  reference datums and are not directly comparable — the h<sub>2</sub> comparison is
  therefore shown as a dash rather than a percent change.
