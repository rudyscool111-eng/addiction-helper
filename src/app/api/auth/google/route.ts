import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Google OAuth route scaffolded. Wire provider credentials to enable production login.",
  });
}
