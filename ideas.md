# Build You — Design Directions

## Three Possible Approaches

### 1. The Quiet Forge
**Very Brief Intro:** An editorial studio environment that makes career preparation feel like deliberate craft. Tactile paper-toned surfaces, cobalt marks, and a lively preparation signal soften the analytical dashboard language.

**Probability:** 0.07

### 2. Signal Grid
**Very Brief Intro:** A crisp, data-editorial system inspired by research journals and technical field dashboards. Sharp directional lines and modular chart cards foreground measurable skill-building.

**Probability:** 0.04

### 3. Forward Motion
**Very Brief Intro:** An optimistic, contemporary workspace with broad open space, kinetic progress lines, and subtle photographic warmth. The experience centers momentum rather than scores or assessment.

**Probability:** 0.08

---

# Chosen Direction: The Quiet Forge

## Design Movement

**The Quiet Forge** draws from contemporary editorial design and the working atmosphere of a well-made career portfolio. It turns an intimidating preparation dashboard into a calm, competent studio where a user can see their next move, improve one material at a time, and collect evidence of progress.

## Core Principles

1. **Progress is a living practice.** Readiness is displayed as a direction and a set of next moves, never as a permanent judgment.
2. **Editorial hierarchy over dashboard clutter.** Strong headings, short labels, and a wide primary workspace create a clear visual reading order.
3. **Calm materiality.** Paper-white layers, soft blue-grey shadows, lightly translucent panels, and thin rule lines create polish without ornamental excess.
4. **One meaningful accent at a time.** Cobalt Blue identifies action and navigation; Emerald Green identifies growth, completion, and positive trend.

## Color Philosophy

The light canvas uses a chalky blue-white background to preserve cognitive calm. Ink Navy creates high-contrast reading surfaces without the harshness of black. Cobalt Blue is the proprietary action signal—clear, direct, and slightly electric—while Emerald is reserved for earned momentum such as completed work and upward trends. Dark mode swaps paper for deep midnight slate while retaining the same cobalt-and-emerald signals, never relying on glow effects for legibility.

## Layout Paradigm

The desktop application uses an **anchored rail + open workbench** structure. A persistent narrow navigation rail acts as the spine; the main workspace is an asymmetric editorial canvas. Large action cards and analytics panels establish a vertical story instead of trapping everything in uniform tile grids. On mobile, the rail becomes a compact top utility bar and horizontally scrollable task strip.

## Signature Elements

1. **The Preparation Signal:** a fine cobalt route-line with emerald checkpoints that appears in the dashboard, readiness meter, and module headers.
2. **Field Notes:** small monochrome annotation labels such as “NEXT MOVE” and “IN PROGRESS,” set in a technical mono face.
3. **Cut-Corner Cards:** gentle notched corners and slim top rules instead of exaggerated rounded rectangles, lending the interface a crafted studio feel.

## Interaction Philosophy

Interactions feel like marking progress in a work notebook: immediate, clear, and reversible. Buttons compress slightly on press, saved items visibly confirm their state, and actions expose their impact through concise feedback rather than modal interruption. Every feature should answer: “What does this help the user prepare next?”

## Animation

Use restrained 160–260ms opacity and transform transitions with a snappy ease-out. The Preparation Signal may draw in once on a page load; stat cards rise by 6px with a 40ms stagger. Hovering a card should lift it by 2px and sharpen its rule line. Progress rings and charts animate only on initial reveal. All decorative movement must disable under `prefers-reduced-motion`.

## Typography System

**Plus Jakarta Sans** is the main interface face: deliberate, readable, and quietly optimistic. **DM Mono** handles labels, metrics, timestamps, and “Field Notes.” Headlines use Plus Jakarta Sans 700–800 with tight tracking; body copy uses 400–500 with ample line-height. No default Inter styling is used.

## Brand Essence

**Build You is the practical career-preparation studio for people turning intention into their next opportunity.**

Personality: **thoughtful, capable, encouraging.**

## Brand Voice

Headlines are concise and forward-looking. CTAs describe an outcome, never a generic action. Microcopy is calm, direct, and specific; it does not overpromise career results.

Example lines:

- “Build the proof behind your next opportunity.”
- “Your strongest answer is usually one revision away.”

## Wordmark & Logo

The mark is a bold, text-free **rising construct**: three offset cobalt blocks forming an upward opening, with a small emerald point at the peak. It suggests both a building framework and a path moving forward. The wordmark pairs the mark with a deliberately spaced “Build You” set in Plus Jakarta Sans 800.

## Signature Brand Color

**Build Blue — `#2F6BFF`** is the unmistakable Build You action color.

## Style Decisions

- The desktop experience uses a persistent, visible left studio rail that carries the rising construct symbol and Build You wordmark; the top bar is deliberately secondary.
- Primary workbench surfaces use a cut-corner silhouette with a slim Build Blue or Emerald rule, while pill shapes are reserved for compact controls and statuses.
- The Preparation Signal is a recurring cobalt route-line with emerald checkpoints for profile, proof, practice, and opportunity, so progress is experienced as a path rather than a score.
