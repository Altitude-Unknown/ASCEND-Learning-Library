---
id: trainer-step-parts
title: Trainer Airplane — STEP Part Files
description: Seventeen STEP files of the trainer airplane's printed parts for SolidWorks,
  Onshape, FreeCAD, Inventor, and other CAD programs that don't open Fusion files.
topic: fabrication
kind: CAD model
status: Available
permalink: /resources/trainer-step-parts/
audience:
- Students
- Faculty Mentors
- Pod Leads
assetIds:
- rc-airplanes-trainer-airplane-step-parts-fuselage
- rc-airplanes-trainer-airplane-step-parts-fuselage-lid
- rc-airplanes-trainer-airplane-step-parts-nose
- rc-airplanes-trainer-airplane-step-parts-servo
- rc-airplanes-trainer-airplane-step-parts-motor-mount
- rc-airplanes-trainer-airplane-step-parts-motor-mount-nut
- rc-airplanes-trainer-airplane-step-parts-motor-mount-nut-wrench
- rc-airplanes-trainer-airplane-step-parts-control-horn
- rc-airplanes-trainer-airplane-step-parts-test-mount
- rc-airplanes-trainer-airplane-step-parts-wind-support-v2
- rc-airplanes-trainer-airplane-step-parts-wing-band-clip-front
- rc-airplanes-trainer-airplane-step-parts-wind-band-clip-rear
- rc-airplanes-trainer-airplane-step-parts-empanage-clip-foam-tail
- rc-airplanes-trainer-airplane-step-parts-empanage-clip-3mm-ply
- rc-airplanes-trainer-airplane-step-parts-empanage-clip-v-tail-30
- rc-airplanes-trainer-airplane-step-parts-empannage-clip-v-tail-45
- rc-airplanes-trainer-airplane-step-parts-empannage-clip-v-tail-45-foam
updated: '2026-12-31'
format: STEP
related:
- trainer-fusion-parts
- trainer-build-instructions
- trainer-tpu-parts
- trainer-petg-parts
- trainer-bench-test-cradle
delivery: download
origin: contributed
subjects:
- UAS
activities:
- Building & Integration
platforms:
- Fixed-Wing UAS
---

## About these files

These are the trainer's printed parts as STEP files (`.step`), a standard CAD format. Use them if your team works in SolidWorks, Onshape, FreeCAD, Inventor, Solid Edge, or another CAD program that can't open Autodesk Fusion files. Fusion users should start from the [Fusion part designs](/resources/trainer-fusion-parts/) instead.

Each file holds one part as a solid body, in millimeters. A STEP file keeps the shape but not the Fusion design history, so there are no sketches or features to edit. Most CAD programs let you change the imported solid directly, for example by moving faces, cutting holes, or adding material. When you're done, export a new STL to print it.

- **Fuselage, lid, and nose:** `Fuselage.step`, `Fuselage-Lid.step`, and `Nose.step`.
- **Motor and servos:** `motor-mount.step`, `motor-mount-nut.step`, `motor-mount-nut-wrench.step` (a wrench for tightening the nut), `Servo.step` (servo mount), and `Control-horn.step`.
- **Bench test cradle:** `Test-Mount.step`, which holds the airplane for motor tests. See the [bench test cradle](/resources/trainer-bench-test-cradle/) page.
- **Wing:** `wind-support-V2.step` (wing support), `wing-band-clip-front.step`, and `Wind-band-clip-rear.step`.
- **Tail:** empennage clips for the foam tail (`empanage-clip-foam-tail.step`), the 3 mm plywood tail (`empanage-clip-3mm-ply.step`), and V-tails at 30° (`empanage-clip-v-tail-30.step`) and 45° (`Empannage-clip-v-tail-45.step`, plus `Empannage-clip-v-tail-45-foam.step` for a foam tail).

The files were exported from the Fusion designs on November 28, 2026, except the fuselage, which was revised on December 31, 2026. If you only want to print the parts as designed, use the ready-made [64D TPU](/resources/trainer-tpu-parts/) and [PETG](/resources/trainer-petg-parts/) STL files. These downloads preserve the original file contents and filenames. Visit the [aircraft project page](/uas/trainer-airplane/) for the related components.
