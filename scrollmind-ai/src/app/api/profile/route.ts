import { NextResponse } from "next/server";
import { mockUser } from "@/data/user";
import type { ApiResponse, UserProfile } from "@/types";

export async function GET() {
  const response: ApiResponse<UserProfile> = {
    success: true,
    data: mockUser,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}

export async function PATCH(request: Request) {
  const body = await request.json();
  // Merge patch into mock user (in-memory only)
  const updated: UserProfile = { ...mockUser, ...body };
  const response: ApiResponse<UserProfile> = {
    success: true,
    data: updated,
    message: "Profile updated successfully.",
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}
