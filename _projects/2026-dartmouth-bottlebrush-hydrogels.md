---
layout: project
title: "Bottlebrush Hydrogels for Local Drug Delivery"
description: "Dartmouth Cancer Center research on how polymer architecture and gel formulation affect drug release for a proposed local delivery system."
technologies:
  - Polymer biomaterials
  - ROMP
  - Rheometry
  - HPLC and SEM
image: /assets/images/dartmouth-hydrogels/bottlebrush-architecture.jpg
imagealt: "Diagram comparing terminal and branched bottlebrush architectures, with drug positioned either at the side-chain ends or closer to the backbone"
role: "During my Dartmouth POWERED fellowship, I synthesized and characterized bottlebrush gels, measured drug release by HPLC, and earned Best Project Pitch at NH-INBRE."
key_result: "At 48 hours, mean dexamethasone release was 50% for terminal gels and 37% for branched gels at 10% polymer content (n = 2 per group)."
---

<dl class="row row-cols-1 row-cols-sm-3 g-3 my-4 pb-3 border-bottom" aria-label="Project highlights">
  <div class="col">
    <dt class="fs-3">6+ formulations</dt>
    <dd class="mb-0">Stimuli-responsive hydrogel and cryogel scaffolds</dd>
  </div>
  <div class="col">
    <dt class="fs-3">4 benchmarks</dt>
    <dd class="mb-0">Commercial gels compared for mechanics and model-protein release</dd>
  </div>
  <div class="col">
    <dt class="fs-3">50% vs. 37%</dt>
    <dd class="mb-0">Mean dexamethasone release at 48 hours, terminal vs. branched at 10% polymer content (n = 2 per group)</dd>
  </div>
</dl>

## The research question

Our team explored a local delivery material for dexamethasone, an anti-inflammatory drug, as part of research on how to manage inflammation around a tumor resection site. The engineering question was whether changing **where the drug sits on the polymer** or **how much polymer is in the gel** could tune release over time. The project evaluated these questions in bench assays.

## Designing and characterizing the gels

A bottlebrush polymer has a backbone with densely packed side chains. We used **ring-opening metathesis polymerization (ROMP)** to build two architectures. In the terminal design, dexamethasone sits at the end of a side chain. In the branched design, it sits closer to the backbone. At the same polymer content, comparing the two architectures let us examine how drug placement affected the release profile.

<div class="row g-3 my-4 align-items-start">
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid w-100 rounded-3" style="aspect-ratio: 4 / 3; object-fit: cover; object-position: center 89%;" src="{{ '/assets/images/dartmouth-hydrogels/branched-hydrogel.jpg' | relative_url }}" width="840" height="1120" loading="lazy" alt="Vial containing the branched bottlebrush hydrogel sample">
    <figcaption class="small mt-2"><strong>Branched configuration.</strong> Dexamethasone sits closer to the polymer backbone.</figcaption>
  </figure>
  <figure class="col-12 col-sm-6 mb-0">
    <img class="img-fluid w-100 rounded-3" style="aspect-ratio: 4 / 3; object-fit: cover; object-position: center 70%;" src="{{ '/assets/images/dartmouth-hydrogels/terminal-hydrogel.jpg' | relative_url }}" width="840" height="1120" loading="lazy" alt="Vial containing the terminal bottlebrush hydrogel sample">
    <figcaption class="small mt-2"><strong>Terminal configuration.</strong> Dexamethasone sits at the end of the side chain.</figcaption>
  </figure>
</div>

I developed at least six gel formulations and used **rheometry** to characterize viscoelastic moduli and estimate crosslink density. Frequency sweeps, stress-relaxation measurements, and compression-to-failure tests helped assess how the gels responded to deformation. I used **scanning electron microscopy (SEM)** to examine pore morphology and benchmarked the gel behavior against commercial formulations.

## What the release assays showed

In the commercial-gel screen, I used bovine serum albumin (BSA) as a model protein. The four formulations, tested in triplicate, released **32% to 66%** of the loaded protein by 48 hours, showing how strongly the gel formulation affected release in that assay.

<figure class="my-4" style="max-width: 30rem;">
  <img class="img-fluid rounded-3" src="{{ '/assets/images/dartmouth-hydrogels/protein-assay-plate.jpg' | relative_url }}" width="828" height="565" loading="lazy" alt="Purple 96-well assay plate used to quantify protein released from hydrogel samples">
  <figcaption class="small mt-2">The colorimetric assay plate used to quantify model protein released from the commercial gels.</figcaption>
</figure>

I used **high-performance liquid chromatography (HPLC)** to quantify dexamethasone release from the bottlebrush gels. At **10% mass/volume**, mean cumulative release at 48 hours was **50% for terminal gels (n = 2)** and **37% for branched gels (n = 2)**. The poster reports group means for the release curves, and replicate-level variability was unavailable for this comparison. A single exploratory 5% terminal gel released **56%** by 48 hours. These bench results helped identify drug placement and polymer content as design variables for follow-up testing.

<figure class="my-4">
  <a href="{{ '/assets/images/dartmouth-hydrogels/dexamethasone-release.jpg' | relative_url }}" aria-label="Open the full-size HPLC and dexamethasone release plots">
    <img class="img-fluid rounded-3" src="{{ '/assets/images/dartmouth-hydrogels/dexamethasone-release.jpg' | relative_url }}" width="1956" height="1320" loading="lazy" alt="Poster plots showing the HPLC chromatogram, calibration curve, and dexamethasone release comparisons across polymer contents and architectures">
  </a>
  <figcaption class="small mt-2">HPLC calibration and release curves from my NH-INBRE poster.</figcaption>
</figure>

## Related work on targeted delivery

In a separate line of work during the fellowship, I helped develop an **EGFR-targeted bottlebrush polymer** with a GE11 targeting peptide and doxorubicin payload. I also worked on in vitro validation protocols using A431 and MCF7 cell models.
