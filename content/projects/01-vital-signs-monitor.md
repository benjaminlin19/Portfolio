---
# ===== Project info (shown on the grid tile and at the top of the page) =====
title: Vital Signs Monitor
number: 1
summary: A custom PCB that measures ECG and other vital signs, with embedded C++ firmware for sampling, filtering and display. # TODO: tighten
skills: [KiCad, Embedded, C++]
categories: [PCB, Embedded]          # used by the filter buttons on the home page
cover: ""                            # e.g. /images/projects/vital-signs/cover.jpg  (empty = placeholder)
role: Solo project                   # TODO
timeline: 2026                       # TODO
status: In progress                  # TODO
links:
  - label: GitHub
    url: https://github.com/your-handle/ECG-Monitor   # TODO: real URL
---

## Problem

TODO: What problem does this solve, and for whom? Two or three sentences a recruiter can read in ten seconds.

## Goals

- TODO: e.g. capture a clean single-lead ECG trace
- TODO: e.g. compute heart rate in real time on the microcontroller
- TODO: e.g. run from a battery and fit in a small enclosure

## Constraints

| Constraint | Target | Why |
|---|---|---|
| Supply | TODO V | TODO |
| Board size | TODO mm × TODO mm | TODO |
| Sample rate | TODO Hz | Must capture the QRS complex |
| Budget | $TODO | Student project |

## System Overview

TODO: Describe the signal chain block by block (electrodes → front-end amplifier → filters → ADC → MCU → display/wireless).

![Block diagram: signal chain from electrodes to display]()

## Design Decisions

### Front-end amplifier
TODO: Which instrumentation amp did you choose and why (CMRR, gain, supply range)?

### Filtering
TODO: Analog vs digital filtering, and why you chose your cutoffs.

### Microcontroller
TODO: Why this MCU (ADC resolution, peripherals, toolchain)?

## The Math

The analog high-pass and low-pass stages are first-order RC filters, with cutoff

$$
f_c = \frac{1}{2\pi R C}
$$

TODO: plug in your component values, e.g. $R = \_\_\ \text{k}\Omega$, $C = \_\_\ \mu\text{F}$ gives $f_c \approx \_\_\ \text{Hz}$.

Heart rate from the time between R-peaks:

$$
\text{BPM} = \frac{60}{\overline{\Delta t_{RR}}}
$$

## Schematics & Layout

![Schematic: analog front end]()

![Schematic: MCU and power]()

![PCB layout: top copper]()

## Testing & Results

TODO: How did you test it? What did you measure? Put the numbers and graphs here — this is the part recruiters care about most.

![Test graph: raw vs filtered ECG trace]()

| Metric | Target | Measured |
|---|---|---|
| Heart-rate error | TODO | TODO |
| Noise floor | TODO | TODO |
| Current draw | TODO | TODO |

## Lessons Learned

- TODO: what went wrong, what you'd do differently in rev 2

## Next Steps

- TODO
