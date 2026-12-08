---
layout: project
title: "Automobile Air-Conditioning System: R-134a Baseline and Conversion to R-1234yf"
description: An automobile air-conditioning system redesigned to use R-1234yf instead of R-134a, providing the same cooling capacity at the same evaporator temperature.
technologies:
  - Thermodynamics
  - Refrigeration
  - R-1234yf
featured: true
image: /assets/images/cycle-diagram.png
imagealt: "Block diagram of a vapor-compression refrigeration cycle. Compressor, condenser, expansion valve and evaporator are connected in a loop through states 1 to 4."
permalink: /projects/automobile-air-conditioning-r1234yf/
---

## Objective

An automobile air-conditioning system is to be redesigned to use R-1234yf instead of R-134a.
The redesigned system must provide the same evaporator cooling capacity while operating at
the same evaporator temperature. I started from a complete R-134a baseline, then used the
supplied R-1234yf property tables to determine the operating conditions and performance of
the replacement system. The point is to find out what changes when the refrigerant changes,
even though the required cooling service stays the same.

## 1. System description and assumptions

The system is a conventional vapor-compression refrigeration cycle: a compressor, a
condenser, an expansion valve, and an evaporator. The refrigerant follows the sequence
1 → 2 → 3 → 4 → 1:

| Component | Process | Notes |
|---|---|---|
| Evaporator | 4 → 1 | Takes in heat, Q̇<sub>e</sub> = 6.50 kW |
| Compressor | 1 → 2 | Work in, η<sub>c</sub> = 0.75 |
| Condenser | 2 → 3 | Rejects heat, Q̇<sub>c</sub> = 8.48 kW |
| Expansion valve | 3 → 4 | Throttling, h<sub>4</sub> = h<sub>3</sub> |

I used the following assumptions for both refrigerants:

- Steady-state operation.
- Negligible pressure losses in the evaporator, condenser, and connecting lines.
- Saturated vapor enters the compressor (zero suction superheat).
- Saturated liquid leaves the condenser (zero liquid subcooling).
- The expansion valve is isenthalpic: h<sub>4</sub> = h<sub>3</sub>.
- Compressor isentropic efficiency is 75% for both refrigerants.
- Changes in kinetic and potential energy are negligible.

## 2. Fixed design requirements

The following requirements apply to the original R-134a system and the replacement
R-1234yf system. Both saturation temperatures are held fixed during the conversion. In an
actual automobile, the condenser temperature is influenced by ambient temperature, condenser
airflow, and heat-rejection rate. Holding it fixed here isolates the effects of changing
refrigerant.

| Parameter | Specified value |
|---|---|
| Evaporator cooling capacity, Q̇<sub>e</sub> | 6.50 kW |
| Evaporator saturation temperature, T<sub>e</sub> | 5 °C |
| Condenser saturation temperature, T<sub>c</sub> | 50 °C |
| Compressor inlet superheat | 0 K |
| Condenser outlet subcooling | 0 K |
| Compressor isentropic efficiency, η<sub>c</sub> | 0.75 |
| Expansion valve | Isenthalpic |

## 3. R-134a baseline: supplied operating conditions and results

The R-134a baseline values below come from the course-text R-134a property tables, by
interpolation in the saturated-temperature table and the superheated-vapor table.

### Saturation pressures

At the evaporator temperature of 5 °C, P<sub>1</sub> = P<sub>4</sub> = P<sub>sat</sub>(5 °C)
= **3.626 bar absolute**. At the condenser temperature of 50 °C, P<sub>2</sub> = P<sub>3</sub>
= P<sub>sat</sub>(50 °C) = **13.189 bar absolute**.

### R-134a state properties

State 1 is saturated vapor at 5 °C. State 3 is saturated liquid at 50 °C. The property
values are:

| State | Description | P (bar abs) | T (°C) | h (kJ/kg) |
|---|---|---|---|---|
| 1 | Saturated vapor, compressor inlet | 3.626 | 5 | 250.665 |
| 2s | Isentropic compressor outlet | 13.189 | N/A | 277.33 |
| 2 | Actual compressor outlet | 13.189 | N/A | 286.22 |
| 3 | Saturated liquid, condenser outlet | 13.189 | 50 | 121.465 |
| 4 | Expansion-valve outlet | 3.626 | N/A | 121.465 |

At state 1, the additional properties needed for the compressor calculation are
s<sub>1</sub> = 0.91595 kJ/(kg·K) and v<sub>1</sub> = 0.05625 m³/kg. At state 4, the
refrigerant is a two-phase mixture with quality x<sub>4</sub> = 0.329.

### R-134a performance calculations

