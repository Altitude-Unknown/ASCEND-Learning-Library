---
id: transmitter-quick-reference
title: RC Transmitter Quick Reference Card
description: A two-page card for the ASCEND RC transmitter. One side labels every stick, button and port; the other lists the power-up modes and LED signals.
topic: uas
kind: Reference
format: PDF
audience:
- Students
- Faculty Mentors
- Pod Leads
status: Available
delivery: download
origin: contributed
updated: '2026-12-07'
permalink: /resources/transmitter-quick-reference/
subjects:
- UAS
platforms:
- Fixed-Wing UAS
activities:
- Building & Integration
assetIds:
- tx-reference-rc-transmitter-quick-reference-card
related:
- transmitter-configurator
- uas-transmitter-lab
- transmitter-case
keywords:
- transmitter
- buttons
- trims
- bind
- power-up modes
- boot modes
- config mode
- ESC calibration
- simulator
- LED
---

## About this card

A two-page quick reference for the ASCEND RC transmitter (V3 firmware). Print it double-sided and keep it with the transmitter.

- **Front · Controls:** photos with every stick, button and port numbered 1–15.
- **Back · Power-up modes:** which buttons to hold at power-up for each mode, and what the LED and speaker do.

The tables below repeat the card in text.

## Controls

Hold the transmitter with the antenna pointing away from you.

| # | Control | Where |
| --- | --- | --- |
| 1 | Throttle / Rudder | Left stick |
| 2 | Aileron / Elevator | Right stick |
| 3 | Display | OLED screen |
| 4 | Rudder Left Trim | Upper-left button |
| 5 | Rudder Right Trim | Upper-right button |
| 6 | Bind | Lower red button |
| 7 | Power On / Off | Slide switch |
| 8 | Ch5 / Trainer | Blue button |
| 9 | M0 USB | Front port |
| 10 | ESP32 USB | Front port, right |
| 11 | Aileron Right Trim | Top edge, right hand |
| 12 | Aileron Left Trim | Top edge, right hand |
| 13 | Ch6 | Top edge, center |
| 14 | Elevator Down Trim | Top edge, left hand |
| 15 | Elevator Up Trim | Top edge, left hand |

The card's top-edge photo is taken from the antenna end, so it is mirrored. In your hands, 11–12 sit under your right index finger and 14–15 under your left.

## Power-up modes

Hold the buttons while you switch on the power (7), and keep holding until the LED shows the mode.

| Hold at power-up | Mode | LED / sound | What it's for |
| --- | --- | --- | --- |
| Nothing, throttle low | Normal | Solid | Flying |
| Nothing, throttle high | Safety lock | Fast blink + two-note tone every 2 s | Sends nothing. Lower the throttle and restart |
| 6 Bind | Bind | Slow blink | Teaches the receiver this model's bind code |
| 6 Bind + 11 Aileron Right Trim | USB config | Slow blink | [RC Configurator](/resources/transmitter-configurator/): models, firmware, Master/Student. Radio off |
| 11 Aileron Right Trim, throttle high | ESC calibration | 3 quick flashes, then normal | Sends full throttle at once to calibrate the ESC. **Propeller off** |
| 4 + 5 both Rudder Trims | OLED setup | Slow blink | Edit reverse, rate and expo on the display. Radio off |
| 8 Ch5 | Simulator | Solid | USB and Bluetooth gamepad for flight simulators. Radio off |

Holding both rudder trims (4 + 5) always wins. Simulator mode only starts when Ch5 (8) is held by itself.

### Signals with nothing held

- **Two short flashes, then a pause:** the radio did not start. This is a hardware fault: check the radio module's solder joints.
- **New transmitter with no role set:** it starts in USB config mode by itself until it is set as Master or Student.
- **Student radio:** Bind (6) and ESC calibration (11) are ignored.

The safety-lock tone and the radio-fault flashes need transmitter firmware 2026.12.7.1 or later. Update it with the [RC Configurator](/resources/transmitter-configurator/).
