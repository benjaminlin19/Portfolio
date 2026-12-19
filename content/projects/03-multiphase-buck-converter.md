---
title: Multi-Phase Buck Converter
number: 3
summary: LTspice simulation of a multi-phase synchronous buck VRM delivering 0.8–1.8 V at up to 40 A, modeled on GPU core power delivery.
skills: [LTspice, Power Electronics, Simulation]
categories: [Power, Simulation]
cover: ""
role: Solo project       # TODO
timeline: 2026           # TODO
status: In progress      # TODO
links:
  - label: GitHub
    url: https://github.com/your-handle/multiphase-buck   # TODO
---

## Problem

Modern GPUs need very low core voltages (under 2 V) at very high currents, and the load can jump in microseconds. A single-phase buck converter can't handle that efficiently. TODO: put this in your own words.

## Goals

- Output adjustable from 0.8 V to 1.8 V
- Deliver up to 40 A
- TODO: ripple and transient-response targets

## Constraints

| Parameter | Value |
|---|---|
| Input voltage | TODO V (e.g. 12 V) |
| Output voltage | 0.8 – 1.8 V |
| Max load current | 40 A |
| Number of phases | TODO |
| Switching frequency | TODO kHz |

## Design Decisions

### Why multi-phase?
Splitting the current across $N$ interleaved phases divides the current in each inductor by $N$. The phases' ripples also partly cancel at the output, so the output capacitor can be smaller. TODO: add your own reasoning.

### Synchronous rectification
TODO: Why a low-side MOSFET instead of a diode at these currents.

### Component selection
TODO: Inductor, MOSFETs, and capacitors, and why.

## The Math

Ideal duty cycle:

$$
D = \frac{V_{out}}{V_{in}}
$$

Inductor ripple current per phase:

$$
\Delta I_L = \frac{(V_{in} - V_{out})\, D}{L\, f_{sw}}
$$

Current per phase:

$$
I_{phase} = \frac{I_{out}}{N}
$$

TODO: plug in your values and show the inductor you chose.

## Schematics

![LTspice schematic: full converter]()

![LTspice schematic: one phase]()

## Simulation Results

TODO: The headline numbers. These belong on your résumé too.

| Metric | Result |
|---|---|
| Output ripple | TODO mV |
| Efficiency at full load | TODO % |
| Load-step response (0 → 40 A) | TODO mV dip, TODO µs recovery |
| Phase current balance | TODO % |

![Waveform: output voltage during load step]()

![Waveform: interleaved phase currents]()

## Lessons Learned

- TODO

## Next Steps

- TODO: e.g. add a feedback loop / compensation design, or lay out a real board
