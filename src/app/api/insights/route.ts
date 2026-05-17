import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const relapses = Array.isArray(body?.relapses) ? body.relapses : [];

  const nights = relapses.filter((r: { time?: string }) => (r.time ?? "").startsWith("22") || (r.time ?? "").startsWith("23")).length;

  return NextResponse.json({
    summary: [
      nights > 0 ? "Most relapses cluster late at night." : "No strong late-night cluster detected yet.",
      "Stress appears linked to higher urge intensity.",
      "Weekends remain a critical prevention window.",
    ],
    recommendation: "Prepare an evening coping ritual and activate panic mode when stress > 6/10.",
  });
}
