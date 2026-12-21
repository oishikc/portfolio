---
layout: project
title: "SmartDose: Medication Reminder Device"
description: "A retrofit prototype that fits existing prescription vials, gives light and sound reminders, and records when the bottle was last opened."
technologies:
  - Fusion 360
  - 3D printing
  - Arduino
  - EasyEDA
image: /assets/images/smartdose/angled-cover.jpg
imagealt: "Angled SmartDose CAD render showing the prescription vial, its strap-mounted attachments, and the blue electronics enclosure"
---

**My role.** I worked with two teammates on Cornell's Biomedical Device Project Team. I designed the modular mounts in Fusion 360, prototyped four 3D-printed components, and engineered the Arduino-based bottle-opening detector.

<dl class="row row-cols-1 row-cols-sm-3 g-3 my-4 pb-3 border-bottom" aria-label="Prototype results">
  <div class="col">
    <dt class="fs-3">98%</dt>
    <dd class="mb-0">Detection accuracy across 200 simulated open and close cycles</dd>
  </div>
  <div class="col">
    <dt class="fs-3">5+ vial sizes</dt>
    <dd class="mb-0">Fit with tool-free installation in under 20 seconds</dd>
  </div>
  <div class="col">
    <dt class="fs-3">25% less material</dt>
    <dd class="mb-0">After refining the printed components</dd>
  </div>
</dl>

## Designing around an existing bottle

We designed SmartDose for older adults who prefer a stand-alone reminder and want to keep using their existing prescription vials. I separated the design into a magnet mount on the cap, a sensor mount on the bottle, and an enclosure for the electronics. Adjustable hook-and-loop straps let the mounts fit different vial diameters without drilling or replacing the cap. I used tolerance analysis to refine the printed parts and account for component fit and assembly clearance.

<div class="row g-3 my-4 align-items-start">
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid rounded-3" src="{{ '/assets/images/smartdose/sensor-mount.jpg' | relative_url }}" width="1050" height="620" loading="lazy" alt="CAD model of the reed-switch holder with its sliding cover partly open">
    <figcaption class="small mt-2">The modular sensor mount has a sliding cover for assembly.</figcaption>
  </figure>
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid rounded-3" src="{{ '/assets/images/smartdose/printed-enclosure.jpg' | relative_url }}" width="750" height="1000" loading="lazy" alt="Black 3D-printed SmartDose electronics enclosure on a workbench">
    <figcaption class="small mt-2">The printed enclosure for the controller and reminder electronics.</figcaption>
  </figure>
</div>

## Sensing and reminders

A magnet on the cap changes the state of a reed switch as it moves away from the bottle. An Arduino Nano reads the switch, and a real-time clock provides timestamps for opening events and triggers the planned LED and buzzer reminders. The opening log gives the user a record of bottle access.

<figure class="my-4">
  <img class="img-fluid rounded-3" src="{{ '/assets/images/smartdose/board-layout.jpg' | relative_url }}" width="1150" height="661" loading="lazy" alt="EasyEDA board layout showing the Arduino Nano footprint and routing to the sensor, clock, LED, and buzzer connectors">
  <figcaption class="small mt-2">The EasyEDA layout brings the controller and peripheral connections onto one board.</figcaption>
</figure>

## What I would test next

The simulated cycles established a baseline for the sensor. The next test would vary cap rotation and strap alignment to see how reliably the prototype can distinguish a partial turn from cap removal. I would also measure the integrated prototype's power draw and discharge time against the seven-day battery life goal.
