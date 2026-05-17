"use client";

import { useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { getPrivateData, savePrivateData } from "@/lib/local-first";

type Mode = "Motivator" | "Calm Therapist" | "Strict Accountability" | "Logical Coaching";

type Message = { role: "user" | "assistant"; text: string };

const defaultMessages: Message[] = [
  { role: "assistant", text: "I am here with you. Tell me what urge you are feeling right now." },
];

export default function AICompanionPage() {
  const [mode, setMode] = useState<Mode>("Calm Therapist");
  const [messages, setMessages] = useState<Message[]>(defaultMessages);
  const [input, setInput] = useState("");

  useEffect(() => {
    void getPrivateData<Message[]>("ai-chat").then((stored) => {
      if (stored && stored.length) setMessages(stored);
    });
  }, []);

  useEffect(() => {
    void savePrivateData("ai-chat", messages);
  }, [messages]);

  const reply = (text: string) => {
    const styles: Record<Mode, string> = {
      Motivator: "You have already survived hard moments. Ride this urge wave for 90 seconds. You are building proof.",
      "Calm Therapist": "Pause. Inhale for 4, hold for 4, exhale for 6. Name the feeling, not the impulse.",
      "Strict Accountability": "This is a decision point. Open your reasons page and commit to the next 10 minutes urge-free.",
      "Logical Coaching": "Trigger detected. Choose a replacement behavior now: walk, water, breath, or journal.",
    };

    return `${styles[mode]}\n\nBased on your message: "${text.slice(0, 120)}"`;
  };

  const send = () => {
    if (!input.trim()) return;
    const user: Message = { role: "user", text: input.trim() };
    const assistant: Message = { role: "assistant", text: reply(user.text) };
    setMessages((old) => [...old, user, assistant]);
    setInput("");
  };

  const panic = () => {
    const panicMsg: Message = {
      role: "assistant",
      text: "Panic mode activated. Put both feet on the floor, inhale slowly, and delay action for 120 seconds. You are safe and in control.",
    };
    setMessages((old) => [...old, panicMsg]);
  };

  return (
    <Shell
      title="AI Therapist & Recovery Companion"
      subtitle="Talk openly about urges, relapses, and emotions. Conversations stay local by default and adapt to your selected coaching mode."
    >
      <section className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-wrap items-center gap-2">
          {(["Motivator", "Calm Therapist", "Strict Accountability", "Logical Coaching"] as Mode[]).map((option) => (
            <button
              key={option}
              onClick={() => setMode(option)}
              className={`rounded-full px-3 py-1 text-sm ${mode === option ? "bg-cyan-300 text-zinc-900" : "bg-white/10 text-zinc-200"}`}
            >
              {option} Mode
            </button>
          ))}
          <button onClick={panic} className="ml-auto rounded-full bg-rose-400 px-4 py-1.5 text-sm font-semibold text-rose-950">
            Panic button
          </button>
        </div>

        <div className="max-h-[420px] space-y-3 overflow-y-auto rounded-2xl border border-white/10 bg-black/35 p-4">
          {messages.map((m, i) => (
            <div key={i} className={`max-w-[90%] rounded-2xl p-3 text-sm ${m.role === "assistant" ? "bg-cyan-300/20" : "ml-auto bg-white/10"}`}>
              {m.text}
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Share what you are feeling..."
            className="flex-1 rounded-xl border border-white/20 bg-black/30 px-3 py-2"
          />
          <button onClick={send} className="rounded-xl bg-white px-4 py-2 font-semibold text-zinc-900">
            Send
          </button>
        </div>
      </section>
    </Shell>
  );
}
