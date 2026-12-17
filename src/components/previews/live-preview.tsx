"use client";

import dynamic from "next/dynamic";
import { motion, useInView } from "motion/react";
import { useRef, type ComponentType } from "react";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────────────────
 * LIVE PREVIEWS
 *
 * Each registry component is code-split and only mounted once
 * its tile comes within MOUNT.margin of the viewport, so a page
 * of eleven live demos costs nothing until you scroll to them.
 *
 * Registry components are rendered untouched. Where a demo ships
 * its own showcase chrome (backgrounds, padding, fixed heights),
 * `frame` strips it with descendant selectors instead of editing
 * the component itself.
 * ───────────────────────────────────────────────────────── */

const MOUNT = {
  margin: "240px 0px" as const, // start loading a little before the tile is visible
  fadeIn: { duration: 0.4, ease: [0.23, 1, 0.32, 1] as const },
};

interface PreviewConfig {
  Component: ComponentType<Record<string, unknown>>;
  props?: Record<string, unknown>;
  /** Classes applied to the element that wraps the component */
  frame?: string;
}

const load = (loader: () => Promise<{ default: ComponentType<never> }>) =>
  dynamic(loader as () => Promise<{ default: ComponentType<Record<string, unknown>> }>, {
    ssr: false,
  });

const PREVIEWS: Record<string, PreviewConfig> = {
  "flashlight-tabs": {
    Component: load(() => import("@/registry/iris/flashlight-tabs")),
    // The demo wraps itself in a full-width grey panel — drop it.
    frame:
      "w-full [&>main]:bg-transparent [&>main]:px-0 [&_.comp]:h-auto [&_.comp]:border-0 [&_.comp]:bg-transparent",
  },
  "lamp-card": {
    Component: load(() => import("@/registry/iris/lamp-card")),
    props: {
      title: "Light follows attention",
      description:
        "Move across the card. The lamp turns to find you, and only what it lights can be read.",
    },
  },
  "inclusion-tabs": {
    Component: load(() => import("@/registry/iris/inclusion-tabs")),
  },
  "tubelight-accordion": {
    Component: load(() => import("@/registry/iris/tubelight-accordion")),
    frame: "w-full flex justify-center px-6",
  },
  "magnetic-filings": {
    Component: load(() => import("@/registry/iris/magnetic-filings")),
    props: { className: "p-0" },
    frame: "max-sm:scale-[0.78]",
  },
  "text-morph-button": {
    Component: load(() => import("@/registry/iris/text-morph-button")),
  },
  "luminated-checkbox": {
    Component: load(() => import("@/registry/iris/luminated-checkbox")),
    frame: "px-6",
  },
  "smooth-accordion": {
    Component: load(() => import("@/registry/iris/smooth-accordion")),
    frame: "max-sm:scale-[0.82]",
  },
  "gooey-menu": {
    Component: load(() => import("@/registry/iris/gooey-menu")),
  },
  "draggable-cards": {
    Component: load(() => import("@/registry/iris/draggable-cards")),
    props: { className: "bg-transparent" },
    frame: "w-full h-full",
  },
  "multi-follow-cursor": {
    Component: load(() => import("@/registry/iris/multi-follow-cursor")),
    frame: "absolute inset-0 [&_.text-2xl]:text-lg [&_.text-2xl]:text-zinc-400",
  },
};

export function LivePreview({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isNear = useInView(ref, { once: true, margin: MOUNT.margin });
  const config = PREVIEWS[slug];

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        className,
      )}
    >
      {isNear && config ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={MOUNT.fadeIn}
          className={cn("flex items-center justify-center", config.frame)}
        >
          <config.Component {...config.props} />
        </motion.div>
      ) : null}
    </div>
  );
}
