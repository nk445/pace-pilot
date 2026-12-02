import { NextResponse } from "next/server";
import { handleForm } from "@/server/handleForm";
import type { Schedule } from "@/types/schedule";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const schedule: Schedule = await handleForm({
      base: body.base,
      target: body.target,
      weeks: body.weeks,
      sessions: body.sessions
    });
    return NextResponse.json({ ok: true, schedule }, { status: 200 });
  } catch (error) {
    const message = (error instanceof Error ?
      error.message : "Something went wrong.");
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}