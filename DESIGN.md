---
version: alpha
name: Chanting Studios Design System
description: Mobile-first dark design system for Chanting Studios media network
colors:
  background: "#1C1B2E"
  surface: "#262538"
  surfaceRaised: "#2E2D42"
  text: "#F2EDDE"
  muted: "#8A8998"
  border: "#38374C"
  accent: "#E89830"
  accentWarm: "#D48838"
  danger: "#D14A3E"
  success: "#42B881"
typography:
  display:
    fontFamily: "Bricolage Grotesque"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  body:
    fontFamily: "Outfit"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
components:
  button-primary:
    backgroundColor: "#E89830"
    textColor: "#FFFFFF"
    rounded: "16px"
    padding: 12px
  card:
    backgroundColor: "#2E2D42"
    textColor: "#F2EDDE"
    rounded: "14px"
    padding: 14px
---

## Overview

A warm editorial system with crisp product UI structure. Use it as a starting
baton, then replace tokens with project-specific choices once the visual
direction is resolved.

## Colors

Use background and surface for page depth, text and muted for hierarchy, border
for quiet separation, and accent for primary actions or data highlights.

## Typography

Display type carries high-emphasis headings. Body type should stay practical and
readable for navigation, tables, controls, and explanatory copy.

## Layout

Use a 12-column desktop rhythm, a two-column tablet rhythm, and a single-column
mobile rhythm. Keep content max widths explicit and avoid accidental horizontal
scroll.

## Elevation & Depth

Prefer tonal separation and fine borders before large shadows. Raised surfaces
should feel attached to the system, not floating above it.

## Shapes

Use small radii for controls and medium-to-large radii for panels. Nested
surfaces should never have a larger radius than their parent.

## Components

Primary buttons are direct and high contrast. Cards hold one clear job: status,
record detail, comparison, form group, or content module.

## Do's and Don'ts

Do promote repeated visual choices back into this file. Don't paste transient
task notes, long source files, or unverified brand values here.
