import Link from "next/link";
import { AnimatedCard } from "@/components/animated-card";
import { Shell } from "@/components/shell";

const features = [
  "AI-driven recovery plans tailored to triggers, routines, and emotional signals",
  "Local-first private logs for cravings, relapses, journals, and therapist chats",
  "Advanced analytics: urge heatmaps, mood correlation, relapse pattern detection",
  "Panic-mode support with instant coaching and emergency coping toolkit",
  "Gamified but respectful motivation: XP, milestones, daily quests, recovery rank",
  "Monthly review reports with emotional trends, health gains, and next-step planning",
];

export default function Home() {
  return (
    <Shell
      title="Reset — your recovery operating system"
      subtitle="A premium, emotionally intelligent full-stack recovery app for breaking addictive loops with data, psychology, and compassionate AI support."
    >
      <section className="grid gap-6 lg:grid-cols-2">
        <AnimatedCard className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-6">
          <h2 className="text-2xl font-semibold">Hopeful, private, and non-judgmental</h2>
          <p className="mt-3 text-zinc-200">
            Track doomscrolling, nicotine, gambling, porn, junk food, procrastination, and more with behavior-aware coaching that never shames you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-900" href="/onboarding">
              Start personalized onboarding
            </Link>
            <Link className="rounded-full border border-white/30 px-5 py-2 text-sm font-semibold" href="/dashboard">
              Open dashboard
            </Link>
          </div>
        </AnimatedCard>
        <AnimatedCard className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold">Live product preview</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["Recovery score", "87 / 100"],
              ["Active streak", "11 days"],
              ["Time reclaimed", "19 hours"],
              ["Relapse risk tonight", "Moderate"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/10 bg-black/30 p-3">
                <p className="text-xs text-zinc-400">{k}</p>
                <p className="mt-1 text-xl font-semibold">{v}</p>
              </div>
            ))}
          </div>
        </AnimatedCard>
      </section>

      <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
        <h3 className="text-xl font-semibold">Feature highlights</h3>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {features.map((feature) => (
            <li key={feature} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-zinc-200">
              {feature}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        {[
          ["4.9/5", "User-rated emotional support"],
          ["42%", "Average craving drop after 3 weeks"],
          ["91%", "Users report feeling safer with local-first privacy"],
        ].map(([stat, label]) => (
          <div key={stat} className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
            <p className="text-3xl font-semibold text-cyan-200">{stat}</p>
            <p className="mt-2 text-sm text-zinc-300">{label}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-semibold">Testimonials</h3>
          <div className="mt-4 space-y-3 text-zinc-300">
            <p>“Reset feels like having a calm coach who actually understands my hardest hours.” — Anonymous</p>
            <p>“The monthly recap turned vague guilt into clear momentum.” — Anonymous</p>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-semibold">FAQ</h3>
          <ul className="mt-4 space-y-3 text-sm text-zinc-300">
            <li><strong>Is my data private?</strong> Yes, sensitive logs are stored locally by default.</li>
            <li><strong>Can I use it offline?</strong> Yes, PWA-ready local workflows continue without internet.</li>
            <li><strong>Can I export my history?</strong> Yes, encrypted export/import is included.</li>
          </ul>
        </div>
      </section>
    </Shell>
  );
}