- Refrigerating effect: q<sub>e</sub> = h<sub>1</sub> − h<sub>4</sub> = 250.665 − 121.465 = **129.20 kJ/kg**
- Mass flow rate: ṁ = Q̇<sub>e</sub> / q<sub>e</sub> = 6.50 / 129.20 = **0.05031 kg/s**
- Isentropic outlet enthalpy: with s<sub>2s</sub> = s<sub>1</sub> and P<sub>2s</sub> = P<sub>2</sub>, interpolation in the superheated R-134a table gives h<sub>2s</sub> = **277.33 kJ/kg**
- Actual outlet enthalpy: h<sub>2</sub> = h<sub>1</sub> + (h<sub>2s</sub> − h<sub>1</sub>) / η<sub>c</sub> = 250.665 + (277.33 − 250.665) / 0.75 = **286.22 kJ/kg**
- Compressor power: Ẇ<sub>c</sub> = ṁ(h<sub>2</sub> − h<sub>1</sub>) = 0.05031 × (286.22 − 250.665) = **1.79 kW**
- Cooling COP: COP<sub>R</sub> = Q̇<sub>e</sub> / Ẇ<sub>c</sub> = 6.50 / 1.79 = **3.63**
- Condenser heat rejection: Q̇<sub>c</sub> = Q̇<sub>e</sub> + Ẇ<sub>c</sub> = 6.50 + 1.79 = **8.29 kW**
- Compressor inlet volume flow: V̇<sub>1</sub> = ṁv<sub>1</sub> = 0.05031 × 0.05625 = 0.002830 m³/s = **10.19 m³/h**
- Pressure ratio: r<sub>p</sub> = P<sub>2</sub> / P<sub>1</sub> = 13.189 / 3.626 = **3.64**

### R-134a baseline summary

| Quantity | R-134a result |
|---|---|
| Evaporator pressure (bar absolute) | 3.626 |
| Condenser pressure (bar absolute) | 13.189 |
| Refrigeration effect (kJ/kg) | 129.20 |
| Refrigerant mass flow rate (kg/s) | 0.05031 |
| Compressor discharge enthalpy (kJ/kg) | 286.22 |
| Compressor power (kW) | 1.79 |
| Cooling COP | 3.63 |
| Condenser heat rejection (kW) | 8.29 |
| Compressor inlet volume flow (m³/h) | 10.19 |
| Compressor pressure ratio | 3.64 |

## 4. Student assignment: redesign using R-1234yf

The manufacturer now wishes to replace R-134a with R-1234yf. The replacement system must
maintain the same evaporator cooling capacity and the same evaporator and condenser
saturation temperatures. I used the supplied R-1234yf property tables for the R-1234yf
calculations. No R-134a property values went into them. All enthalpies, entropies, and
specific volumes come from the R-1234yf tables.

### Part A: Determine the R-1234yf operating pressures

5 °C and 50 °C are both rows in the R-1234yf saturation-temperature table, so I read the
pressures straight off it. No interpolation needed: 3.73075 bar at the evaporator end and
13.023 bar at the condenser end.

- Evaporator pressure: P<sub>1</sub> = P<sub>4</sub> = **3.73075 bar absolute** (3.731 rounded to 3 decimal places)
- Condenser pressure: P<sub>2</sub> = P<sub>3</sub> = **13.023 bar absolute**

The pressure ratio follows from those two numbers:

r<sub>p</sub> = P<sub>2</sub> / P<sub>1</sub> = (13.023 bar) / (3.73075 bar) = **3.49**

That is a 4.1% drop from the R-134a baseline ratio of 3.64. The evaporator pressure climbs
a little (3.731 bar vs. 3.626 bar) and the condenser pressure falls a little (13.023 bar vs.
13.189 bar).

### Part B: Determine the four thermodynamic states

Everything below comes from two rows of the R-1234yf saturation-temperature table. I
rearranged them so each property reads across the two temperatures:

| Property | At 5 °C | At 50 °C |
|---|---|---|
| h<sub>f</sub> (kJ/kg) | 206.51 | 269.85 |
| h<sub>g</sub> (kJ/kg) | 366.52 | 391.98 |
| h<sub>fg</sub> (kJ/kg) | 160.01 | 122.13 |
| s<sub>f</sub> (kJ/(kg·K)) | 1.0234 | 1.2312 |
| s<sub>g</sub> (kJ/(kg·K)) | 1.5987 | 1.6092 |
| v<sub>g</sub> (m³/kg) | 0.048235 | N/A |

#### State 1

State 1 is the saturated vapor the compressor draws in at 5 °C, so it takes the vapor
values from the 5 °C column:

