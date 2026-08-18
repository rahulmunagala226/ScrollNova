"use client";

import { useState, useCallback } from "react";
import { useFetch } from "./useFetch";
import type { Lesson } from "@/types";

export function useLessons(category?: string) {
  const url = category
    ? `/api/recommendations?category=${encodeURIComponent(category)}`
    : "/api/recommendations";
  const fetchState = useFetch<Lesson[]>(url);
  const [lessons, setLessons] = useState<Lesson[] | null>(null);

  if (fetchState.data && !lessons) {
    setLessons(fetchState.data);
  }

  const advanceLesson = useCallback(async (id: string, increment = 25) => {
    // Optimistic update
    setLessons((prev) =>
      prev
        ? prev.map((l) =>
            l.id === id
              ? { ...l, progressPct: Math.min(l.progressPct + increment, 100) }
              : l
          )
        : prev
    );

    await fetch("/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, increment }),
    });
  }, []);

  return {
    lessons: lessons ?? fetchState.data,
    loading: fetchState.loading,
    error: fetchState.error,
    advanceLesson,
    refetch: fetchState.refetch,
  };
}
