"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CATALOG, NEWEST, docsHref } from "@/lib/catalog";
import { FLICKER, TUBE_COLOR, flickerTo, flickerTransition } from "./light";

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD — "lights on"
 *
 * Read top-to-bottom. Each value is ms after mount.
 *
 *    0ms   page is dark, headline sits unlit
 *  150ms   tube flickers on  0 → .2 → 1 → .3 → 1  (620ms)
 *  150ms   headline + dot grid flicker on in sync with the tube
 *  450ms   eyebrow drops in, y -6 → 0
 *  620ms   beam settles under the tube, scaleY .9 → 1
 *  620ms   subcopy rises, y 10 → 0
 *  720ms   CTAs rise, y 10 → 0
 *  840ms   meta row fades in
 *
 * Flicker rhythm is borrowed from Tubelight Accordion so the
 * landing page and the components share one idea of "light".
 * Reduced motion: no flicker, no movement — light fades on.
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  lightsOn: 150, // tube, headline and grid start flickering
  eyebrow:  450, // "New" pill drops in
  beam:     620, // beam settles + subcopy rises
  ctas:     720, // buttons rise
  meta:     840, // stack line fades in
};

/* Flicker curve + tube colour live in ./light so the closing
 * section turns on the same way. */
const TUBE = { color: TUBE_COLOR };

/* The cone of light under the tube */
const BEAM = {
  initialScaleY: 0.9,
  spring: { type: "spring" as const, stiffness: 120, damping: 24 },
};

/* Copy blocks that rise into place */
const RISE = {
  offsetY: 10, // px
  spring:  { type: "spring" as const, stiffness: 350, damping: 30 },
};

const EYEBROW = {
  offsetY: -6, // px — drops from above, towards the light
  spring:  { type: "spring" as const, stiffness: 500, damping: 32 },
};

const HEADLINE = "Components that glow in the dark";

const STACK = [
  `${CATALOG.length} components`,
  "React 19",
  "Tailwind CSS 4",
  "Motion",
];

