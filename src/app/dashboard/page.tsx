import { Shell } from "@/components/shell";
import { CheckInChart, UrgeHeatLine } from "@/components/charts";
import { addictions, aiInsights, checkIns, urgeHeatmap } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <Shell
      title="Addiction Dashboard"
      subtitle="Track streaks, relapses, urge intensity, mood trends, time and money saved, and AI pattern insights in one calming, high-clarity workspace."
    >
      <section className="grid gap-4 lg:grid-cols-2">
        {addictions.map((item) => (
          <article key={item.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-start justify-between">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <span className="rounded-full border border-white/20 px-2 py-1 text-xs uppercase">{item.quitStyle.replace("_", " ")}</span>
            </div>
            <p className="mt-2 text-sm text-zinc-300">{item.why}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-black/25 p-3">Current streak: <strong>{item.currentStreak}d</strong></div>
              <div className="rounded-2xl bg-black/25 p-3">Longest streak: <strong>{item.longestStreak}d</strong></div>
              <div className="rounded-2xl bg-black/25 p-3">Relapses: <strong>{item.relapses}</strong></div>
              <div className="rounded-2xl bg-black/25 p-3">Urge level: <strong>{item.urgeLevel}/10</strong></div>
              <div className="rounded-2xl bg-black/25 p-3">Time saved: <strong>{item.timeSavedHours}h</strong></div>
              <div className="rounded-2xl bg-black/25 p-3">Money saved: <strong>${item.moneySaved}</strong></div>
            </div>
            <div className="mt-4 text-sm text-zinc-300">
              <strong className="text-zinc-100">Health improvements:</strong> {item.healthImprovements.join(" · ")}
            </div>
          </article>
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold">Mood vs cravings trend</h3>
          <CheckInChart data={checkIns} />
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-semibold">Urge peak heatline (1–10)</h3>
          <UrgeHeatLine data={urgeHeatmap} />
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <h3 className="text-lg font-semibold">AI relapse prevention insights</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {aiInsights.map((insight) => (
            <article key={insight.title} className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <h4 className="font-medium">{insight.title}</h4>
              <p className="mt-2 text-sm text-zinc-300">{insight.insight}</p>
              <p className="mt-3 text-sm text-cyan-200">{insight.action}</p>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
