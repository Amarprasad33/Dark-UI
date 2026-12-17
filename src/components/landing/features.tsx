import { FadeIn } from "./fade-in";

/* Three honest claims, each one checkable in the code. */
const PRINCIPLES = [
  {
    title: "Light that means something",
    body: "Glows, beams and flicker show where focus is, what changed and what is switched on. They aren't just decoration.",
  },
  {
    title: "Springs, not timelines",
    body: "Motion runs on spring physics, so a tab, card or pill can be interrupted mid-flight and still land smoothly.",
  },
  {
    title: "Code you own",
    body: "Each component is a single file. Add it with the shadcn CLI, then change anything. There's no package to update.",
  },
];

export function Features() {
  return (
    <section
      aria-labelledby="principles-heading"
      className="border-t border-white/[0.06] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <FadeIn>
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Principles
          </p>
          <h2
            id="principles-heading"
            className="mt-2 max-w-[14ch] text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-zinc-50 sm:text-4xl"
          >
            Light is the material.
          </h2>
        </FadeIn>

        <ol className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {PRINCIPLES.map((item, i) => (
            <FadeIn
              key={item.title}
              as="li"
              delay={0.06 * i}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-7 sm:grid-cols-[3.5rem_minmax(0,14rem)_minmax(0,1fr)] sm:gap-x-6"
            >
                <span className="font-mono text-xs tabular-nums text-zinc-600 sm:pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[15px] font-medium text-zinc-100">
                  {item.title}
                </h3>
                <p className="col-start-2 mt-1.5 text-[15px] leading-relaxed text-zinc-400 sm:col-start-3 sm:mt-0">
                  {item.body}
                </p>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
