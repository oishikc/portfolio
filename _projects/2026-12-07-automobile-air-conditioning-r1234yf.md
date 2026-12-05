---
layout: project
title: Automobile Air-Conditioning System — R-134a to R-1234yf Conversion
description: A vapor-compression refrigeration analysis for an automobile air-conditioning system — the R-134a baseline and a full R-1234yf redesign at the same 6.50 kW cooling capacity, with operating pressures, state properties, performance, and a conversion evaluation.
technologies:
  - Thermodynamics
  - Vapor-Compression Refrigeration
  - R-1234yf
  - ASHRAE Property Tables
image: /assets/images/r1234yf-ph-diagram.svg
imagealt: Pressure–enthalpy diagram for R-1234yf showing the saturation dome and the vapor-compression cycle through states 1, 2s, 2, 3, and 4
featured: true
permalink: /projects/automobile-air-conditioning-r1234yf/
---

## Objective

An automobile air-conditioning system is to be redesigned to use R-1234yf instead of R-134a, keeping the same evaporator cooling capacity and the same evaporator temperature. I first worked through the complete R-134a baseline, then used the supplied R-1234yf property tables to determine the operating conditions and performance of the replacement system. The point of the exercise is to find out what actually changes when the refrigerant changes, even though the required cooling service stays the same.

## System description and assumptions

The system is a conventional vapor-compression refrigeration cycle — compressor, condenser, expansion valve, and evaporator — with the refrigerant following the sequence 1 → 2 → 3 → 4 → 1.

| Component | Process | Notes |
|---|---|---|
| Evaporator | 4 → 1 | Heat absorbed, Q̇<sub>e</sub> = 6.50 kW |
| Compressor | 1 → 2 | Work input, η<sub>c</sub> = 0.75 |
| Condenser | 2 → 3 | Heat rejected, Q̇<sub>c</sub> |
| Expansion valve | 3 → 4 | Isenthalpic, h₄ = h₃ |

The following assumptions apply to both refrigerants:

- Steady-state operation.
- Negligible pressure losses in the evaporator, condenser, and connecting lines.
- Saturated vapor enters the compressor (zero suction superheat).
- Saturated liquid leaves the condenser (zero liquid subcooling).
- The expansion valve is isenthalpic: h₄ = h₃.
- Compressor isentropic efficiency is 75% for both refrigerants.
- Changes in kinetic and potential energy are negligible.

## Fixed design requirements

These requirements apply to the original R-134a system and to the replacement R-1234yf system. Both saturation temperatures are held fixed during the conversion — in a real automobile the condenser temperature would move with ambient temperature, airflow, and heat-rejection rate, but holding it fixed here isolates the effect of changing refrigerant.

| Parameter | Specified value |
|---|---|
| Evaporator cooling capacity, Q̇<sub>e</sub> | 6.50 kW |
| Evaporator saturation temperature, T<sub>e</sub> | 5 °C |
| Condenser saturation temperature, T<sub>c</sub> | 50 °C |
| Compressor inlet superheat | 0 K |
| Condenser outlet subcooling | 0 K |
| Compressor isentropic efficiency, η<sub>c</sub> | 0.75 |
| Expansion valve | Isenthalpic |

## R-134a baseline summary

The baseline was worked from the course-text R-134a tables (saturation-temperature table and superheated-vapor table, with interpolation). State 1 is saturated vapor at 5 °C and state 3 is saturated liquid at 50 °C.

| Quantity | R-134a baseline |
|---|---|
| Evaporator pressure, P₁ (bar abs) | 3.626 |
| Condenser pressure, P₂ (bar abs) | 13.189 |
| Refrigeration effect, q<sub>e</sub> (kJ/kg) | 129.20 |
| Refrigerant mass flow rate, ṁ (kg/s) | 0.05031 |
| Compressor discharge enthalpy, h₂ (kJ/kg) | 286.22 |
| Compressor power, Ẇ<sub>c</sub> (kW) | 1.79 |
| Cooling COP | 3.63 |
| Condenser heat rejection, Q̇<sub>c</sub> (kW) | 8.29 |
| Compressor inlet volume flow, V̇₁ (m³/h) | 10.19 |
| Compressor pressure ratio, r<sub>p</sub> | 3.64 |

