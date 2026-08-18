"use client";

import { useFetch } from "./useFetch";
import type { UserProfile } from "@/types";

export function useProfile() {
  return useFetch<UserProfile>("/api/profile");
}
