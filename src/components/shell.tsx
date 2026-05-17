import { Nav } from "@/components/nav";

export function Shell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-slate-950 to-zinc-900 text-zinc-100">
      <Nav />
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <section className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-zinc-300">{subtitle}</p>
        </section>
        {children}
      </main>
    </div>
  );
}
