import { Shell } from "@/components/shell";

export default function EmergencyPage() {
  return (
    <Shell
      title="Emergency Toolkit"
      subtitle="Immediate support for high-craving moments: breathing, distraction, reasons-to-quit, focus timers, and trusted contacts."
    >
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          ["Breathing reset", "Box breathing 4-4-4-4 with guided rhythm"],
          ["Focus timer", "25-minute urge-interruption sprint"],
          ["Reasons I started", "Personal motivation vault and relapse shield"],
          ["Distraction activities", "Quick routines to redirect attention safely"],
          ["Motivational media", "Short videos/audio for craving waves"],
          ["Emergency contacts", "Reach accountability partner or trusted person"],
        ].map(([title, body]) => (
          <article key={title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-zinc-300">{body}</p>
            <button className="mt-4 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-zinc-900">Launch</button>
          </article>
        ))}
      </section>
    </Shell>
  );
}
