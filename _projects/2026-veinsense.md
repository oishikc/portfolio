---
layout: project
title: "VeinSense: Bioimpedance-Sensing IV Catheter Prototype"
description: "A catheter prototype that uses electrical impedance to investigate IV infiltration, with a focus on sensor integration and tissue-phantom testing."
technologies:
  - Bioimpedance sensing
  - Flexible prototyping
  - Embedded systems
  - Bench testing
image: /assets/images/veinsense/catheter-cad.jpg
image_fit: contain
imagealt: "Catheter CAD model showing the central fluid channel and four circumferential electrode seats"
role: "I helped fabricate the four-electrode catheter prototype, troubleshoot the bioimpedance signal chain, and characterize PVA tissue phantoms for Cornell’s Biomedical Device Project Team."
key_result: "Measured baseline impedance under no-flow conditions in two PVA tissue phantom formulations."
---

## The design challenge

IV infiltration happens when fluid leaves a vein and enters the surrounding tissue. We built VeinSense to investigate whether the fluid changes the local electrical impedance enough to measure with a sensor integrated into the catheter. Impedance describes how strongly a material opposes an alternating electrical signal.

## Why we used four electrodes

The catheter CAD uses four circumferential electrode seats near the tip and leaves a central channel for fluid delivery. In the **tetrapolar** design, the outer electrode pair applies an alternating excitation signal and the inner pair measures the resulting voltage. Separating excitation from voltage sensing reduces the effect of electrode contact impedance on the measurement.

I worked on copper-tape electrode rings for a flexible, 3D-printed TPU shaft and polyimide flex-circuit lead routing.

## Impedance measurement hardware

The bench setup used an AD5933 impedance analyzer front end, Arduino Uno firmware, and Raspberry Pi data processing. I used an oscilloscope, digital multimeter, bench supply, and signal generator to check the signal path and document faults for the next design iteration.

<figure class="my-4">
  <a href="{{ '/assets/images/veinsense/impedance-front-end.png' | relative_url }}" aria-label="Open the full-size AD5933 circuit diagram and breadboard photo">
    <img class="img-fluid rounded-3" src="{{ '/assets/images/veinsense/impedance-front-end.png' | relative_url }}" width="1002" height="422" loading="lazy" alt="Annotated AD5933 circuit schematic beside a breadboard, with matching colors for the signal conditioning and measurement blocks">
  </a>
  <figcaption class="small mt-2">The color-coded schematic and breadboard show how the circuit conditions the excitation signal and measures voltage and current.</figcaption>
</figure>

## PVA formulation testing and phantom characterization

To test the setup on the bench, our team built tissue phantoms, or physical models that mimic aspects of tissue. We used molded PVA cryogel around an alginate model vessel.

I helped compare **two PVA formulations, 9.1 and 10.5 wt% PVA**, and characterize them with preliminary impedance measurements. These preliminary readings were collected without fluid flow.

| PVA formulation | Probe angle from surface normal | Recorded impedance |
| --- | ---: | ---: |
| 9.1 wt% | Unrecorded | 9.59067 kΩ |
| 9.1 wt% | Unrecorded | 0.13174 kΩ |
| 10.5 wt% | 30° | 9.57557 kΩ |
| 10.5 wt% | 30° | 9.58242 kΩ |
| 10.5 wt% | 0° | 9.70327 kΩ |

The team recorded a large discrepancy between the two 9.1 wt% readings. These are individual bench readings, so the next step was to verify measurement repeatability at a fixed probe angle and placement before comparing formulations or running a controlled infiltration test.

<div class="row g-3 my-4 align-items-start">
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid w-100 rounded-3" style="aspect-ratio:3/4;object-fit:cover;object-position:center 65%;" src="{{ '/assets/images/veinsense/phantom-bench.jpg' | relative_url }}" width="550" height="984" loading="lazy" alt="Early wired catheter prototype connected to a measurement board in a tissue-phantom bench setup">
    <figcaption class="small mt-2">Early setup for collecting baseline impedance readings.</figcaption>
  </figure>
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid w-100 rounded-3" style="aspect-ratio:3/4;object-fit:cover;" src="{{ '/assets/images/veinsense/phantom-bench-blue.png' | relative_url }}" width="273" height="375" loading="lazy" alt="Wired catheter prototype inserted into a gel phantom in a blue container during bench testing">
    <figcaption class="small mt-2">The wired catheter prototype positioned in a gel phantom during bench testing.</figcaption>
  </figure>
</div>
