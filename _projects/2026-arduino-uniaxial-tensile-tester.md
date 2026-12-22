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
role: "I printed and assembled rig components, wired the stepper motor and HX711 load cell, and worked on calibration, Arduino C++ control, and stress–strain analysis."
key_result: "Rubber’s apparent modulus increased from 1.45 to 2.73 MPa across the tested motor settings."
---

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

**Operating sketch.** Pressing Enter in the serial monitor starts the test. The loop uses `millis()` to schedule motor commands and force reads, issuing commands in **five-step increments** and targeting one load record every **200 ms**. The motor is set to **7 RPM**, and the default run ends after **512 forward steps**. It then commands the same step count in reverse to return to the starting position. The force record averages 10 consecutive HX711 readings and is written as tab-separated elapsed time, elongation, and load for spreadsheet analysis.

**Timing limitation.** The sketch timestamps each record before taking the 10-reading average. Those reads block the main loop, so the next motor command waits for the average to finish. The 200 ms interval is a logging target. Once the first conversion is ready, the other nine take about **900 ms at 10 samples/s** or **113 ms at 80 samples/s**, before code and serial overhead. [HX711 datasheet](https://datasheet.lcsc.com/lcsc/Avia-Semicon-Xiamen-HX711_C43656.pdf#page=4)

The report summarizes elapsed time but does not include timestamp-by-timestamp logs or the HX711 rate setting. The comparison below uses programmed motor settings, with actual motion and logging cadence subject to those delays.

**Displacement estimate.** The firmware converts commanded steps to millimeters using the circumference of the **15 mm drive gear** and **2,048 steps per revolution**. That gives about **0.023 mm per step**, or **11.8 mm of nominal travel** in the default run. This is an open-loop estimate from the commanded steps. The load column is logged in grams of mass-equivalent, then converted to newtons during analysis.

[Calibration sketch]({{ '/assets/code/uniaxial-tester/load_cell_basic_calibrate.ino' | relative_url }}) · [Operating sketch]({{ '/assets/code/uniaxial-tester/Uniaxial_Stretcher_Operating_Code.ino' | relative_url }})

## Stress–strain analysis

We tested rubber and chicken skin at **programmed motor command intervals of 50, 35, and 20 ms**, with three runs per material at each setting. We calculated **engineering stress** from measured force and initial cross-sectional area, and **engineering strain** from estimated extension and initial gauge length. We aligned the three runs by displacement and fitted the linear region of the averaged stress–strain curve to estimate the apparent Young’s modulus. The error bars show one standard deviation from the three individual run estimates.

<figure class="my-4">
  <img class="img-fluid rounded-3" src="{{ '/assets/images/uniaxial-tester/tensile-modulus-by-setting.webp' | relative_url }}" width="1200" height="672" loading="lazy" alt="Reported Young’s modulus for rubber and chicken skin at programmed motor intervals of 50, 35, and 20 milliseconds. Both increase across the three settings. Error bars show one standard deviation.">
  <figcaption class="small mt-2">Apparent modulus by programmed motor setting, with three runs per material and setting. Values and standard deviations come from Tables 1 and 2 of the lab report.</figcaption>
</figure>

| Programmed interval | Rubber, MPa (estimate ± SD) | Chicken skin, MPa (estimate ± SD) |
| --- | ---: | ---: |
| 50 ms | 1.453 ± 0.079 | 0.611 ± 0.01 |
| 35 ms | 1.687 ± 0.002 | 1.338 ± 0.07 |
| 20 ms | 2.728 ± 0.001 | 3.342 ± 0.63 |

A longer test on thin plastic film showed yielding and permanent deformation, with a visually estimated yield stress of **about 8.9 MPa**. We identified load-cell zero drift and residual stretch in reused tissue as two sources of variability. Comparing repeated trials highlighted the importance of verifying the tare and resetting the specimen's starting gauge length between runs.