export function Hero({ replayTrigger = 0 }: { replayTrigger?: number }) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(0), 0),
      setTimeout(() => setStage(1), TIMING.lightsOn),
      setTimeout(() => setStage(2), TIMING.eyebrow),
      setTimeout(() => setStage(3), TIMING.beam),
      setTimeout(() => setStage(4), TIMING.ctas),
      setTimeout(() => setStage(5), TIMING.meta),
    ];
    return () => timers.forEach(clearTimeout);
  }, [replayTrigger]);

  /* Anything "lit" by the tube shares this animation */
  const lit = {
    animate: { opacity: flickerTo(stage >= 1, reduce) },
    transition: flickerTransition(reduce),
  };

  const rise = (from: number, at: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : from },
    animate: {
      opacity: stage >= at ? 1 : 0,
      y: stage >= at || reduce ? 0 : from,
    },
    transition: reduce ? FLICKER.calm : RISE.spring,
  });

  return (
    <section className="relative isolate overflow-hidden px-4 pb-16 pt-32 text-center sm:px-6 sm:pb-20 sm:pt-40">
      {/* ── Light rig ───────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]"
      >
        {/* Surface the beam falls on */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          {...lit}
          style={{
            backgroundImage:
              "radial-gradient(rgb(255 255 255 / 0.14) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse 38% 62% at 50% 12%, #000 15%, transparent 72%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 38% 62% at 50% 12%, #000 15%, transparent 72%)",
          }}
        />

        {/* Beam */}
        <motion.div
          className="absolute inset-x-0 top-[86px] mx-auto h-[600px] w-[min(68rem,130vw)] origin-top sm:top-[102px]"
          initial={{ opacity: 0, scaleY: BEAM.initialScaleY }}
          animate={{
            opacity: stage >= 1 ? 1 : 0,
            scaleY: stage >= 3 || reduce ? 1 : BEAM.initialScaleY,
          }}
          transition={{
            opacity: flickerTransition(reduce),
            scaleY: BEAM.spring,
          }}
        >
          <div className="h-full w-full blur-2xl">
            <div
              className="h-full w-full"
              style={{
                clipPath: "polygon(36% 0, 64% 0, 100% 100%, 0 100%)",
                background:
                  "linear-gradient(to bottom, rgb(255 248 235 / 0.16), rgb(255 248 235 / 0.05) 40%, transparent 78%)",
              }}
            />
          </div>
        </motion.div>

        {/* Tube */}
        <motion.div
          className="absolute inset-x-0 top-[84px] mx-auto w-[min(26rem,64vw)] sm:top-[100px]"
          initial={{ opacity: 0 }}
          {...lit}
        >
          <div
            className="absolute -inset-x-6 -top-3 h-7 rounded-full opacity-70 blur-lg"
            style={{ background: TUBE.color }}
          />
          <div
            className="relative h-[3px] rounded-full"
            style={{
              background: TUBE.color,
              boxShadow: `0 0 12px 1px ${TUBE.color}`,
            }}
          />
        </motion.div>
      </div>

      {/* ── Copy ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : EYEBROW.offsetY }}
        animate={{
          opacity: stage >= 2 ? 1 : 0,
          y: stage >= 2 || reduce ? 0 : EYEBROW.offsetY,
        }}
        transition={reduce ? FLICKER.calm : EYEBROW.spring}
        className="mb-7 flex justify-center"
      >
        <Link
          href={docsHref(NEWEST.slug)}
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/60 py-1 pl-1 pr-3 text-[13px] text-zinc-300 backdrop-blur transition-colors duration-150 hover:border-white/20 hover:text-zinc-100"
        >
          <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-100">
            New
          </span>
          {NEWEST.name}
          <ArrowRight
            className="size-3.5 text-zinc-500 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </motion.div>

      <h1 className="relative mx-auto max-w-[15ch] text-balance text-[clamp(2.75rem,8vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em] sm:max-w-[17ch]">
        {/* Unlit layer — what screen readers get */}
        <span className="text-[#1a1a1f]">{HEADLINE}</span>
        {/* Lit layer — fades with the tube */}
        <motion.span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent [filter:drop-shadow(0_0_28px_rgb(255_255_255/0.16))]"
          initial={{ opacity: 0 }}
          {...lit}
        >
          {HEADLINE}
        </motion.span>
      </h1>

      <motion.p
        {...rise(RISE.offsetY, 3)}
        className="mx-auto mt-6 max-w-[34rem] text-pretty text-[15px] leading-relaxed text-zinc-400 sm:text-base"
      >
        Animated React components built around light: tubelights, lamps,
        flashlights and glowing edges. Made with Tailwind CSS and Motion, added
        with the shadcn CLI.
      </motion.p>

      <motion.div
        {...rise(RISE.offsetY, 4)}
        className="mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        <Link
          href="/components"
          className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-zinc-50 pl-5 pr-4 text-sm font-medium text-zinc-950 shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_10px_40px_-10px_rgb(255_255_255/0.35)] transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.97]"
        >
          Browse components
          <ArrowRight
            className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
        <Link
          href="/docs"
          className="inline-flex h-10 items-center rounded-full border border-white/10 px-5 text-sm font-medium text-zinc-200 transition-[background-color,border-color,transform] duration-150 ease-out hover:border-white/20 hover:bg-white/[0.04] active:scale-[0.97]"
        >
          Read the docs
        </Link>
      </motion.div>

      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= 5 ? 1 : 0 }}
        transition={FLICKER.calm}
        className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500"
      >
        {STACK.map((item, i) => (
          <li key={item} className="flex items-center gap-3">
            {i > 0 ? (
              <span className="size-[3px] rounded-full bg-zinc-700" aria-hidden />
            ) : null}
            {item}
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
