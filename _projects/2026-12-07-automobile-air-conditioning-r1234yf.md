---
layout: project
title: Automobile Air-Conditioning System
description: MAE 2210 project. R-134a baseline and conversion to R-1234yf
technologies:
  - Thermodynamics
  - Vapor-compression refrigeration
  - Property tables
featured: true
image: /assets/images/r1234yf-ac-cycle.svg
imagealt: "Block diagram of a vapor-compression refrigeration cycle. Compressor, condenser, expansion valve and evaporator are connected in a loop through states 1 to 4, with R-1234yf results listed underneath."
permalink: /projects/automobile-air-conditioning-r1234yf/
---

## Objective

An automobile air-conditioning system is being converted from R-134a to R-1234yf. The converted
system has to provide the same 6.50 kW of cooling at the same evaporator temperature of 5 °C.
I started from the R-134a baseline, then used the supplied R-1234yf property tables to work
out the operating pressures, the refrigerant state properties, and the performance of the
converted system, and compared the two refrigerants.

## Assumptions

- Steady-state operation.
- No pressure losses in the evaporator, condenser or lines.
- Saturated vapor enters the compressor.
- Saturated liquid leaves the condenser.
- The expansion valve is isenthalpic: h<sub>4</sub> = h<sub>3</sub>.
- Compressor isentropic efficiency is 0.75.
- Kinetic and potential energy changes are negligible.

## Design requirements

| Parameter | Value |
|---|---|
| Cooling capacity, Q̇<sub>e</sub> | 6.50 kW |
| Evaporator temperature, T<sub>e</sub> | 5 °C |
| Condenser temperature, T<sub>c</sub> | 50 °C |
| Compressor inlet superheat | 0 K |
| Condenser outlet subcooling | 0 K |
| Compressor efficiency, η<sub>c</sub> | 0.75 |
| Expansion valve | Isenthalpic |

## 1. R-1234yf pressure calculations {#item-1}

Both 5 °C and 50 °C appear as rows in the R-1234yf saturated-temperature table, so the
saturation pressures can be read off directly with no interpolation.

- Evaporator: P<sub>1</sub> = P<sub>4</sub> = P<sub>sat</sub>(5 °C) = **3.73 bar absolute**
- Condenser: P<sub>2</sub> = P<sub>3</sub> = P<sub>sat</sub>(50 °C) = **13.02 bar absolute**

Compressor pressure ratio (absolute pressures):

r<sub>p</sub> = P<sub>2</sub> / P<sub>1</sub> = (13.02 bar) / (3.73 bar) = **3.49**

The R-134a baseline pressure ratio is 3.64, so the conversion lowers the pressure ratio.

## 2. R-1234yf state table {#item-2}

### Values read from the saturated-temperature table

| T (°C) | P (bar abs) | h<sub>f</sub> (kJ/kg) | h<sub>g</sub> (kJ/kg) | s<sub>f</sub> (kJ/(kg·K)) | s<sub>g</sub> (kJ/(kg·K)) | v<sub>g</sub> (m³/kg) |
|---|---|---|---|---|---|---|
| 5 | 3.73 | 206.51 | 366.52 | – | 1.5987 | 0.048235 |
| 50 | 13.02 | 269.85 | 391.98 | 1.2312 | 1.6092 | – |

### State 1: saturated vapor at 5 °C

State 1 is saturated vapor at the evaporator temperature, so its properties are the
saturated-vapor values at 5 °C:

h<sub>1</sub> = h<sub>g</sub> = 366.52 kJ/kg, s<sub>1</sub> = s<sub>g</sub> = 1.5987 kJ/(kg·K), v<sub>1</sub> = v<sub>g</sub> = 0.048235 m³/kg

### State 3: saturated liquid at 50 °C

State 3 is saturated liquid leaving the condenser, so its enthalpy is the saturated-liquid
value at 50 °C:

h<sub>3</sub> = h<sub>f</sub> = 269.85 kJ/kg

### State 4: after the expansion valve

h<sub>4</sub> = h<sub>3</sub> = 269.85 kJ/kg

State 4 is a two-phase mixture at 5 °C, so its quality comes from the saturated-liquid and
saturated-vapor enthalpies at 5 °C:

