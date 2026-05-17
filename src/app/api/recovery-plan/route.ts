import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const habit = body?.habit ?? "habit";
  return NextResponse.json({
    habit,
    dailyGoals: [
      `Track ${habit} urges morning/afternoon/evening`,
      "Complete one replacement habit before peak craving hour",
    ],
    riskWindow: body?.urgeTime ?? "late evening",
    prevention: "Use breathing + movement + accountability ping during risk window",
  });
}
