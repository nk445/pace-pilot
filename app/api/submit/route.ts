import { NextResponse } from "next/server";
import { handleForm } from "@/server/handleForm";
import { Target } from "lucide-react";
import { basename } from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await handleForm({
        base: body.base,
        target: body.target,
        weeks: body.weeks
    });
    return NextResponse.json({ ok: true, result }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Something went wrong.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}