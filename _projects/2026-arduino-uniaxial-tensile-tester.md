---
layout: project
title: "Arduino-Controlled Uniaxial Tensile Tester"
description: "A 3D-printed test rig that combines stepper-driven displacement, load-cell instrumentation, and Arduino firmware to measure material response under tension."
technologies:
  - Additive manufacturing
  - Electromechanical assembly
  - Arduino C++
  - Materials testing
image: /assets/images/uniaxial-tester/assembled-rig-photo.webp
imagealt: "Assembled uniaxial tensile tester with a printed frame, stepper motor, load cell, and wired electronics"
image_position: "50% 25%"
hero_image_position: "50% 20%"
---

**My role.** In a four-person biomechanics lab team, I worked across the build and test process. I printed and assembled parts of the tensile rig, wired the motor and force sensor, and worked with the Arduino C++ firmware used to calibrate the load cell, run the motor, and log test data. I also helped turn the measurements into stress–strain curves and compare the materials' response at different loading rates.

## Mechanical design and 3D printing

The rig applies **uniaxial tension** by moving one clamp along a printed linear guide while the opposite clamp transfers force to a **5 kg load cell**. I assembled the printed base, guide track, slider, motor housing, drive gear, load-cell mount, and specimen clamps. The printed drive gear translates stepper rotation into linear travel. I checked that the slider moved freely and aligned the load cell and clamps with the direction of pull to reduce binding and off-axis loading.

<figure class="my-4">
  <a href="{{ '/assets/images/uniaxial-tester/component-layout-original.png' | relative_url }}" aria-label="Open the full-size labeled breakdown of the tensile tester">
    <img class="img-fluid d-block rounded-3" src="{{ '/assets/images/uniaxial-tester/component-layout-original.png' | relative_url }}" width="622" height="397" loading="lazy" alt="Labeled tensile tester components including the slider, specimen clamps, stepper motor and driver, load-cell housing, HX711, Arduino, and power supply">
  </a>
  <figcaption class="small mt-2">Mechanical and electrical component layout before final assembly.</figcaption>
</figure>

## Wiring and force instrumentation

The **28BYJ-48 stepper motor** runs through a driver board so the Arduino logic pins control the coil sequence. The **HX711 amplifier and ADC** reads the small differential signal from the load cell's strain-gauge bridge and sends digitized readings to the Arduino. I wired the controller, sensor, and motor driver to a common ground and routed 5 V to the amplifier and driver from the power board.

| Connection | Arduino interface | Function |
| --- | --- | --- |
| HX711 data and clock | D2 and D3 | Read digitized load-cell samples |
| Stepper driver inputs | D8–D11 | Energize the motor coils in sequence |
| Power and ground | 5 V supply and common ground | Power the amplifier and driver and provide a shared signal reference |

<div class="row g-3 my-4 align-items-start">
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid w-100 rounded-3" style="aspect-ratio: 1; object-fit: cover; object-position: center 55%;" src="{{ '/assets/images/uniaxial-tester/wiring-top-view.webp' | relative_url }}" width="1320" height="1760" loading="lazy" alt="Overhead photo of the protoboard and the wired Arduino, stepper driver, and load-cell interface">
    <figcaption class="small mt-2">Top view of the controller and sensor wiring.</figcaption>
  </figure>
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid w-100 rounded-3" style="aspect-ratio: 1; object-fit: cover; object-position: center 55%;" src="{{ '/assets/images/uniaxial-tester/wiring-angled-view.webp' | relative_url }}" width="1320" height="1760" loading="lazy" alt="Angled photo showing the motor and load-cell leads routed into the protoboard beside the printed frame">
    <figcaption class="small mt-2">Motor and load-cell leads routed back to the control board.</figcaption>
  </figure>
</div>

## Arduino firmware and load-cell calibration

**Calibration sketch.** The HX711 is first tared with no load. A known **500 g** reference mass is then applied, and the calibration sketch averages 10 readings each time it reports a value. The raw reading divided by the known mass gives a scale factor in counts per gram. The operating sketch applies **420.5545 counts per gram** with `scale.set_scale()` and tares again just before the run to set the zero-load baseline.

**Operating sketch.** Pressing Enter in the serial monitor starts the test. The loop uses `millis()` to schedule motor commands and force reads, issuing commands in **five-step increments** and targeting one load record every **200 ms**. The motor is set to **7 RPM**, and the default run ends after **512 forward steps**. It then commands the same step count in reverse to return to the starting position. The force record averages 10 HX711 readings and is written as tab-separated elapsed time, elongation, and load for spreadsheet analysis.

**Displacement estimate.** The firmware converts commanded steps to millimeters using the circumference of the **15 mm drive gear** and **2,048 steps per revolution**. That gives about **0.023 mm per step**, or **11.8 mm of nominal travel** in the default run. This is an open-loop estimate from the commanded steps. The load column is logged in grams of mass-equivalent, then converted to newtons during analysis.

[Calibration sketch]({{ '/assets/code/uniaxial-tester/load_cell_basic_calibrate.ino' | relative_url }}) · [Operating sketch]({{ '/assets/code/uniaxial-tester/Uniaxial_Stretcher_Operating_Code.ino' | relative_url }})

## Stress–strain analysis

We tested rubber and chicken skin at **50, 35, and 20 ms motor step intervals**, with three runs per setting. We measured the initial clamp spacing and specimen cross section, converted the logged readings to force, and calculated **engineering stress** as force divided by initial area and **engineering strain** as elongation divided by initial gauge length. We estimated **Young's modulus** from the slope of the initial linear region.

| Specimen | Slowest setting | Fastest setting | Observed response |
| --- | ---: | ---: | --- |
| Rubber | 1.45 MPa | 2.73 MPa | Higher apparent stiffness at the faster setting |
| Chicken skin | 0.61 MPa | 3.34 MPa | Higher apparent stiffness at the faster setting |

A longer test on thin plastic film showed yielding and permanent deformation, with a visually estimated yield stress of **about 8.9 MPa**. We identified load-cell zero drift and residual stretch in reused tissue as two sources of variability. Comparing repeated trials highlighted the importance of verifying the tare and resetting the specimen's starting gauge length between runs.
