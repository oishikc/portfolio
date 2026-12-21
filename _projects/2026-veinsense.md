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
imagealt: "Catheter CAD model showing the central fluid channel and four circumferential electrode seats"
---

**My role.** As an R&D member of Cornell's Biomedical Device Project Team, I helped fabricate the catheter sensor assembly, verify the impedance signal chain, and troubleshoot electrical faults. I also worked on **polyvinyl alcohol (PVA) formulation testing and tissue-phantom characterization** for the team's bench studies.

## The design challenge

IV infiltration happens when fluid leaves a vein and enters the surrounding tissue. We built VeinSense to investigate whether the fluid changes the local electrical impedance enough to measure with a sensor integrated into the catheter. Impedance describes how strongly a material opposes an alternating electrical signal.

## Why we used four electrodes

The catheter CAD uses four circumferential electrode seats near the tip and leaves a central channel for fluid delivery. In the **tetrapolar** design, the outer electrode pair applies an alternating excitation signal and the inner pair measures the resulting voltage. Separating excitation from voltage sensing reduces the effect of electrode contact impedance on the measurement.

I worked on copper-tape electrode rings for a flexible, 3D-printed TPU shaft and polyimide flex-circuit lead routing. The bench setup used an impedance analyzer front end, Arduino Uno firmware, and Raspberry Pi data processing. I used an oscilloscope, digital multimeter, bench supply, and signal generator to check the signal path and document faults for the next design iteration.

## PVA formulation testing and phantom characterization

<div class="row g-4 my-3 align-items-start">
  <div class="col-12 col-md-7">
    <p>To test the setup on the bench, our team built tissue phantoms, or physical models that mimic aspects of tissue. We used molded PVA cryogel around an alginate model vessel.</p>
    <p>I helped compare <strong>two PVA formulations, 9.1 and 10.5 wt% PVA</strong>, and characterize them with preliminary impedance measurements. These trials were run without fluid flow to establish a baseline. Repeat readings varied in one formulation, which highlighted the need to control probe placement and verify measurement repeatability before running a controlled infiltration test.</p>
  </div>
  <figure class="col-12 col-md-5 mb-0">
    <img class="img-fluid rounded-3" src="{{ '/assets/images/veinsense/phantom-bench.jpg' | relative_url }}" width="550" height="984" loading="lazy" alt="Early wired catheter prototype connected to a measurement board in a tissue-phantom bench setup">
    <figcaption class="small mt-2">Early prototype setup for collecting baseline impedance readings in a tissue phantom.</figcaption>
  </figure>
</div>
