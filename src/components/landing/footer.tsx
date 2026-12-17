import Link from "next/link";
import { Logo } from "./logo";
import { GITHUB_URL } from "@/lib/catalog";

const LINKS = [
  { label: "Components", href: "/components" },
  { label: "Docs", href: "/docs" },
  { label: "GitHub", href: GITHUB_URL, external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-sm text-zinc-500">
          <Logo width={14} height={19} className="text-zinc-400" />
          <span className="font-medium text-zinc-300">Dark UI</span>
          <span aria-hidden className="text-zinc-700">
            /
          </span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <nav aria-label="Footer" className="flex gap-6 text-sm text-zinc-500">
          {LINKS.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-150 hover:text-zinc-100"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors duration-150 hover:text-zinc-100"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