Supporting baseline values: h₁ = 250.665 kJ/kg, h<sub>2s</sub> = 277.33 kJ/kg, h₃ = h₄ = 121.465 kJ/kg, s₁ = 0.91595 kJ/(kg·K), v₁ = 0.05625 m³/kg, x₄ = 0.329.

## Part A — R-1234yf operating pressures

Both saturation temperatures appear directly in the supplied R-1234yf temperature table, so no interpolation was needed. From the 5 °C row, P<sub>sat</sub> = 3.73075 bar; from the 50 °C row, P<sub>sat</sub> = 13.023 bar.

- Evaporator pressure: P₁ = P₄ = P<sub>sat</sub>(5 °C) = **3.73075 bar abs** (3.731 bar abs to three decimal places)
- Condenser pressure: P₂ = P₃ = P<sub>sat</sub>(50 °C) = **13.023 bar abs**
- Compressor pressure ratio: r<sub>p,yf</sub> = P₂ / P₁ = 13.023 / 3.73075 = **3.49**

Compared with the R-134a baseline ratio of 3.64, converting to R-1234yf lowers the compressor pressure ratio by about 0.15 (−4.1%). That is because R-1234yf has a slightly higher evaporator pressure (3.731 bar vs. 3.626 bar) and a slightly lower condenser pressure (13.023 bar vs. 13.189 bar).

## Part B — R-1234yf thermodynamic states

All properties below are read directly from the supplied R-1234yf temperature table. From the 5 °C row: h<sub>f</sub> = 206.51 kJ/kg, h<sub>fg</sub> = 160.01 kJ/kg, h<sub>g</sub> = 366.52 kJ/kg, s<sub>f</sub> = 1.0234 kJ/(kg·K), s<sub>fg</sub> = 0.5753 kJ/(kg·K), s<sub>g</sub> = 1.5987 kJ/(kg·K), v<sub>g</sub> = 0.048235 m³/kg. From the 50 °C row: h<sub>f</sub> = 269.85 kJ/kg, h<sub>fg</sub> = 122.13 kJ/kg, h<sub>g</sub> = 391.98 kJ/kg, s<sub>f</sub> = 1.2312 kJ/(kg·K), s<sub>fg</sub> = 0.3780 kJ/(kg·K), s<sub>g</sub> = 1.6092 kJ/(kg·K).

**State 1 — saturated vapor at T<sub>e</sub> = 5 °C, P₁ = 3.73075 bar.** h₁ = h<sub>g</sub>(5 °C) = 366.52 kJ/kg; s₁ = s<sub>g</sub>(5 °C) = 1.5987 kJ/(kg·K); v₁ = v<sub>g</sub>(5 °C) = 0.048235 m³/kg.

**State 3 — saturated liquid at T<sub>c</sub> = 50 °C, P₃ = 13.023 bar.** h₃ = h<sub>f</sub>(50 °C) = 269.85 kJ/kg.

**State 4 — expansion-valve outlet at P₄ = 3.73075 bar, T₄ = 5 °C.** The valve is isenthalpic, so h₄ = h₃ = 269.85 kJ/kg. At 5 °C, h<sub>f</sub> = 206.51 kJ/kg and h<sub>fg</sub> = 160.01 kJ/kg, so the quality is x₄ = (h₄ − h<sub>f</sub>) / h<sub>fg</sub> = (269.85 − 206.51) / 160.01 = 0.396.

**State 2s — isentropic compressor outlet at P₂ = 13.023 bar, s<sub>2s</sub> = s₁ = 1.5987 kJ/(kg·K).** First the phase check: at 50 °C (13.023 bar), s<sub>f</sub> = 1.2312 kJ/(kg·K) and s<sub>g</sub> = 1.6092 kJ/(kg·K). Since s<sub>2s</sub> = 1.5987 < s<sub>g</sub> = 1.6092, state 2s lies **inside the saturation dome** — a two-phase mixture at 50 °C — so it is determined from the saturation table alone and no superheated-table interpolation is needed. Its quality is x<sub>2s</sub> = (s<sub>2s</sub> − s<sub>f</sub>) / s<sub>fg</sub> = (1.5987 − 1.2312) / 0.3780 = 0.9722, and its enthalpy is h<sub>2s</sub> = h<sub>f</sub> + x<sub>2s</sub>·h<sub>fg</sub> = 269.85 + (0.97222)(122.13) = 388.59 kJ/kg.

