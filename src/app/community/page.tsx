import { Shell } from "@/components/shell";

export default function CommunityPage() {
  return (
    <Shell
      title="Anonymous Community"
      subtitle="Optional support feed with moderation, anti-toxicity filtering, group challenges, and accountability partners."
    >
      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-semibold">Milestone feed</h2>
          <p className="mt-2 text-sm text-zinc-300">Share streak wins anonymously and encourage others without judgment.</p>
        </article>
        <article className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg font-semibold">Safety & moderation</h2>
          <p className="mt-2 text-sm text-zinc-300">Automated toxicity detection, keyword safeguards, and report tools keep the space supportive.</p>
        </article>
      </section>
    </Shell>
  );
}