h<sub>1</sub> = h<sub>g</sub> = 366.52 kJ/kg, s<sub>1</sub> = s<sub>g</sub> = 1.5987 kJ/(kg·K), v<sub>1</sub> = v<sub>g</sub> = 0.048235 m³/kg

#### State 3

The refrigerant leaves the condenser as a saturated liquid at 50 °C, so h<sub>3</sub> is
just h<sub>f</sub> at 50 °C:

h<sub>3</sub> = h<sub>f</sub> = 269.85 kJ/kg

#### State 4

The valve adds no heat and does no work, so the enthalpy stays the same through it:

h<sub>4</sub> = h<sub>3</sub> = 269.85 kJ/kg

At 5 °C that enthalpy sits between h<sub>f</sub> and h<sub>g</sub>, so state 4 is a mixture,
and its quality is:

x<sub>4</sub> = (h<sub>4</sub> − h<sub>f</sub>) / (h<sub>g</sub> − h<sub>f</sub>) = (269.85 − 206.51) / (366.52 − 206.51) = 63.34 / 160.01 = **0.396**

#### State 2s

State 2s is the ideal, isentropic compressor outlet. It leaves at 13.023 bar with the same
entropy it entered with, s<sub>2s</sub> = s<sub>1</sub> = 1.5987 kJ/(kg·K). At 50 °C,
s<sub>g</sub> is 1.6092 kJ/(kg·K), which is higher than s<sub>2s</sub>, so 2s is still a
mixture under the dome and not a superheated vapor. The saturation table is all I need
here. Its quality comes from the entropy balance:

x<sub>2s</sub> = (s<sub>2s</sub> − s<sub>f</sub>) / (s<sub>g</sub> − s<sub>f</sub>) = (1.5987 − 1.2312) / (1.6092 − 1.2312) = 0.3675 / 0.3780 = **0.9722**

and its enthalpy from that quality:

h<sub>2s</sub> = h<sub>f</sub> + x<sub>2s</sub>(h<sub>g</sub> − h<sub>f</sub>) = 269.85 + 0.9722 × 122.13 = **388.59 kJ/kg**

#### State 2

The real compressor is only 75% efficient, so the actual discharge enthalpy comes out
higher:

h<sub>2</sub> = h<sub>1</sub> + (h<sub>2s</sub> − h<sub>1</sub>) / η<sub>c</sub> = 366.52 + (388.59 − 366.52) / 0.75 = **395.94 kJ/kg**

That is above h<sub>g</sub> = 391.98 kJ/kg at 13.023 bar, so state 2 sits just past the
dome as a slightly superheated vapor.

| State | Description | P (bar abs) | T (°C) | h (kJ/kg) | s (kJ/(kg·K)) | v (m³/kg) | x |
|---|---|---|---|---|---|---|---|
| 1 | Saturated vapor, compressor inlet | 3.731 | 5 | 366.52 | 1.5987 | 0.048235 | 1 |
| 2s | Isentropic outlet (two-phase) | 13.023 | 50 | 388.59 | 1.5987 | N/A | 0.9722 |
| 2 | Actual outlet (superheated vapor) | 13.023 | > 50 | 395.94 | N/A | N/A | N/A |
| 3 | Saturated liquid, condenser outlet | 13.023 | 50 | 269.85 | 1.2312 | N/A | 0 |
| 4 | Two-phase mixture (valve outlet) | 3.731 | 5 | 269.85 | N/A | N/A | 0.396 |

### Part C: Calculate R-1234yf system performance

With the states known, the rest of the cycle is six short calculations at the same 6.50 kW
duty:

| Quantity | Formula | Result |
|---|---|---|
| Refrigeration effect | q<sub>e</sub> = h<sub>1</sub> − h<sub>4</sub> | 96.67 kJ/kg |
| Mass flow rate | ṁ = Q̇<sub>e</sub> / q<sub>e</sub> | 0.06724 kg/s |
| Compressor power | Ẇ<sub>c</sub> = ṁ (h<sub>2</sub> − h<sub>1</sub>) | 1.98 kW |
| Cooling COP | COP<sub>R</sub> = Q̇<sub>e</sub> / Ẇ<sub>c</sub> | 3.29 |
| Condenser heat rejection | Q̇<sub>c</sub> = Q̇<sub>e</sub> + Ẇ<sub>c</sub> | 8.48 kW |
| Compressor inlet volume flow | V̇<sub>1</sub> = ṁ v<sub>1</sub> | 0.003243 m³/s = 11.68 m³/h |

