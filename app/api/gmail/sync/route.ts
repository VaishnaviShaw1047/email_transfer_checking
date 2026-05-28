import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    status: "queued",
    message: "Gmail sync route is ready. Add Supabase token persistence to process connected accounts."
  });
}
