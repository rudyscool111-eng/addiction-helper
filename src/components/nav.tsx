import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  ["Home", "/"],
  ["Auth", "/auth"],
  ["Onboarding", "/onboarding"],
  ["Dashboard", "/dashboard"],
  ["AI Companion", "/ai-companion"],
  ["Analytics", "/analytics"],
  ["Emergency", "/emergency"],
  ["Community", "/community"],
  ["Monthly Review", "/monthly-review"],
] as const;

export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-zinc-950/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight text-white">
          Reset
        </Link>
        <nav className="hidden gap-4 md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm text-zinc-300 transition hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