x<sub>4</sub> = (h<sub>4</sub> − h<sub>f</sub>) / (h<sub>g</sub> − h<sub>f</sub>)

x<sub>4</sub> = (269.85 kJ/kg − 206.51 kJ/kg) / (366.52 kJ/kg − 206.51 kJ/kg)

x<sub>4</sub> = (63.34 kJ/kg) / (160.01 kJ/kg) = **0.396**

### State 2s: isentropic compressor outlet

s<sub>2s</sub> = s<sub>1</sub> = 1.5987 kJ/(kg·K), P<sub>2s</sub> = P<sub>2</sub> = 13.02 bar absolute

**Check the region:** to decide whether state 2s is superheated or two-phase, I compared
s<sub>2s</sub> with s<sub>g</sub> at 50 °C. Since s<sub>2s</sub> = 1.5987 kJ/(kg·K) is below
s<sub>g</sub> = 1.6092 kJ/(kg·K), state 2s falls **inside the saturation dome**, so its
properties come from the saturation table and the superheated table is not needed.

Step 1, find the quality from entropy:

x<sub>2s</sub> = (s<sub>2s</sub> − s<sub>f</sub>) / (s<sub>g</sub> − s<sub>f</sub>)

x<sub>2s</sub> = (1.5987 kJ/(kg·K) − 1.2312 kJ/(kg·K)) / (1.6092 kJ/(kg·K) − 1.2312 kJ/(kg·K))

x<sub>2s</sub> = (0.3675 kJ/(kg·K)) / (0.3780 kJ/(kg·K)) = **0.9722**

Step 2, use the quality to find the enthalpy:

h<sub>2s</sub> = h<sub>f</sub> + x<sub>2s</sub>(h<sub>g</sub> − h<sub>f</sub>)

h<sub>2s</sub> = 269.85 kJ/kg + 0.9722(391.98 kJ/kg − 269.85 kJ/kg)

h<sub>2s</sub> = 269.85 kJ/kg + 0.9722(122.13 kJ/kg) = 269.85 kJ/kg + 118.73 kJ/kg = **388.58 kJ/kg**

### State 2: actual compressor outlet

The actual outlet enthalpy follows from the compressor efficiency:

η<sub>c</sub> = (h<sub>2s</sub> − h<sub>1</sub>) / (h<sub>2</sub> − h<sub>1</sub>), so h<sub>2</sub> = h<sub>1</sub> + (h<sub>2s</sub> − h<sub>1</sub>) / η<sub>c</sub>

h<sub>2</sub> = 366.52 kJ/kg + (388.58 kJ/kg − 366.52 kJ/kg) / 0.75

h<sub>2</sub> = 366.52 kJ/kg + (22.06 kJ/kg) / 0.75 = 366.52 kJ/kg + 29.41 kJ/kg = **395.93 kJ/kg**

Since h<sub>2</sub> = 395.93 kJ/kg is greater than h<sub>g</sub> = 391.98 kJ/kg at 13.02 bar,
state 2 is **superheated vapor**.

### R-1234yf state table

| State | Phase description | P (bar abs) | T (°C) | h (kJ/kg) | s (kJ/(kg·K)) | v (m³/kg) |
|---|---|---|---|---|---|---|
| 1 | Saturated vapor, compressor inlet | 3.73 | 5 | 366.52 | 1.5987 | 0.048235 |
| 2s | Two-phase mixture, x<sub>2s</sub> = 0.9722 (isentropic outlet) | 13.02 | 50 | 388.58 | 1.5987 | – |
| 2 | Superheated vapor, actual compressor outlet | 13.02 | – | 395.93 | – | – |
| 3 | Saturated liquid, condenser outlet | 13.02 | 50 | 269.85 | 1.2312 | – |
| 4 | Two-phase mixture, x<sub>4</sub> = 0.396 (expansion-valve outlet) | 3.73 | 5 | 269.85 | – | – |

## 3. R-1234yf performance calculations {#item-3}

**Refrigeration effect**

q<sub>e</sub> = h<sub>1</sub> − h<sub>4</sub> = 366.52 kJ/kg − 269.85 kJ/kg = **96.67 kJ/kg**

**Mass flow rate**

