"use client";

import { useState } from "react";
import { Shell } from "@/components/shell";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");

  const call = async (path: string) => {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setResult(JSON.stringify(data, null, 2));
  };

  return (
    <Shell title="Auth" subtitle="Secure auth scaffolding with signup, login, and Google OAuth route placeholders.">
      <section className="max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="grid gap-3">
          <input className="rounded-xl border border-white/20 bg-black/30 px-3 py-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="rounded-xl border border-white/20 bg-black/30 px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => void call("/api/auth/signup")} className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-zinc-900">Signup</button>
          <button onClick={() => void call("/api/auth/login")} className="rounded-full bg-cyan-300 px-4 py-1.5 text-sm font-semibold text-zinc-900">Login</button>
          <a href="/api/auth/google" className="rounded-full border border-white/30 px-4 py-1.5 text-sm">Google OAuth route</a>
        </div>
        <pre className="mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-3 text-xs text-zinc-300">{result || "API responses appear here."}</pre>
      </section>
    </Shell>
  );
}
