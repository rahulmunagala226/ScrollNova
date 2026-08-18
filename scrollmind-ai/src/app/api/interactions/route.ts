import { NextResponse } from "next/server";
import { mockReels } from "@/data/reels";
import type { ApiResponse, Reel } from "@/types";

// POST body: { reelId: string, event: "watch" | "bookmark" | "like", durationSec?: number }
export async function POST(request: Request) {
  const body = await request.json();
  const { reelId, event, durationSec } = body;

  const reel = mockReels.find((r) => r.id === reelId);
  if (!reel) {
    return NextResponse.json(
      { success: false, data: null, message: "Reel not found." },
      { status: 404 }
    );
  }

  const xpDelta =
    event === "watch" ? Math.round((durationSec ?? 0) * 2) : event === "bookmark" ? 20 : 5;

  return NextResponse.json({
    success: true,
    data: { reelId, event, xpAwarded: xpDelta },
    message: `Interaction "${event}" recorded. +${xpDelta} XP.`,
    timestamp: new Date().toISOString(),
  });
}
