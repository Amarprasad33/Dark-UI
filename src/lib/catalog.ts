/**
 * Single source of truth for the component collection shown on the
 * landing page and the /components gallery. Docs content lives in
 * content/docs/components/<slug>.mdx — keep slugs in sync.
 */

export const CATEGORIES = [
  "Navigation",
  "Disclosure",
  "Cards",
  "Inputs",
  "Cursor",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface CatalogEntry {
  slug: string;
  name: string;
  /** One line, shown under the tile — keep it under ~70 characters */
  summary: string;
  category: Category;
  /** Date the component was added (YYYY-MM-DD) — drives the "New" badge */
  added: string;
}

export const CATALOG: CatalogEntry[] = [
  {
    slug: "flashlight-tabs",
    name: "Flashlight Tabs",
    summary: "Tabs lit from below by a glow that follows the selection.",
    category: "Navigation",
    added: "2026-02-21",
  },
  {
    slug: "lamp-card",
    name: "Lamp Card",
    summary: "A hanging lamp tracks the pointer and lights the text beneath it.",
    category: "Cards",
    added: "2026-03-03",
  },
  {
    slug: "inclusion-tabs",
    name: "Inclusion Tabs",
    summary: "A hover pill that springs between tabs and stretches to fit.",
    category: "Navigation",
    added: "2026-03-09",
  },
  {
    slug: "tubelight-accordion",
    name: "Tubelight Accordion",
    summary: "An accordion that flickers on like a fluorescent tube.",
    category: "Disclosure",
    added: "2026-02-04",
  },
  {
    slug: "magnetic-filings",
    name: "Magnetic Filings",
    summary: "A field of iron filings that turn to face the cursor.",
    category: "Cards",
    added: "2026-02-21",
  },
  {
    slug: "text-morph-button",
    name: "Text Morph Button",
    summary: "A button that morphs its label letter by letter on hover.",
    category: "Inputs",
    added: "2026-02-25",
  },
  {
    slug: "luminated-checkbox",
    name: "Luminated Checkbox",
    summary: "Checkboxes that strike through their label as they're ticked.",
    category: "Inputs",
    added: "2026-01-30",
  },
  {
    slug: "smooth-accordion",
    name: "Smooth Accordion",
    summary: "Rows that blur open and reshape their corners as they expand.",
    category: "Disclosure",
    added: "2026-02-06",
  },
  {
    slug: "gooey-menu",
    name: "Gooey Menu",
    summary: "A menu whose buttons melt out of one another as it opens.",
    category: "Navigation",
    added: "2026-02-21",
  },
  {
    slug: "draggable-cards",
    name: "Draggable Cards",
    summary: "A swipeable stack that springs the top card to the back.",
    category: "Cards",
    added: "2026-02-21",
  },
  {
    slug: "multi-follow-cursor",
    name: "Multi Follow Cursor",
    summary: "Three spring-weighted rings trailing the pointer at different speeds.",
    category: "Cursor",
    added: "2026-02-21",
  },
];

export const NEWEST: CatalogEntry = CATALOG.reduce((a, b) =>
  b.added > a.added ? b : a,
);

export const getEntry = (slug: string) =>
  CATALOG.find((entry) => entry.slug === slug);

export const docsHref = (slug: string) => `/docs/components/${slug}`;

export const GITHUB_URL = "https://github.com/Amarprasad33/Dark-UI";
