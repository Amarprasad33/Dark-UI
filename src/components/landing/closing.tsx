"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { TUBE_COLOR, flickerTo, flickerTransition } from "./light";

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD — closing
 *
 *    0ms   section scrolls into view, light is off
 *    0ms   edge light flickers on (same curve as the hero tube)
 *  250ms   heading + CTA rise, y 10 → 0
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  copy: 0.25, // s after the light starts
};

const COPY = {
  offsetY: 10,
  spring: { type: "spring" as const, stiffness: 300, damping: 30 },
};

export function Closing() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const reduce = useReducedMotion();

  return (
    <section
      ref={ref}
      aria-labelledby="closing-heading"
      className="relative isolate overflow-hidden px-4 py-28 text-center sm:px-6 sm:py-36"
    >
      {/* Edge light along the top of the section */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: flickerTo(inView, reduce) }}
        transition={flickerTransition(reduce)}
      >
        <div
          className="mx-auto h-px w-[min(40rem,86vw)]"
          style={{
            background: `linear-gradient(to right, transparent, ${TUBE_COLOR}, transparent)`,
          }}
        />
        {/* Blur on the wrapper so it softens the clipped edges */}
        <div className="mx-auto h-[22rem] w-[min(56rem,120vw)] blur-2xl">
          <div
            className="h-full w-full"
            style={{
              clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0 100%)",
              background:
                "linear-gradient(to bottom, rgb(255 248 235 / 0.1), transparent 75%)",
            }}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : COPY.offsetY }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ ...COPY.spring, delay: reduce ? 0 : TIMING.copy }}
      >
        <h2
          id="closing-heading"
          className="text-balance text-4xl font-semibold tracking-[-0.04em] text-zinc-50 sm:text-5xl"
        >
          Turn the lights off.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-zinc-400">
          Browse the collection, open the docs, and add the ones you need.
        </p>
        <Link
          href="/components"
          className="group mt-8 inline-flex h-10 items-center gap-1.5 rounded-full bg-zinc-50 pl-5 pr-4 text-sm font-medium text-zinc-950 shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_10px_40px_-10px_rgb(255_255_255/0.35)] transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.97]"
        >
          Browse components
          <ArrowRight
            className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </motion.div>
    </section>
  );
}
