import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "Custom /api/auth/login is disabled. Use Better Auth endpoints at /api/auth/[...all] instead.",
      code: "NOT_IMPLEMENTED",
    },
    { status: 501 }
  );
}