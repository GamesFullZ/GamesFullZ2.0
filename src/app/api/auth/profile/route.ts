import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      error: "Custom /api/auth/profile is disabled. Use Better Auth endpoints at /api/auth/[...all] instead.",
      code: "NOT_IMPLEMENTED",
    },
    { status: 501 }
  );
}