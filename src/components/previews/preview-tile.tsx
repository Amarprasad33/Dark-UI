"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { docsHref, NEWEST, type CatalogEntry } from "@/lib/catalog";
import { LivePreview } from "./live-preview";
import { useSpotlight } from "./use-spotlight";

/**
 * A live component in a lit frame. The border catches a soft light that
 * follows the pointer (see `.spotlight` in globals.css). Pointer position
 * is written straight to CSS variables, so moving across a tile never
 * re-renders React.
 */
export function PreviewTile({
  entry,
  className,
  previewClassName,
  showSummary = true,
}: {
  entry: CatalogEntry;
  className?: string;
  previewClassName?: string;
  showSummary?: boolean;
}) {
  const { ref, onPointerMove } = useSpotlight<HTMLElement>();
  const isNew = entry.slug === NEWEST.slug;

  return (
    <article
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn("spotlight group flex flex-col", className)}
    >
      <LivePreview
        slug={entry.slug}
        // flex-auto (not flex-1): keeps the explicit preview height as the
        // basis, and still lets a tile grow when its grid row is taller.
        className={cn("flex-auto", previewClassName)}
      />

      <Link
        href={docsHref(entry.slug)}
        className="relative flex items-center gap-3 border-t border-white/[0.06] px-4 py-3 outline-none transition-colors duration-150 hover:bg-white/[0.02] focus-visible:bg-white/[0.04]"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-sm font-medium text-zinc-100">
              {entry.name}
            </h3>
            {isNew ? (
              <span className="rounded-full border border-white/10 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                New
              </span>
            ) : null}
          </div>
          {showSummary ? (
            <p className="mt-0.5 truncate text-[13px] text-zinc-500">
              {entry.summary}
            </p>
          ) : null}
        </div>
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full text-zinc-500 transition-[color,transform] duration-200 ease-out group-hover:text-zinc-200 [a:hover>&]:translate-x-0.5 [a:hover>&]:-translate-y-0.5">
          <ArrowUpRight className="size-4" aria-hidden />
          <span className="sr-only">Open {entry.name} docs</span>
        </span>
      </Link>
    </article>
  );
}
