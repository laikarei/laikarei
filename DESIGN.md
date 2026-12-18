# Gesture 02.23 / Design baseline

Status: Gesture 02.23 is the approved baseline for the editorial close on 31 December 2026.
Reference: https://oliveira.work/?width=1920 (structural/editorial inspiration, not a reproduction).
`prototype/index.html` implements `gesture_02.23_openings.html`. Earlier design iterations remain recorded below.

## WEB_007 · Gesture 02.23 / Openings

The approved openings place the title above a wide photograph for FUNA, Kraken and Tráctaro. NaDan opens with its title and text. The work narrative and chronology sit side by side on wider screens and stack at 850 CSS px and below. About / Contact pairs the portrait with the practice text and archive.

The eight photographic records each have their own route, retain the visual context of their parent work and use the shared photograph viewer. FUNA has Udine, Kraken has NAVE, Espacios Resonantes, CEINA and Mirabilia, and Tráctaro has Project initiation, CEINA and NAVE.

Final review confirmed that all 70 embedded photographic references match the source byte for byte. All 70 route and viewport combinations passed in WebKit, covering 14 routes at 320, 375, 700, 850 and 1440 CSS px.

## WEB_006 · Gesture 02.9 / Register

The approved register keeps the works in a vertical list with the years positioned within the left column. A single contextual photograph is visible at a time, beginning with Kraken and changing on pointer hover or keyboard focus. The integrated prototype uses the reference’s typography, scale, palette, spacing and responsive rules.

FUNA retains its nocturnal surface, compact Bandcamp player and documentation disclosures. Kraken puts the work and its dossier introduction first, followed by the sound design diagram and a chronology with nested documentation for NAVE, Espacios Resonantes, CEINA and Mirabilia. Direct fragments open the relevant disclosures. Photographs use the shared fitted and 1:1 viewer.

## WEB_002 · Return to Gesture 01

WEB_002 introduced a lime-white background (`#F0EFE9`), text in `#20201C` and fine static monochrome grain at 5% opacity.

## WEB_003 · Information Architecture

Gesture 01 is the design baseline. FUNA uses its original night palette and plain background. The lime-white surface is intended for the index. The current CSS also applies it to Kraken, Tráctaro, Postballad and About / Contact. This discrepancy is recorded for a separate visual correction.

- FUNA groups Recorded work, Udine session and a link to the standalone Postballad research.
- Kraken and Tráctaro each present the work, process, public documentation and documented credits. The curatorial record tracks original materials and full credits pending verification.
- Postballad holds the research text in one view, reachable from the index and FUNA.
- About / Contact groups the biography, a chronology linked to the work views and contact links from the public site.

## WEB_004 · Gesture 01.1

The index lists FUNA (2026), Kraken (2025), Tráctaro (2025) and Nadan (2024), in that order. All four use the shared index typography and row spacing.

FUNA retains its original night surface and presents Protophony, the provisional name for its ongoing research, as its third entry. Nadan uses the existing work layout for its title and year.

## WEB_005 · Gesture 01.3 / Works & Archive

The index keeps the WEB_004 order and years. Its width is capped by the space left after its usual inset to prevent horizontal overflow at intermediate viewport widths. Kraken, Tráctaro and Nadan carry their full project spans inside their work views. Their chronologies follow the existing introductions and use FUNA’s dated-entry layout, with stacked entries at 650 CSS px and below. Kraken and Tráctaro retain their existing layouts and spaces for pending materials.

FUNA keeps its night surface. Its third entry is titled Research and holds the ongoing compositional study within the work view. About / Contact adds a historical archive from 2007 and keeps the selected work links and public contact details. The shared type scale, spacing and navigation behavior carry over from the prototype.

## WEB_008 · Gesture 01.9 / Documentary & Sound Integration

FUNA’s Recorded work entry holds the compact Bandcamp player and direct listening links. The Udine entry holds one documentary field with three series. Its 3:2 desktop and 4:5 mobile field keeps the controls in place as images change. Images retain their proportions. The night surface, type scale and three-part editorial sequence carry through.

The expanded viewer opens in Fit to screen. The 1:1 control shows the source dimensions in CSS pixels and allows scrolling. Escape closes the viewer and returns focus to the document in the archive. The viewer adds no animation and the prototype’s reduced-motion rule still applies.

## WEB_009 · Gesture 01.12 / Documentary Composition

Kraken’s chronology opens separate NAVE and Espacios Resonantes views. In the approved provisional composition, NAVE opens with a portrait-format device photograph and places three graphic scores together. Espacios Resonantes opens with the reservoir performance and follows the performance and spatial details with a distinct technical preparation group. Both views use a twelve-column editorial grid on desktop and a staggered sequence on mobile.

The photographs open in a fitted modal with a scrollable 1:1 view. Escape closes the modal and returns focus to the photograph. A further Escape returns from an archive view to the Kraken chronology.

## Intent
A website closer to manipulating an archive than browsing a promotional portfolio. Names of works form the index. Space is an interval; movement is a gesture. No hero statement, card grid or compulsory thumbnail system. Preserve the existing prototype before changing its vocabulary.

## Surfaces
- Index: near-empty, typographic, with direct entrances to FUNA, Kraken, Tráctaro and Nadan. About / Contact remains in the header.
- FUNA: temporal, organized around listening and distinct states of the practice.
- Kraken: chronology with separate documentary compositions for technical residency and site-specific performance.
- Tráctaro: displaced, fragmented, asymmetrical.
- Nadan uses the shared work surface for fieldwork in Guanaqueros and its later installation in Langenburg.
- About: biography, historical archive, links to the works and public contact.

The prototype uses system sans-serif, strong negative space, slight hover displacement, press resistance and brief transitions. Preserve minimal common navigation, provenance, accessibility, and typographic relationships.

## Evaluation sequence
1. Baseline local rendering and navigation (desktop and mobile, keyboard, back/forward, Escape, reduced motion).
2. Critique one variable at a time: scale/spacing, gesture, work surfaces, listening, then editorial content.
3. Prefer HTML/CSS/vanilla JS. Refactor only after baseline verification and authorization; no frameworks.
4. Check for broken links, clipping, horizontal overflow, focus loss and excessive motion. Do not promise actual tactile feedback: this is perceptual/visual interaction.
