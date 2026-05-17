import { Shell } from "@/components/shell";
import { CheckInChart, MonthlyBars, UrgeHeatLine } from "@/components/charts";
import { checkIns, relapses, urgeHeatmap } from "@/lib/mock-data";

const monthly = [
  { name: "Streak gain", value: 19 },
  { name: "Relapse drop", value: 7 },
  { name: "Mood uplift", value: 24 },
  { name: "Craving drop", value: 31 },
];

export default function AnalyticsPage() {
  return (
    <Shell
      title="Advanced Recovery Analytics"
      subtitle="Correlate cravings, sleep, stress, and relapse windows with trend intelligence and predictive recommendations."
    >
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-semibold">Mood correlation chart</h2>
          <CheckInChart data={checkIns} />
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-semibold">Peak-hour craving map</h2>
          <UrgeHeatLine data={urgeHeatmap} />
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-lg font-semibold">Monthly improvement report</h2>
        <MonthlyBars data={monthly} />
      </section>

      <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-lg font-semibold">Relapse pattern analysis</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {relapses.map((entry) => (
            <li key={entry.day + entry.time} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-sm text-zinc-200">
              <strong>{entry.day} at {entry.time}</strong>
              <p className="mt-1">Trigger: {entry.trigger} · Emotion: {entry.emotion} · Intensity: {entry.intensity}/10</p>
              <p className="mt-1 text-zinc-300">{entry.reason}</p>
            </li>
          ))}
        </ul>
      </section>
    </Shell>
  );
}
