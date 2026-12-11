---
id: transmitter-case
title: RC Transmitter — 3D-Printed Case
description: Print-ready STL files for the RC transmitter's case, control sticks,
  handle, and buttons, plus the Fusion design and STEP files for other CAD programs.
  Fits transmitter boards V3 and V4.
topic: fabrication
kind: CAD model
status: Available
permalink: /resources/transmitter-case/
audience:
- Students
- Faculty Mentors
- Pod Leads
assetIds:
- tx-3d-print-controller-top
- tx-3d-print-controller-bottom
- tx-3d-print-handle
- tx-3d-print-left-stick1
- tx-3d-print-right-stick
- tx-3d-print-left-stick-larger-slot
- tx-3d-print-right-stick-larger-slot
- tx-3d-print-bind-button
- tx-3d-print-back-buttons
- tx-3d-print-rl-trim-button
- tx-3d-print-rr-trim-button
- tx-3d-print-v4-trasmitter-case
- tx-3d-print-step-parts-trasmitter-case
- tx-3d-print-step-parts-left-stick1
- tx-3d-print-step-parts-right-stick
- tx-3d-print-step-parts-left-stick-larger-slot
- tx-3d-print-step-parts-right-stick-larger-slot
updated: '2026-12-10'
format: STL, F3Z, STEP
related:
- transmitter-quick-reference
- transmitter-v4-pcb
- transmitter-configurator
delivery: download
origin: contributed
subjects:
- UAS
activities:
- Building & Integration
platforms:
- Fixed-Wing UAS
keywords:
- transmitter
- case
- enclosure
- 3D printing
- STL
- STEP
---

## About these files

The printed case for the Altitude Unknown RC transmitter. It fits both the V3 and V4 transmitter boards. Build the circuit board from the [RC Transmitter V4 PCB design](/resources/transmitter-v4-pcb/), then print these parts to house it.

## What to print

| File | Part | Print |
|---|---|---|
| `Controller Top.stl` | Top half of the case | 1 |
| `Controller Bottom.stl` | Bottom half of the case | 1 |
| `Handle.stl` | Handle | 1 |
| `Left Stick1.stl` | Left control stick (28.5 mm tall) | 1 |
| `Right Stick.stl` | Right control stick (27.5 mm tall) | 1 |
| `Back Buttons.stl` | Caps for the right-angle buttons along the top | 5 |
| `BIND Button.stl` | Bind button | 1 |
| `RL-TRIM Button.stl` | Rudder trim, left | 1 |
| `RR-TRIM Button.stl` | Rudder trim, right | 1 |

## If the sticks don't fit

Some filament brands print slightly tighter than others, so the slot in the bottom of a stick can come out too small for the joystick shaft. If a printed stick won't go on, print the larger-slot versions instead:

| File | Part | Print |
|---|---|---|
| `Left Stick Larger Slot.stl` | Left control stick, larger slot | 1 |
| `Right Stick Larger Slot.stl` | Right control stick, larger slot | 1 |

They are the same size and shape on the outside as the standard sticks. The slot is 1.50 mm wide instead of 1.45 mm (still 2.10 mm long) and goes deeper into the stick. If the fit is still wrong for your filament, change the slot in the STEP files below.

## Print settings

- **Material:** PLA works best. PETG also works.
- **Orientation:** the default orientation your slicer chooses. Mike uses Bambu Studio's default.
- **Supports:** on.

## Fusion design

`v4 Trasmitter Case.f3z` is the complete case assembly in Autodesk Fusion. It includes models of the circuit board, battery, LCD, and joysticks, so you can check the fit before you change a part. It is a large file (136 MiB).

The control sticks were updated on December 1, 2026. The new sticks are 10 mm taller than the earlier ones. The Fusion design above still has the earlier sticks, so use the STL or STEP files for the current ones.

## STEP files

For SolidWorks, Onshape, FreeCAD, Inventor, and other CAD programs that can't open Fusion files:

- `Trasmitter Case.step` is the case assembly: top, bottom, handle, buttons, and both sticks (9.4 MiB).
- `Left Stick1.step` and `Right Stick.step` are the current control sticks, one solid each.
- `Left Stick Larger Slot.step` and `Right Stick Larger Slot.step` are the larger-slot sticks, one solid each. Start from these if you need to adjust the slot for your filament.

The files are in millimeters. A STEP file keeps the shape but not the Fusion design history, so there are no sketches or features to edit. Most CAD programs let you change the imported solid directly. When you're done, export a new STL to print it.

These downloads preserve the original file contents and filenames. See the [Electronic Designs](/electronics/) section for the transmitter's circuit board and other ASCEND boards.
