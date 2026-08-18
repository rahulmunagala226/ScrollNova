import { NextResponse } from "next/server";
import { mockLessons } from "@/data/lessons";
import type { ApiResponse, Lesson } from "@/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const filtered = category
    ? mockLessons.filter((l) => l.category === category)
    : mockLessons;

  const response: ApiResponse<Lesson[]> = {
    success: true,
    data: filtered,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}

// POST to advance progress on a lesson: body = { id: string, increment: number }
export async function POST(request: Request) {
  const { id, increment = 25 } = await request.json();
  const lesson = mockLessons.find((l) => l.id === id);

  if (!lesson) {
    return NextResponse.json(
      { success: false, data: null, message: "Lesson not found." },
      { status: 404 }
    );
  }

  const updated: Lesson = {
    ...lesson,
    progressPct: Math.min(lesson.progressPct + increment, 100),
  };

  const response: ApiResponse<Lesson> = {
    success: true,
    data: updated,
    message: `Progress updated for "${lesson.title}".`,
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}
