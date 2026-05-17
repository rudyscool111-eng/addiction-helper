import { Shell } from "@/components/shell";

export default function MonthlyReviewPage() {
  return (
    <Shell
      title="Monthly Recovery Review"
      subtitle="A rewarding end-of-month recap with streak progress, emotional trends, trigger breakdowns, achievements, and AI next-month strategy."
    >
      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Streak progress", "+19 days net"],
          ["Relapse count", "4 (down from 7)"],
          ["Money saved", "$84"],
          ["Time saved", "19 hours"],
          ["Craving trend", "-31%"],
          ["Mental wellness", "Mood +24%"],
        ].map(([label, value]) => (
          <article key={label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-zinc-300">{label}</p>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </article>
        ))}
      </section>
      <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-zinc-200">
        <h2 className="text-lg font-semibold">AI motivational summary</h2>
        <p className="mt-3">
          You proved strongest on weekends with better sleep and structure. Next month, protect weekday evenings, keep panic protocol ready after work,
          and scale your replacement habits from reactive to automatic.
        </p>
      </section>
    </Shell>
  );
}
