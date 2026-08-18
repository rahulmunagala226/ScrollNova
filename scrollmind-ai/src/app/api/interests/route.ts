import { NextResponse } from "next/server";
import { weeklyScrollData, categoryBreakdown } from "@/data/analytics";
import type { ApiResponse, WeeklyDataPoint, CategoryBreakdown } from "@/types";

export async function GET() {
  const response: ApiResponse<{
    weekly: WeeklyDataPoint[];
    categories: CategoryBreakdown[];
    productivityScore: number;
    retentionGainPct: number;
  }> = {
    success: true,
    data: {
      weekly: weeklyScrollData,
      categories: categoryBreakdown,
      productivityScore: 78,
      retentionGainPct: 24,
    },
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}
