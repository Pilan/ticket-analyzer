import { NextRequest, NextResponse } from "next/server";
import { analyzeTicket } from "@/lib/claude";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ticket } = body as { ticket?: string };

    if (!ticket || ticket.trim().length === 0) {
      return NextResponse.json(
        { error: "Ticket content cannot be empty." },
        { status: 400 }
      );
    }

    const result = await analyzeTicket(ticket.trim());
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Analysis error:", error);
    const message =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
