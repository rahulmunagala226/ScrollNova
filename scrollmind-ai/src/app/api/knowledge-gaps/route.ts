import { NextResponse } from "next/server";
import { mockKnowledgeGaps } from "@/data/gaps";
import type { ApiResponse, KnowledgeGap } from "@/types";

export async function GET() {
  const response: ApiResponse<KnowledgeGap[]> = {
    success: true,
    data: mockKnowledgeGaps,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}

// POST to resolve a gap: body = { id: string }
export async function POST(request: Request) {
  const { id } = await request.json();
  const gap = mockKnowledgeGaps.find((g) => g.id === id);

  if (!gap) {
    return NextResponse.json(
      { success: false, data: null, message: "Gap not found." },
      { status: 404 }
    );
  }

  const updated: KnowledgeGap = {
    ...gap,
    status: "Resolved",
    resolvedAt: new Date().toISOString(),
  };

  const response: ApiResponse<KnowledgeGap> = {
    success: true,
    data: updated,
    message: `Gap "${gap.skill}" resolved. +${gap.xpReward} XP awarded.`,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}
