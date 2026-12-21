---
layout: project
title: "Portable Vitamin A Testing for Fortified Cooking Oil"
description: "A microfluidic sample chip and camera-based fluorescence reader for checking vitamin A levels in fortified cooking oil in the field."
technologies:
  - Microfluidics
  - Fusion 360
  - Fluorescence imaging
  - Raspberry Pi and Arduino
image: /assets/images/vitamin-a/reader-camera-and-chip.jpg
imagealt: "Photo of the vitamin A reader, with the camera above the sample area and the chip guide extending from the right"
image_position: "50% 25%"
---

**My role.** As an undergraduate researcher in Cornell's Erickson Lab, I design and prototype the microfluidic sample chip for a portable vitamin A reader. The project aims to make fortification quality checks easier to perform in rural African settings. My work spans chip design, bench testing against a laboratory reference, and building the pilot devices.

<dl class="row row-cols-1 row-cols-sm-3 g-3 my-4 pb-3 border-bottom" aria-label="Project milestones">
  <div class="col">
    <dt class="fs-3">±4% error</dt>
    <dd class="mb-0">Reader compared with HPLC in serial-dilution tests</dd>
  </div>
  <div class="col">
    <dt class="fs-3">12 interviews</dt>
    <dd class="mb-0">Stakeholder feedback translated into design requirements</dd>
  </div>
  <div class="col">
    <dt class="fs-3">5 pilot units</dt>
    <dd class="mb-0">Raspberry Pi and Arduino fleet in development</dd>
  </div>
</dl>

## Microfluidic chip design

I designed a two-piece chip in **Fusion 360** and iterated the base and lid using **stereolithography (SLA) 3D printing**. Oil enters through a loading port and travels along a porous strip by capillary action. The strip sits in a recessed path, and the lid exposes a defined area for the camera. I designed the housing to seat snugly in the reader so the optical window lands in the same part of the frame on each insertion.

The chip is designed to standardize the oil volume presented to the reader and remove manual pipetting from the field workflow. Simplifying that step would reduce opportunities for handling errors, shorten training, and cut plastic pipette-tip waste.

<figure class="my-4">
  <img class="img-fluid rounded-3" src="{{ '/assets/images/vitamin-a/oil-wick-cad.png' | relative_url }}" width="1400" height="780" loading="lazy" alt="CAD render of the oil-wicking chip base and lid, showing the recessed strip path, loading port, and optical window">
  <figcaption class="small mt-2">CAD render of the two-piece wicking chip, with the lid and base shown separately.</figcaption>
</figure>

## Choosing the wicking material

I screened **six porous substrates** using 50 µL of fortified coconut oil and five trials per material. Filter paper wicked **44.4 ± 4.0 mm** and nitrocellulose wicked **47.4 ± 6.0 mm** in five minutes. Both averaged within the 40–50 mm target. Filter paper had the tightest spread and no observed spillage, making it the preferred candidate for the next chip iteration. This screen used one oil lot at room temperature.

<figure class="my-4">
  <a href="{{ '/assets/images/vitamin-a/wicking-results.png' | relative_url }}" aria-label="Open the full-size wicking results chart">
    <img class="img-fluid rounded-3" src="{{ '/assets/images/vitamin-a/wicking-results.png' | relative_url }}" width="1500" height="840" loading="lazy" alt="Wicking comparison across six materials. Filter paper and nitrocellulose were the only materials whose average reached the 40 to 50 millimeter target.">
  </a>
  <figcaption class="small mt-2">Mean wicking distance for each substrate. Points show individual trials and error bars show sample standard deviation.</figcaption>
</figure>

## How the camera reads the sample

<figure class="my-4">
  <div class="position-relative overflow-hidden rounded-3" style="aspect-ratio: 11 / 10;">
    <img class="w-100 h-100" style="object-fit: cover; object-position: center top;" src="{{ '/assets/images/vitamin-a/reader-camera-and-chip.jpg' | relative_url }}" width="1080" height="1440" loading="lazy" alt="Close-up of the actual vitamin A reader, with the camera and lens at upper left and the horizontal chip guide extending from the lower right">
    <span class="position-absolute translate-middle rounded-pill px-2 fw-bold border border-dark" style="left: 27%; top: 25%; color: #14252d; background: #b9e8ff;" aria-hidden="true">1</span>
    <span class="position-absolute translate-middle rounded-pill px-2 fw-bold border border-dark" style="left: 79%; top: 77%; color: #271c0d; background: #ffda82;" aria-hidden="true">← 2</span>
  </div>
  <figcaption class="small mt-2">
    <strong>1. Camera and lens.</strong> The camera is mounted above the sample area and looks down at the chip's optical window.<br>
    <strong>2. Chip guide.</strong> The chip slides in from the right along the lower guide until its window sits beneath the camera.
  </figcaption>
</figure>

1. **Illuminate.** The reader excites the sample so vitamin A fortificant in the oil emits fluorescence. The chip positions the sample window in the camera's field of view.
2. **Capture.** The camera records a sequence of images. The software measures pixel intensity in the sample region, including the green and blue channels, and tracks how the signal changes over time.
3. **Calibrate.** The reader uses a calibration built from known concentrations to interpret the fluorescence signal. For the wicking chip, I check the empty chip and unfortified oil first so that background from the strip and housing can be separated from the fortified-oil signal.

## Validation and pilot build

I compared the reader with **high-performance liquid chromatography (HPLC)** using a serial dilution series and measured **±4% error** in those tests. That result is for the reader comparison. The wicking chip has its own checks for sample delivery, camera alignment, and background fluorescence as the design moves beyond the existing well chip.

I turned findings from **12 customer-discovery interviews** into quality-control requirements that shaped the next prototype. I'm also building a **five-unit Raspberry Pi and Arduino pilot fleet**, benchmarking wireless options, and testing whether the units retain data reliably when power is interrupted.
