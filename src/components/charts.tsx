"use client";

import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, AreaChart, Area, BarChart, Bar } from "recharts";
import type { DailyCheckIn, UrgePoint } from "@/lib/types";

export function CheckInChart({ data }: { data: DailyCheckIn[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
          <XAxis dataKey="day" stroke="#a1a1aa" />
          <YAxis stroke="#a1a1aa" />
          <Tooltip />
          <Line type="monotone" dataKey="mood" stroke="#38bdf8" strokeWidth={3} />
          <Line type="monotone" dataKey="cravings" stroke="#f97316" strokeWidth={3} />
          <Line type="monotone" dataKey="confidence" stroke="#34d399" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function UrgeHeatLine({ data }: { data: UrgePoint[] }) {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
          <XAxis dataKey="hour" stroke="#a1a1aa" />
          <YAxis stroke="#a1a1aa" domain={[0, 10]} />
          <Tooltip />
          <Area type="monotone" dataKey="value" stroke="#f472b6" fill="#f472b655" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MonthlyBars({ data }: { data: Array<{ name: string; value: number }> }) {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#3f3f46" />
          <XAxis dataKey="name" stroke="#a1a1aa" />
          <YAxis stroke="#a1a1aa" />
          <Tooltip />
          <Bar dataKey="value" fill="#60a5fa" radius={8} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
