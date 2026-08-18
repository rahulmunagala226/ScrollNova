import { NextResponse } from "next/server";
import { mockReels } from "@/data/reels";
import type { ApiResponse, Reel } from "@/types";

export async function GET() {
  const response: ApiResponse<Reel[]> = {
    success: true,
    data: mockReels,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}
