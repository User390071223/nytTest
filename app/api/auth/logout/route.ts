import { NextResponse } from "next/server";
import { clearSession, getSessionId } from "@/app/lib/session";

export async function GET() {
  const sessionId = await getSessionId();
  clearSession(sessionId);
  return NextResponse.redirect(new URL("/", process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"));
}