**State 2 — actual compressor outlet at P₂ = 13.023 bar, η<sub>c</sub> = 0.75.** h₂ = h₁ + (h<sub>2s</sub> − h₁) / η<sub>c</sub> = 366.52 + (388.59 − 366.52) / 0.75 = 395.94 kJ/kg. Since h₂ = 395.94 kJ/kg > h<sub>g</sub>(50 °C) = 391.98 kJ/kg, the actual compressor discharge is slightly superheated vapor, with T₂ > 50 °C.

### R-1234yf state table

| State | Description | P (bar abs) | T (°C) | h (kJ/kg) | Other properties |
|---|---|---|---|---|---|
| 1 | Saturated vapor (compressor inlet) | 3.731 | 5 | 366.52 | s₁ = 1.5987 kJ/(kg·K), v₁ = 0.048235 m³/kg |
| 2s | Isentropic outlet (two-phase) | 13.023 | 50 | 388.59 | s<sub>2s</sub> = 1.5987 kJ/(kg·K), x<sub>2s</sub> = 0.972 |
| 2 | Actual outlet (superheated vapor) | 13.023 | > 50 | 395.94 | η<sub>c</sub> = 0.75 |
| 3 | Saturated liquid (condenser outlet) | 13.023 | 50 | 269.85 | x₃ = 0 |
| 4 | Two-phase mixture (valve outlet) | 3.731 | 5 | 269.85 | x₄ = 0.396 |

The states are plotted on the pressure–enthalpy diagram at the top of this page: the saturation dome is drawn from the workbook temperature table, state 2s sits just inside the dome at 13.023 bar, and the actual discharge state 2 sits just outside it, in the superheated region.

## Part C — R-1234yf system performance

**Refrigeration effect.** q<sub>e</sub> = h₁ − h₄ = 366.52 − 269.85 = 96.67 kJ/kg.

**Required refrigerant mass flow rate** (Q̇<sub>e</sub> = 6.50 kW). ṁ<sub>yf</sub> = Q̇<sub>e</sub> / q<sub>e</sub> = 6.50 / 96.67 = 0.06724 kg/s.

**Compressor power.** Ẇ<sub>c</sub> = ṁ<sub>yf</sub>·(h₂ − h₁) = (0.06724 kg/s)(395.94 − 366.52 kJ/kg) = 1.98 kW.

**Cooling COP.** COP<sub>R</sub> = Q̇<sub>e</sub> / Ẇ<sub>c</sub> = 6.50 / 1.978 = 3.29.

**Condenser heat-rejection rate.** Q̇<sub>c</sub> = Q̇<sub>e</sub> + Ẇ<sub>c</sub> = 6.50 + 1.98 = 8.48 kW.

**Compressor inlet volumetric flow rate.** V̇₁ = ṁ<sub>yf</sub>·v₁ = (0.06724 kg/s)(0.048235 m³/kg) = 0.003243 m³/s = 11.68 m³/h.

## Part D — Conversion evaluation and comparison

| Quantity | R-134a baseline | R-1234yf redesign | Change |
|---|---|---|---|
| Evaporator pressure, P₁ (bar abs) | 3.626 | 3.731 | +2.9% (+0.105 bar) |
| Condenser pressure, P₂ (bar abs) | 13.189 | 13.023 | −1.3% (−0.166 bar) |
| Compressor pressure ratio, r<sub>p</sub> | 3.64 | 3.49 | −4.1% |
| Refrigeration effect, q<sub>e</sub> (kJ/kg) | 129.20 | 96.67 | −25.2% |
| Refrigerant mass flow rate, ṁ (kg/s) | 0.05031 | 0.06724 | +33.7% |
| Compressor discharge enthalpy, h₂ (kJ/kg) | 286.22 | 395.94 | N/A — different reference datum |
| Compressor power, Ẇ<sub>c</sub> (kW) | 1.79 | 1.98 | +10.5% (+0.19 kW) |
| Cooling COP | 3.63 | 3.29 | −9.5% |
| Condenser heat rejection, Q̇<sub>c</sub> (kW) | 8.29 | 8.48 | +2.3% (+0.19 kW) |
| Compressor inlet volume flow, V̇₁ (m³/h) | 10.19 | 11.68 | +14.6% |

