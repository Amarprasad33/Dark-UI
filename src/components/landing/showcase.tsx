"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CATALOG, getEntry } from "@/lib/catalog";
import { PreviewTile } from "@/components/previews/preview-tile";
import { useSpotlight } from "@/components/previews/use-spotlight";

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD — showcase reveal
 *
 * Triggered once, when the grid scrolls into view.
 *
 *    0ms   section heading rises, y 12 → 0
 *  120ms   tiles rise in reading order, y 16 → 0 (staggered 60ms)
 *
 * Reduced motion: tiles fade only.
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  tilesStart: 0.12, // s after heading
  tileStagger: 0.06, // s between tiles
};

const REVEAL = {
  headingY: 12,
  tileY:    16,
  spring:   { type: "spring" as const, stiffness: 260, damping: 30 },
  viewport: { once: true, margin: "-80px" },
};

/* Bento layout — 12 columns on desktop.
 *  ┌──────────────┬──────────┐
 *  │ flashlight 7 │ lamp 5   │
 *  ├──────────────┤ (2 rows) │
 *  │ inclusion 7  │          │
 *  ├──────┬───────┴──────────┤
 *  │morph4│ tubelight 8      │
 *  ├──────┴─────────┬────────┤
 *  │ checkbox 8     │ more 4 │
 *  └────────────────┴────────┘ */
const TILES = [
  { slug: "flashlight-tabs",     className: "sm:col-span-2 lg:col-span-7", preview: "h-56 sm:h-60" },
  { slug: "lamp-card",           className: "sm:col-span-2 lg:col-span-5 lg:row-span-2", preview: "h-[25rem] lg:h-auto" },
  { slug: "inclusion-tabs",      className: "sm:col-span-2 lg:col-span-7", preview: "h-56 sm:h-60" },
  { slug: "text-morph-button",   className: "lg:col-span-4", preview: "h-56 sm:h-60" },
  { slug: "tubelight-accordion", className: "lg:col-span-8", preview: "h-56 sm:h-60" },
  { slug: "luminated-checkbox",  className: "sm:col-span-2 lg:col-span-8", preview: "h-56 sm:h-60" },
];

export function Showcase() {
  const reduce = useReducedMotion();

  const tileMotion = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : REVEAL.tileY },
    whileInView: { opacity: 1, y: 0 },
    viewport: REVEAL.viewport,
    transition: {
      ...REVEAL.spring,
      delay: TIMING.tilesStart + i * TIMING.tileStagger,
    },
  });

  return (
    <section
      id="showcase"
      className="relative px-4 pb-20 sm:px-6 sm:pb-24"
      aria-labelledby="showcase-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : REVEAL.headingY }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL.viewport}
          transition={REVEAL.spring}
          className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Live
            </p>
            <h2
              id="showcase-heading"
              className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-3xl"
            >
              Every preview is the real component.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-zinc-500">
            Hover, click and drag. Nothing on this page is a recording.
          </p>
        </motion.div>

        <div className="grid grid-flow-row-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {TILES.map((tile, i) => {
            const entry = getEntry(tile.slug);
            if (!entry) return null;
            return (
              <motion.div
                key={tile.slug}
                {...tileMotion(i)}
                className={cn("flex", tile.className)}
              >
                <PreviewTile
                  entry={entry}
                  showSummary={false}
                  className="w-full"
                  previewClassName={tile.preview}
                />
              </motion.div>
            );
          })}

          <motion.div
            {...tileMotion(TILES.length)}
            className="flex sm:col-span-2 lg:col-span-4"
          >
            <MoreLink />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const REST = CATALOG.filter((c) => !TILES.some((t) => t.slug === c.slug));

function MoreLink() {
  const { ref, onPointerMove } = useSpotlight<HTMLAnchorElement>();

  return (
    <Link
      ref={ref}
      onPointerMove={onPointerMove}
      href="/components"
      className="spotlight group flex w-full flex-col justify-between p-5 outline-none focus-visible:border-white/25"
    >
      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
        {REST.length} more
      </p>
      <ul className="my-6 space-y-1.5 text-sm text-zinc-500">
        {REST.map((c) => (
          <li
            key={c.slug}
            className="transition-colors duration-200 group-hover:text-zinc-400"
          >
            {c.name}
          </li>
        ))}
      </ul>
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-100">
        Browse all {CATALOG.length}
        <ArrowRight
          className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}