ṁ = Q̇<sub>e</sub> / q<sub>e</sub> = (6.50 kW) / (96.67 kJ/kg) = **0.06724 kg/s**

**Compressor power**

Ẇ<sub>c</sub> = ṁ(h<sub>2</sub> − h<sub>1</sub>) = (0.06724 kg/s)(395.93 kJ/kg − 366.52 kJ/kg) = (0.06724 kg/s)(29.41 kJ/kg) = **1.98 kW**

**Cooling COP**

COP<sub>R</sub> = Q̇<sub>e</sub> / Ẇ<sub>c</sub> = (6.50 kW) / (1.98 kW) = **3.28**

**Condenser heat rejection**

Q̇<sub>c</sub> = Q̇<sub>e</sub> + Ẇ<sub>c</sub> = 6.50 kW + 1.98 kW = **8.48 kW**

**Compressor inlet volume flow**

V̇<sub>1</sub> = ṁv<sub>1</sub> = (0.06724 kg/s)(0.048235 m³/kg) = **0.003243 m³/s**

V̇<sub>1</sub> = (0.003243 m³/s)(3600 s/h) = **11.68 m³/h**

## 4. Comparison table: R-134a and R-1234yf {#item-4}

| Quantity | R-134a | R-1234yf | Change |
|---|---|---|---|
| Evaporator pressure (bar absolute) | 3.626 | 3.73 | +2.9% |
| Condenser pressure (bar absolute) | 13.189 | 13.02 | −1.3% |
| Compressor pressure ratio | 3.64 | 3.49 | −4.1% |
| Refrigeration effect (kJ/kg) | 129.20 | 96.67 | −25.2% |
| Refrigerant mass flow rate (kg/s) | 0.05031 | 0.06724 | +33.7% |
| Compressor discharge enthalpy (kJ/kg) | 286.22 | 395.93 | – |
| Compressor power (kW) | 1.79 | 1.98 | +10.6% |
| Cooling COP | 3.63 | 3.28 | −9.6% |
| Condenser heat rejection (kW) | 8.29 | 8.48 | +2.3% |
| Compressor inlet volume flow (m³/s) | 0.002830 | 0.003243 | +14.6% |
| Compressor inlet volume flow (m³/h) | 10.19 | 11.68 | +14.6% |

No percent change is given for the discharge enthalpy, because the R-134a and R-1234yf
tables use different enthalpy reference points.

## 5. Engineering discussion {#item-5}

1. **Mass flow rate** rises by 33.7%, from 0.05031 kg/s to 0.06724 kg/s. R-1234yf picks up
   less heat per kilogram (96.67 kJ/kg against 129.20 kJ/kg), so more refrigerant has to
   circulate to deliver the same cooling.
2. **Inlet volume flow rate** rises by 14.6%, from 10.19 m³/h to 11.68 m³/h.
3. **Compressor displacement:** at the same speed and volumetric efficiency,
   V<sub>d,yf</sub> / V<sub>d,134a</sub> = V̇<sub>1,yf</sub> / V̇<sub>1,134a</sub> = (11.68 m³/h) / (10.19 m³/h) = 1.15,
   so the compressor needs roughly 15% more displacement.
4. **Compressor power** rises by 10.6%, from 1.79 kW to 1.98 kW.
5. **COP** falls by 9.6%, from 3.63 to 3.28.
6. **Condenser heat rejection** rises by 2.3%, from 8.29 kW to 8.48 kW.
7. **Pressures:** the evaporator pressure rises by 0.10 bar (2.9%), from 3.626 to 3.73 bar
   absolute, and the condenser pressure falls by 0.17 bar (1.3%), from 13.189 to 13.02 bar
   absolute, so the pressure ratio drops 4.1%, from 3.64 to 3.49.
8. **Why the hardware has to change:** because R-1234yf carries less heat per kilogram, the
   system must move more refrigerant to produce the same 6.50 kW of cooling. The compressor
   needs about 15% more displacement and draws more power, and the expansion valve must pass
   roughly 34% more mass flow over a slightly smaller pressure drop (9.29 bar instead of
   9.56 bar). Both parts have to be resized even though the cooling duty and evaporator
   temperature are unchanged.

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
