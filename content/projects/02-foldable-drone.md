---
title: Foldable Drone
number: 2
summary: A collapsible quadcopter designed from the frame up — custom electronics, embedded control and a folding-arm mechanism. # TODO: tighten
skills: [KiCad, Embedded, C++]
categories: [PCB, Embedded, Mechanical]
cover: ""
role: Solo project       # TODO
timeline: 2026           # TODO
status: In progress      # TODO
links:
  - label: GitHub
    url: https://github.com/your-handle/foldable-drone   # TODO
---

## Problem

TODO: Why a collapsible drone? What's annoying about existing small drones that you wanted to fix?

## Goals

- TODO: e.g. folds to fit in a backpack pocket
- TODO: e.g. flight time of at least ___ minutes
- TODO: e.g. arms deploy with servos on command

## Constraints

| Constraint | Target | Why |
|---|---|---|
| All-up weight | TODO g | Thrust & battery limits |
| Battery | 2S LiPo | TODO |
| Folded size | TODO mm | TODO |

## System Overview

TODO: Flight controller / ESC, motors, receiver, companion computer, servos — how they connect.

![Block diagram: power and signal wiring]()

## Design Decisions

### Folding mechanism
TODO: How the arms fold and lock, and why you chose that approach.

### Electronics
TODO: Why this flight controller / ESC, motor size, and receiver.

### Power
TODO: Battery choice and how you budgeted current.

## The Math

For stable, controllable flight the thrust-to-weight ratio should be about 2 or higher:

$$
\frac{T}{W} = \frac{4\,T_{\text{motor}}}{m_{\text{total}}\, g} \ge 2
$$

Estimated hover flight time from battery capacity and average hover current:

$$
t_{\text{flight}} \approx \frac{0.8\, C_{\text{batt}}}{I_{\text{hover}}} \times 60 \ \text{min}
$$

TODO: plug in your numbers (the 0.8 keeps 20% charge in reserve).

## Schematics & CAD

![CAD: folded vs deployed]()

![Schematic / wiring diagram]()

## Testing & Results

TODO: Bench tests (thrust stand, current draw), first flights, what worked.

![Test graph: thrust vs throttle]()

## Lessons Learned

- TODO

## Next Steps

- TODO
