"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, Reel, KnowledgeGap, Lesson, CareerRole, Quest, FeedSource } from "@/types";
import { mockUser } from "@/data/user";
import { mockQuests } from "@/data/quests";
import { mockKnowledgeGaps } from "@/data/gaps";
import { mockLessons } from "@/data/lessons";
import { mockCareerRoles } from "@/data/careers";

interface AppStateContext {
  user: UserProfile;
  quests: Quest[];
  gaps: KnowledgeGap[];
  lessons: Lesson[];
  careers: CareerRole[];
  history: Reel[];
  addXP: (amount: number) => void;
  toggleQuest: (id: string) => void;
  resolveGap: (id: string) => void;
  advanceLesson: (id: string, progress: number) => void;
  setTargetCareer: (title: string) => void;
  linkAccount: (platform: FeedSource) => void;
  addHistoryItem: (reel: Reel) => void;
}

const AppStateContext = createContext<AppStateContext | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(mockUser);
  const [quests, setQuests] = useState<Quest[]>(mockQuests);
  const [gaps, setGaps] = useState<KnowledgeGap[]>(mockKnowledgeGaps);
  const [lessons, setLessons] = useState<Lesson[]>(mockLessons);
  const [careers, setCareers] = useState<CareerRole[]>(mockCareerRoles);
  const [history, setHistory] = useState<Reel[]>([]);

  // Load history initially from mockReels if empty
  useEffect(() => {
    import("@/data/reels").then(({ mockReels }) => {
      setHistory(mockReels);
    });
  }, []);

  const addXP = (amount: number) => {
    setUser((prev) => ({
      ...prev,
      totalXP: prev.totalXP + amount,
    }));
  };

  const toggleQuest = (id: string) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === id) {
          const nextCompleted = !q.completed;
          if (nextCompleted) {
            addXP(q.xpReward);
          } else {
            addXP(-q.xpReward);
          }
          return { ...q, completed: nextCompleted };
        }
        return q;
      })
    );
  };

  const resolveGap = (id: string) => {
    setGaps((prev) =>
      prev.map((g) => {
        if (g.id === id && g.status !== "Resolved") {
          addXP(g.xpReward);
          // Also check off the quest for gaps if available
          const gapQuest = quests.find(q => q.id === "quest-002");
          if (gapQuest && !gapQuest.completed) {
            toggleQuest("quest-002");
          }
          return { ...g, status: "Resolved", resolvedAt: new Date().toISOString() };
        }
        return g;
      })
    );
  };

  const advanceLesson = (id: string, progress: number) => {
    setLessons((prev) =>
      prev.map((l) => {
        if (l.id === id) {
          const prevProgress = l.progressPct;
          const nextProgress = Math.min(progress, 100);
          if (nextProgress === 100 && prevProgress < 100) {
            addXP(l.xpReward);
          }
          return { ...l, progressPct: nextProgress };
        }
        return l;
      })
    );
  };

  const setTargetCareer = (title: string) => {
    setCareers((prev) =>
      prev.map((c) => ({
        ...c,
        isPrimary: c.title === title,
      }))
    );
  };

  const linkAccount = (platform: FeedSource) => {
    setUser((prev) => {
      if (prev.linkedAccounts.includes(platform)) return prev;
      return {
        ...prev,
        linkedAccounts: [...prev.linkedAccounts, platform],
      };
    });
  };

  const addHistoryItem = (reel: Reel) => {
    setHistory((prev) => {
      if (prev.some((item) => item.id === reel.id)) return prev;
      return [reel, ...prev];
    });
    addXP(reel.xpEarned);
  };

  return (
    <AppStateContext.Provider
      value={{
        user,
        quests,
        gaps,
        lessons,
        careers,
        history,
        addXP,
        toggleQuest,
        resolveGap,
        advanceLesson,
        setTargetCareer,
        linkAccount,
        addHistoryItem,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppStore() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppStore must be used within an AppStateProvider");
  }
  return context;
}
