"use client";

import { useFetch } from "./useFetch";
import type { Reel } from "@/types";

export function useReels() {
  return useFetch<Reel[]>("/api/reels");
}
