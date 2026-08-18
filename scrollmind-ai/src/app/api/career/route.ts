import { NextResponse } from "next/server";
import { mockCareerRoles } from "@/data/careers";
import type { ApiResponse, CareerRole } from "@/types";

export async function GET() {
  const response: ApiResponse<CareerRole[]> = {
    success: true,
    data: mockCareerRoles,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}
