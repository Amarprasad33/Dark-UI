"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/utils";
import { CATALOG, CATEGORIES, type Category } from "@/lib/catalog";
import { PreviewTile } from "@/components/previews/preview-tile";

/* ─────────────────────────────────────────────────────────
 * ANIMATION STORYBOARD — components gallery
 *
 * On first load:
 *    0ms   heading rises, y 10 → 0
 *   80ms   filter bar fades in
 *  160ms   tiles rise in reading order, y 14 → 0 (staggered 50ms)
 *
 * On filter change (no stagger — the response should feel instant):
 *          active pill slides to the new filter (shared layout)
 *          leaving tiles fade + settle to .98, ~150ms
 *          staying tiles glide to their new slots
 *          arriving tiles fade + settle up from .98
 *
 * Reduced motion: fades only, no movement.
 * ───────────────────────────────────────────────────────── */

const TIMING = {
  filters:     0.08, // s
  tilesStart:  0.16, // s
  tileStagger: 0.05, // s between tiles on first load
  settled:     900,  // ms — after this, tiles enter without stagger
};

const HEADER = {
  offsetY: 10,
  spring:  { type: "spring" as const, stiffness: 320, damping: 30 },
};

const PILL = {
  spring: { type: "spring" as const, stiffness: 520, damping: 40 },
};

const TILE = {
  offsetY:   14,
  restScale: 0.98,
  spring:    { type: "spring" as const, stiffness: 380, damping: 34 },
  exit:      { duration: 0.15, ease: [0.4, 0, 1, 1] as const },
};

type Filter = "All" | Category;
const FILTERS: Filter[] = ["All", ...CATEGORIES];

export function ComponentsGallery() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSettled(true), TIMING.settled);
    return () => clearTimeout(t);
  }, []);

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["All", CATALOG.length]]);
    for (const c of CATALOG) map.set(c.category, (map.get(c.category) ?? 0) + 1);
    return map;
  }, []);

  const visible = useMemo(
    () =>
      filter === "All" ? CATALOG : CATALOG.filter((c) => c.category === filter),
    [filter],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 sm:pt-36">
      <motion.header
        initial={{ opacity: 0, y: reduce ? 0 : HEADER.offsetY }}
        animate={{ opacity: 1, y: 0 }}
        transition={HEADER.spring}
        className="max-w-2xl"
      >
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          Collection
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-zinc-50 sm:text-5xl">
          Components
        </h1>
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-zinc-400">
          {CATALOG.length} animated components for dark interfaces. Every
          preview is live, so hover, click and drag them, then open the docs
          to add one to your project.
        </p>
      </motion.header>

      {/* Filter bar — sticks under the nav while you browse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: TIMING.filters }}
        className="sticky top-14 z-40 -mx-4 mt-10 border-b border-white/[0.06] bg-background/80 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6"
      >
        <LayoutGroup id="gallery-filters">
          <div
            role="group"
            aria-label="Filter components by category"
            className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,#000_82%,transparent)] [&::-webkit-scrollbar]:hidden"
          >
            {FILTERS.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative shrink-0 rounded-full px-3.5 py-1.5 text-[13px] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-white/30",
                    active ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-200",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={reduce ? { duration: 0 } : PILL.spring}
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]"
                    />
                  ) : null}
                  <span className="relative flex items-center gap-2">
                    {f}
                    <span
                      className={cn(
                        "font-mono text-[11px] tabular-nums",
                        active ? "text-zinc-400" : "text-zinc-600",
                      )}
                    >
                      {counts.get(f) ?? 0}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </motion.div>

      <div
        aria-live="polite"
        className="sr-only"
      >{`Showing ${visible.length} ${filter === "All" ? "" : filter.toLowerCase()} components`}</div>

      <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((entry, i) => (
            <motion.li
              key={entry.slug}
              layout={reduce ? false : "position"}
              initial={{
                opacity: 0,
                y: reduce || settled ? 0 : TILE.offsetY,
                scale: reduce || !settled ? 1 : TILE.restScale,
              }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                scale: reduce ? 1 : TILE.restScale,
                transition: TILE.exit,
              }}
              transition={{
                ...TILE.spring,
                delay: settled ? 0 : TIMING.tilesStart + i * TIMING.tileStagger,
              }}
              className={cn(
                "flex",
                // An odd count would orphan the last tile — let it span instead.
                visible.length % 2 === 1 &&
                  i === visible.length - 1 &&
                  "md:col-span-2",
              )}
            >
              <PreviewTile
                entry={entry}
                className="w-full"
                previewClassName="h-80 sm:h-[26rem]"
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