### Answers to the conversion questions

1. **Mass flow rate** increases by **+33.7%** (0.05031 → 0.06724 kg/s), because R-1234yf has a 25.2% lower refrigeration effect per unit mass (96.67 vs. 129.20 kJ/kg).
2. **Compressor inlet volumetric flow rate** increases by **+14.6%** (10.19 → 11.68 m³/h). Even though R-1234yf vapor is denser at 5 °C (v₁ = 0.048235 vs. 0.05625 m³/kg), the 33.7% jump in mass flow rate outweighs the smaller specific volume.
3. **Required compressor displacement** must increase by **14.6%** to maintain the same 6.50 kW cooling capacity, assuming unchanged speed (N) and volumetric efficiency (η<sub>v</sub>): V<sub>d,yf</sub> / V<sub>d,134a</sub> = V̇<sub>1,yf</sub> / V̇<sub>1,134a</sub> = 11.68 / 10.19 = 1.146.
4. **Compressor power** increases by **+10.5%** (+0.19 kW, 1.79 → 1.98 kW).
5. **Cooling COP** decreases by **−9.5%** (3.63 → 3.29), because more compressor work is required for the same 6.50 kW cooling load.
6. **Condenser heat rejection** increases by **+2.3%** (+0.19 kW, 8.29 → 8.48 kW), directly due to the extra 0.19 kW of compressor work added to the cycle.
7. **Operating pressures** change only slightly: the evaporator pressure increases by +0.105 bar (+2.9%), while the condenser pressure decreases by −0.166 bar (−1.3%).
8. **Why the compressor and expansion valve may need changes** — see the discussion below.

### Engineering discussion

The headline result is that the operating pressures barely move — the evaporator is up 0.105 bar, the condenser down 0.166 bar, and the pressure ratio actually drops 4.1% — yet the hardware still cannot be carried over unchanged, because the refrigerant moves much more mass to deliver the same cooling.

**Compressor.** Even though the operating pressures and pressure ratio are very close to R-134a, R-1234yf requires 14.6% more suction volumetric flow and 10.5% more power to deliver the same 6.50 kW. A drop-in R-134a compressor running at the same speed will under-deliver on cooling unless its displacement is increased (or its speed is raised), and it must also handle the slightly higher shaft power. Additionally, because isentropic compression (state 2s) ends inside the saturation dome, ensuring adequate suction superheat in real operation is important to avoid liquid slugging.

**Expansion valve.** The valve must pass 33.7% more mass flow across a slightly smaller pressure drop (ΔP = 9.29 bar vs. 9.56 bar for R-134a), while also managing a higher flash-gas quality at the outlet (x₄ = 0.396 vs. 0.329). An unmodified R-134a expansion valve would likely be undersized and restrict flow, starving the evaporator.

In short, the conversion is thermodynamically straightforward — same temperatures, same capacity, similar pressures — but it is not a drop-in replacement: the compressor needs about 15% more displacement and the expansion valve needs to be resized for roughly a third more mass flow.

## Sources

- Supplied R-1234yf property workbook: saturation tables from the *2025 ASHRAE Handbook — Fundamentals* (SI edition), temperature table in 5 °C increments (critical point 94.70 °C, 33.822 bar), and superheated-vapor tables from Chemours Opteon™ YF. Both 5 °C and 50 °C appear directly in the temperature table, so no interpolation was needed for the R-1234yf saturation properties; the state-2s dome check resolved that state from the saturation table alone.
- R-134a baseline values as supplied in the assignment (course-text R-134a saturation and superheated-vapor tables).
- All pressures are absolute. Enthalpy values for R-134a and R-1234yf use different reference datums and are not directly comparable — the h₂ comparison is therefore marked N/A.
