---
layout: project
title: "VoluSip: Controlled-Sip Drinking Cup for Dysphagia"
description: "A gravity-fed cup concept for people with swallowing difficulties, designed to dispense 5 mL sips without returning the cup upright between sips."
technologies:
  - Mechanical design
  - CAD
  - Fluid mechanics
image: /assets/images/volusip/cup-body.webp
image_fit: contain
imagealt: "CAD rendering of the VoluSip cup body with two handles and a threaded opening"
role: "I contributed to the dispensing mechanism’s design criteria and engineering analysis, and evaluated regulatory and manufacturing considerations."
key_result: "Sized a gravity-fed tipping bucket for a 5 mL sip and defined a 5 ± 1 mL bench-test acceptance range."
---

## The design challenge

For people with dysphagia, or difficulty swallowing, managing how much liquid arrives at once can make drinking more demanding. We wanted to meter each sip and give the user a pause between sips while allowing them to hold the cup at a comfortable tilt.

## How the mechanism works

1. Water from the reservoir passes through a small opening that slows the flow into the lid.
2. A pivoting bucket fills to a set volume, then tips and releases the water toward the spout.
3. The bucket resets and refills while the cup stays tilted. The mechanism runs on gravity.

{% include volusip-cycle.html %}

We sized the bucket for a **5 mL sip** and used a gravity-flow estimate to size the opening for a **roughly two-second refill at maximum fill**. Because the driving pressure falls as the reservoir empties, fill level is a variable the design would need to account for in bench testing.

![Exploded CAD view of the lid showing the conical tipping bucket between two chamber plates]({{ '/assets/images/volusip/tipping-mechanism.webp' | relative_url }})

The cup body uses two handles for a two-handed grip. An internal ramp directs water toward the lid at a shallower tilt. The threaded lid houses the metering chambers and the spout.

![Cross-section of the cup body showing the internal ramp and threaded rim]({{ '/assets/images/volusip/cup-section.webp' | relative_url }})

![CAD rendering of the assembled threaded lid with its drinking spout]({{ '/assets/images/volusip/lid.webp' | relative_url }})

## What we delivered

Our team produced a CAD assembly, sizing calculations, and a design history file that linked the user need to measurable requirements. The proposed bench tests called for measuring sip volume against a **5 ± 1 mL** acceptance range and checking reset timing, leakage, and repeatability. These were validation criteria for the concept.
