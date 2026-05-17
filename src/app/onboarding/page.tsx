"use client";

import { useMemo, useState } from "react";
import { Shell } from "@/components/shell";

type FormState = {
  habit: string;
  duration: string;
  severity: string;
  triggers: string;
  urgeTime: string;
  emotions: string;
  goals: string;
  why: string;
  previousMethods: string;
  stress: string;
  sleep: string;
  routine: string;
  confidence: string;
  weaknessMoments: string;
  coachingStyle: "strict" | "gentle";
};

const initial: FormState = {
  habit: "",
  duration: "",
  severity: "",
  triggers: "",
  urgeTime: "",
  emotions: "",
  goals: "",
  why: "",
  previousMethods: "",
  stress: "",
  sleep: "",
  routine: "",
  confidence: "",
  weaknessMoments: "",
  coachingStyle: "gentle",
};

export default function OnboardingPage() {
  const [state, setState] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);

  const plan = useMemo(() => {
    if (!submitted) return null;
    return {
      dailyGoal: `Track ${state.habit || "urges"} 3x/day and complete one replacement routine.`,
      prevention: `Guard against ${state.triggers || "top triggers"} around ${state.urgeTime || "peak urge windows"} with pre-planned alternatives.`,
      estimate: `With consistency, projected health gain improves over 30 days with reduced stress from ${state.stress || "current"} baseline.`,
      replacement: `Try short walk + hydration + breathing before acting on ${state.emotions || "urge emotions"}.`,
      motivation: state.coachingStyle === "strict" ? "Strict Accountability Mode" : "Calm Therapist Mode",
      focus: "4-7-8 breathing + 25-minute focus sprint during high-risk windows.",
      emergency: `If cravings spike during ${state.weaknessMoments || "weak moments"}, use panic button + 90-second delay protocol.`,
    };
  }, [state, submitted]);

  const setField = (key: keyof FormState, value: string) => setState((old) => ({ ...old, [key]: value }));

  return (
    <Shell
      title="Personalized Recovery Setup"
      subtitle="A smooth onboarding flow that captures your context, triggers, emotional patterns, and coaching style before generating your first AI recovery protocol."
    >
      <form className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
        {([
          ["habit", "Addiction or habit to quit"],
          ["duration", "How long have you struggled?"],
          ["severity", "How severe is it?"],
          ["triggers", "Main triggers"],
          ["urgeTime", "When urges usually happen"],
          ["emotions", "Connected emotions"],
          ["goals", "Goals and milestones"],
          ["why", "Why you want to quit"],
          ["previousMethods", "Methods you tried before"],
          ["stress", "Current stress level"],
          ["sleep", "Sleep habits"],
          ["routine", "Daily routines"],
          ["confidence", "Confidence level"],
          ["weaknessMoments", "Biggest weakness moments"],
        ] as Array<[keyof FormState, string]>).map(([key, label]) => (
          <label key={key} className="grid gap-2 text-sm">
            <span className="text-zinc-200">{label}</span>
            <input
              className="rounded-xl border border-white/20 bg-black/30 px-3 py-2 outline-none ring-cyan-300/40 focus:ring"
              value={state[key]}
              onChange={(e) => setField(key, e.target.value)}
              required
            />
          </label>
        ))}

        <label className="grid gap-2 text-sm">
          <span className="text-zinc-200">Coaching style preference</span>
          <select
            className="rounded-xl border border-white/20 bg-black/30 px-3 py-2"
            value={state.coachingStyle}
            onChange={(e) => setField("coachingStyle", e.target.value)}
          >
            <option value="gentle">Gentle coaching</option>
            <option value="strict">Strict accountability</option>
          </select>
        </label>

        <button type="submit" className="mt-2 rounded-full bg-white px-5 py-2 font-semibold text-zinc-900">
          Generate personalized recovery plan
        </button>
      </form>

      {plan && (
        <section className="mt-6 grid gap-4 rounded-3xl border border-emerald-300/30 bg-emerald-300/10 p-6">
          <h2 className="text-2xl font-semibold">Your AI-generated recovery blueprint</h2>
          <ul className="grid gap-3 text-sm text-zinc-100 md:grid-cols-2">
            <li><strong>Daily goals:</strong> {plan.dailyGoal}</li>
            <li><strong>Trigger prevention:</strong> {plan.prevention}</li>
            <li><strong>Health estimate:</strong> {plan.estimate}</li>
            <li><strong>Habit replacement:</strong> {plan.replacement}</li>
            <li><strong>Motivation style:</strong> {plan.motivation}</li>
            <li><strong>Focus protocol:</strong> {plan.focus}</li>
            <li><strong>Emergency method:</strong> {plan.emergency}</li>
          </ul>
        </section>
      )}
    </Shell>
  );
}
