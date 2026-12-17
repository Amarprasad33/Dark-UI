/**
 * Shared "light" vocabulary for the marketing pages.
 * The flicker rhythm matches Tubelight Accordion (0 → .2 → 1 → .3 → 1)
 * so the site and the components agree on what turning a light on feels like.
 */
export const FLICKER = {
  keyframes: [0, 0.2, 1, 0.3, 1],
  times:     [0, 0.3, 0.45, 0.65, 1],
  duration:  0.62, // seconds
  calm:      { duration: 0.3, ease: "easeOut" as const }, // reduced-motion fallback
};

/** Warm white, like a real fluorescent tube */
export const TUBE_COLOR = "#f5f2ea";

export const flickerTransition = (reduce: boolean | null) =>
  reduce
    ? FLICKER.calm
    : {
        duration: FLICKER.duration,
        times: FLICKER.times,
        ease: "linear" as const,
      };

export const flickerTo = (on: boolean, reduce: boolean | null) =>
  on ? (reduce ? 1 : FLICKER.keyframes) : 0;
