"use client";

import { useState, useCallback } from "react";
import { useFetch } from "./useFetch";
import type { KnowledgeGap, ApiResponse } from "@/types";

export function useKnowledgeGaps() {
  const fetchState = useFetch<KnowledgeGap[]>("/api/knowledge-gaps");
  const [gaps, setGaps] = useState<KnowledgeGap[] | null>(null);

  // Sync fetched data into local state so we can optimistically update
  if (fetchState.data && !gaps) {
    setGaps(fetchState.data);
  }

  const resolveGap = useCallback(
    async (id: string): Promise<void> => {
      // Optimistic UI update
      setGaps((prev) =>
        prev
          ? prev.map((g) =>
              g.id === id
                ? { ...g, status: "Resolved", resolvedAt: new Date().toISOString() }
                : g
            )
          : prev
      );

      await fetch("/api/knowledge-gaps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    },
    []
  );

  return {
    gaps: gaps ?? fetchState.data,
    loading: fetchState.loading,
    error: fetchState.error,
    resolveGap,
    refetch: fetchState.refetch,
  };
}