In numbers: q<sub>e</sub> = 366.52 − 269.85 = 96.67 kJ/kg; ṁ = 6.50 / 96.67 = 0.06724 kg/s;
Ẇ<sub>c</sub> = 0.06724 × (395.94 − 366.52) = 0.06724 × 29.42 = 1.98 kW;
COP<sub>R</sub> = 6.50 / 1.978 = 3.29; Q̇<sub>c</sub> = 6.50 + 1.98 = 8.48 kW;
V̇<sub>1</sub> = 0.06724 × 0.048235 = 0.003243 m³/s, which is 11.68 m³/h.

### Part D: Evaluate the conversion

The comparison below puts the R-1234yf results next to the R-134a baseline. The eight
questions from the assignment are answered after the tables.

#### Pressures

| Quantity | R-134a | R-1234yf | Change |
|---|---|---|---|
| Evaporator pressure (bar abs) | 3.626 | 3.731 | +2.9% (+0.105 bar) |
| Condenser pressure (bar abs) | 13.189 | 13.023 | −1.3% (−0.166 bar) |
| Compressor pressure ratio | 3.64 | 3.49 | −4.1% |

#### Performance

| Quantity | R-134a | R-1234yf | Change |
|---|---|---|---|
| Refrigeration effect (kJ/kg) | 129.20 | 96.67 | −25.2% |
| Refrigerant mass flow rate (kg/s) | 0.05031 | 0.06724 | +33.7% |
| Compressor discharge enthalpy (kJ/kg) | 286.22 | 395.94 | N/A |
| Compressor power (kW) | 1.79 | 1.98 | +10.5% (+0.19 kW) |
| Cooling COP | 3.63 | 3.29 | −9.5% |
| Condenser heat rejection (kW) | 8.29 | 8.48 | +2.3% (+0.19 kW) |
| Compressor inlet volume flow (m³/s) | 0.002830 | 0.003243 | +14.6% |
| Compressor inlet volume flow (m³/h) | 10.19 | 11.68 | +14.6% |

The discharge enthalpy has no percent change: the two tables measure enthalpy from
different reference points, so a percent comparison would be meaningless.

1. **Mass flow rate:** up 33.7%, from 0.05031 to 0.06724 kg/s. Each kilogram of R-1234yf
   absorbs only 96.67 kJ in the evaporator against 129.20 kJ/kg for R-134a, so the loop has
   to push a third more mass around to deliver the same 6.50 kW.
2. **Compressor inlet volume flow:** up 14.6%, from 10.19 to 11.68 m³/h (0.002830 to
   0.003243 m³/s). Even though R-1234yf vapor is denser at 5 °C (v<sub>1</sub> = 0.048235 vs.
   0.05625 m³/kg), the 33.7% jump in mass flow rate outweighs the smaller specific volume.
3. **Compressor displacement:** with speed and volumetric efficiency unchanged,
   V̇<sub>1</sub> = η<sub>v</sub>V<sub>d</sub>N, so the displacement ratio equals the
   volume-flow ratio: V<sub>d,yf</sub> / V<sub>d,134a</sub> = 11.68 / 10.19 = 1.146. The
   compressor displacement must increase by 14.6% to maintain the same 6.50 kW cooling capacity.
4. **Compressor power:** up 10.5% (+0.19 kW, from 1.79 to 1.98 kW).
5. **Cooling COP:** down 9.5%, from 3.63 to 3.29. The same 6.50 kW of cooling now costs
   1.98 kW of compressor work instead of 1.79 kW.
6. **Condenser heat rejection:** up 2.3%, from 8.29 to 8.48 kW. Everything the compressor
   adds ends up as heat at the condenser.
7. **Operating pressures:** the evaporator pressure rises 0.105 bar (+2.9%, 3.626 to 3.731 bar
   absolute) and the condenser pressure falls 0.166 bar (−1.3%, 13.189 to 13.023 bar absolute),
   leaving the pressure ratio 4.1% lower at 3.49 instead of 3.64. Nothing about the pressures
   forces a redesign.
8. **Why the compressor and expansion valve may need changes:** this is a flow problem, not
   a pressure problem. The compressor needs 14.6% more suction volumetric flow and 10.5% more
   power to deliver the same cooling capacity. A drop-in R-134a compressor running at the same
   speed will under-deliver unless its displacement is increased (or its speed is raised), and
   it must also handle the slightly higher shaft power. Because isentropic compression (state
   2s) ends inside the saturation dome, ensuring adequate suction superheat in real operation
   is important to avoid liquid slugging. The expansion valve must pass 33.7% more mass flow
   across a slightly smaller pressure drop (9.29 bar rather than 9.56 bar), while managing a
   higher flash-gas quality at the outlet (x<sub>4</sub> = 0.396 vs. 0.329). An unmodified
   R-134a expansion valve would likely be undersized and restrict flow, starving the evaporator.
   Both parts have to be resized, even though the cooling duty and the evaporator temperature
   never change.
