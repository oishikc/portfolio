---
layout: project
title: "SmartDose: Medication Reminder Device"
description: "A prototype attachment designed to add scheduled reminders and bottle-access tracking to existing prescription vials."
technologies:
  - Fusion 360
  - FDM prototyping
  - Arduino / C++
  - EasyEDA
image: /assets/images/smartdose/angled-cover.jpg
imagealt: "Angled SmartDose CAD render showing the prescription vial, its strap-mounted attachments, and the blue electronics enclosure"
role: "I designed the tool-free Fusion 360 mounts, prototyped four printed components, and developed the Arduino-based bottle-opening detector."
key_result: "98% bottle-opening detection accuracy across 200 simulated cycles."
---

<dl class="row row-cols-1 row-cols-sm-3 g-3 my-4 pb-3 border-bottom" aria-label="Prototype results">
  <div class="col">
    <dt class="fs-3">98%</dt>
    <dd class="mb-0">Detection accuracy across 200 simulated open and close cycles</dd>
  </div>
  <div class="col">
    <dt class="fs-3">5+ vial sizes</dt>
    <dd class="mb-0">Fit checks across vial sizes, with a reported tool-free install time under 20 seconds</dd>
  </div>
  <div class="col">
    <dt class="fs-3">25% less material</dt>
    <dd class="mb-0">Reported across four FDM components, with 95% print success</dd>
  </div>
</dl>

## Mechanical design and trade-offs

We designed SmartDose for people who want a stand-alone medication reminder that fits their existing prescription vial. I split the design into three modules: a cap-mounted magnet holder, a bottle-mounted sensor holder, and a separate electronics enclosure. The modules can be repositioned or revised independently, which makes it easier to adjust the sensor alignment and reuse the enclosure.

I chose rigid PLA for FDM prototyping and used adjustable 15 mm hook-and-loop straps to accommodate different vial diameters. The straps provide the adjustment and keep the original cap in use. In Fusion 360, I modeled a covered pocket to retain the **6 × 3 mm neodymium magnet**, strap slots, a cable exit, and a sliding cover for the reed-switch holder. I used tolerance analysis to set assembly clearances and planned fit checks with calipers before locking the dimensions.

<div class="row g-3 my-4 align-items-start">
  <div class="col-12 col-sm-6 d-flex flex-column gap-3">
    <figure class="mb-0">
      <img class="img-fluid rounded-3" src="{{ '/assets/images/smartdose/sensor-mount.jpg' | relative_url }}" width="1050" height="620" loading="lazy" alt="CAD model of the reed-switch holder with its sliding cover partly open">
      <figcaption class="small mt-2">The modular sensor mount has a sliding cover for assembly.</figcaption>
    </figure>
    <figure class="mb-0">
      <img class="img-fluid rounded-3" src="{{ '/assets/images/smartdose/magnet-holder.jpg' | relative_url }}" width="978" height="631" loading="lazy" alt="CAD model of the cap magnet holder with a round pocket and two strap slots">
      <figcaption class="small mt-2">The cap mount has a recessed pocket for the neodymium magnet and slots for the strap.</figcaption>
    </figure>
  </div>
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid rounded-3" src="{{ '/assets/images/smartdose/printed-enclosure.jpg' | relative_url }}" width="750" height="1000" loading="lazy" alt="Black 3D-printed SmartDose electronics enclosure on a workbench">
    <figcaption class="small mt-2">The printed enclosure for the controller and reminder electronics.</figcaption>
  </figure>
</div>

## Embedded hardware and sensing

We selected the **MC-38 magnetic reed switch** because its passive two-wire contact can feed a digital input on the **Arduino Nano Every** using the internal pull-up resistor. When the cap magnet moves far enough away, the contact changes state. That gives the controller a digital signal without requiring an analog sensor interface.

The **embedded C++ firmware design** uses a state machine to distinguish a closed cap, a possible opening, and a qualified access event. Debouncing filters brief switch chatter, and a sustained transition qualifies the event for a timestamp. A **DS3231 real-time clock** communicates over **I²C**, supplies the time for the access log, and supports scheduled LED and buzzer alerts. An opening event represents probable bottle access.

Our **EasyEDA** board layout documents the Arduino connections for the sensor, clock, and alerts. The proposed rechargeable architecture uses a protected LiPo cell, USB-C charging with power-path management, and a regulated 5 V supply. We planned to verify sensing and reminders on USB power before integrating the battery.

<figure class="my-4">
  <img class="img-fluid rounded-3" src="{{ '/assets/images/smartdose/board-layout.jpg' | relative_url }}" width="1150" height="661" loading="lazy" alt="EasyEDA board layout showing the Arduino Nano footprint and routing to the sensor, clock, LED, and buzzer connectors">
  <figcaption class="small mt-2">The EasyEDA board layout shows the Arduino footprint and connections for the sensor, real-time clock, LED, and buzzer.</figcaption>
</figure>

## Bench results and physical validation

I recorded **98% bottle-opening detection accuracy over 200 simulated open/close cycles**. The available test summary does not specify how the cap-state changes were generated. To verify the hardware on a vial, I would pair each observed cap action with the Arduino log and tally correct detections, missed openings, and false triggers. A software-input test can separately check the event-classification code.

I would document the three mechanical figures alongside the prototype build log using these checks:

- **25% material savings.** Compare the initial and final mass of the same four FDM parts, using either slicer estimates or weighed parts consistently. Divide the mass saved by the initial mass.
- **95% print success.** Count usable parts over all print attempts, using fit and visible warping as acceptance criteria.
- **Under 20 seconds to install.** Time from loose parts to working alignment across the supported vial sizes and report the trial count, median, and slowest install.

## What I would test next

The next test would measure **rotational false positives** across different vial designs. A threaded cap can carry the magnet out of range before the cap comes off. I would vary the rotation angle, magnet-to-sensor gap, and strap alignment, then count false positives separately from missed openings. I would also check that the mounts preserve normal child-resistant cap operation.

For the rechargeable build, the design targets were **seven days per charge** and **under $65 in prototype materials**. I would measure current draw in idle, alert, and logging states and run a discharge test to see whether the power system could meet the endurance target.
