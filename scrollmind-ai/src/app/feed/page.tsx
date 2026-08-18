"use client";

import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { mockReels } from "@/data/reels";
import { useAppStore } from "@/store/store-context";
import {
  Sparkles, ChevronDown, ChevronUp,
  ThumbsUp, Bookmark, MessageSquare,
  BookOpen, ArrowRight, Tv, Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useEffect } from "react";

export default function Feed() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [locking, setLocking] = useState(false);
  const { addHistoryItem } = useAppStore();

  const reel = mockReels[activeIdx];

  const handleNext = () => {
    if (activeIdx < mockReels.length - 1) {
      setActiveIdx((i) => i + 1);
      setLiked(false);
      setBookmarked(false);
    }
  };

  const handlePrev = () => {
    if (activeIdx > 0) {
      setActiveIdx((i) => i - 1);
      setLiked(false);
      setBookmarked(false);
    }
  };

  const handleLockIn = async () => {
    setLocking(true);
    addHistoryItem(reel);
    await fetch("/api/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reelId: reel.id, event: "watch", durationSec: reel.watchedSec }),
    });
    setLocking(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in an input
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) return;

      if (e.key === "ArrowDown" || e.key.toLowerCase() === "j") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowUp" || e.key.toLowerCase() === "k") {
        e.preventDefault();
        handlePrev();
      } else if (e.key.toLowerCase() === "l") {
        setLiked((prev) => !prev);
      } else if (e.key.toLowerCase() === "b") {
        setBookmarked((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIdx]);

  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 h-[calc(100vh-12rem)]">

        {/* Video Viewport */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center relative bg-black/60 rounded-3xl border border-white/5 overflow-hidden group">
          {/* Keyboard Hint Pill */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 border border-white/10 text-[10px] text-white/70 backdrop-blur-md z-20">
            <span>Scroll:</span>
            <kbd className="px-1 py-0.5 bg-white/15 rounded font-mono text-[9px] text-white">↓ / J</kbd>
            <kbd className="px-1 py-0.5 bg-white/15 rounded font-mono text-[9px] text-white">↑ / K</kbd>
            <span>Like:</span>
            <kbd className="px-1 py-0.5 bg-white/15 rounded font-mono text-[9px] text-white">L</kbd>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={reel.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`absolute inset-0 bg-gradient-to-b ${reel.bgGradient} opacity-70`}
            />
          </AnimatePresence>

          <div className="absolute inset-0 flex flex-col justify-between p-8 z-10">
            <div className="flex justify-between items-start">
              <Badge variant="cyan" className="flex items-center gap-1">
                <Tv className="w-3.5 h-3.5" />
                Live AI Analysis
              </Badge>
              <div className="flex gap-2">
                <button onClick={handlePrev} disabled={activeIdx === 0}
                  className="p-2 rounded-xl bg-black/40 border border-white/5 disabled:opacity-30 hover:bg-black/60 transition-colors">
                  <ChevronUp className="w-4 h-4 text-white" />
                </button>
                <button onClick={handleNext} disabled={activeIdx === mockReels.length - 1}
                  className="p-2 rounded-xl bg-black/40 border border-white/5 disabled:opacity-30 hover:bg-black/60 transition-colors">
                  <ChevronDown className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            <div className="space-y-3 max-w-lg">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-md">{reel.creator}</span>
                <Badge variant="purple">Creator</Badge>
              </div>
              <h2 className="text-xl font-bold text-white leading-tight">{reel.title}</h2>
              <p className="text-xs text-zinc-300">{reel.description}</p>
              <div className="flex gap-2 text-purple-400 text-xs font-semibold">
                {reel.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          </div>

          {/* Mock play icon */}
          <div className="absolute flex flex-col items-center justify-center pointer-events-none space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center animate-pulse border border-white/20">
              <Tv className="w-8 h-8 text-white/70" />
            </div>
            <span className="text-xs font-semibold text-white/50 tracking-widest uppercase">
              Streaming Feed
            </span>
          </div>

          {/* Side Controls */}
          <div className="absolute right-4 bottom-8 flex flex-col gap-6 z-10 p-2 bg-black/35 backdrop-blur-md border border-white/5 rounded-full">
            <button onClick={() => setLiked(!liked)}
              className={`p-3 rounded-full transition-all duration-200 ${liked ? "text-red-500 bg-red-500/10 scale-110" : "text-zinc-400 hover:text-white"}`}>
              <ThumbsUp className="w-4 h-4" />
            </button>
            <button onClick={() => setBookmarked(!bookmarked)}
              className={`p-3 rounded-full transition-all duration-200 ${bookmarked ? "text-cyan-400 bg-cyan-400/10 scale-110" : "text-zinc-400 hover:text-white"}`}>
              <Bookmark className="w-4 h-4" />
            </button>
            <button className="p-3 rounded-full text-zinc-400 hover:text-white transition-all">
              <MessageSquare className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* AI Analysis Panel */}
        <div className="lg:col-span-2 flex flex-col">
          <Card className="flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-2 border-b border-indigo-100 pb-4">
                <Sparkles className="w-5 h-5 text-indigo-500 animate-float" />
                <div>
                  <h3 className="font-bold text-slate-900 text-md">AI Skill Breakdown</h3>
                  <p className="text-[10px] text-slate-500">Extracted from scroll log.</p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Concepts Detected</span>
                <div className="flex flex-wrap gap-2">
                  {reel.skills.map((s) => <Badge key={s} variant="purple">{s}</Badge>)}
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-600" />
                  Key Takeaways
                </span>
                <ul className="space-y-2.5">
                  {reel.takeaways.map((t, i) => (
                    <li key={i} className="text-xs text-slate-600 leading-normal flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0 mt-1.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 border-t border-indigo-100 bg-slate-50/80 space-y-4">
              <div className="flex justify-between items-center text-xs">
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">Attention Score</p>
                  <p className="font-bold text-slate-900 mt-0.5">{reel.attentionScore}%</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">XP Gain</p>
                  <p className="font-bold text-cyan-700 mt-0.5">+{reel.xpEarned} XP</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-600">Watch completion</span>
                  <span className="text-indigo-600 font-semibold">
                    {Math.round((reel.watchedSec / reel.durationSec) * 100)}%
                  </span>
                </div>
                <Progress value={Math.round((reel.watchedSec / reel.durationSec) * 100)} color="gradient" />
              </div>
              <Button
                variant="primary"
                onClick={handleLockIn}
                disabled={locking}
                className="w-full flex items-center gap-2 text-xs py-2.5"
              >
                {locking ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                Lock in Concepts & Add to Path
              </Button>
            </div>
          </Card>
        </div>

      </div>
    </AppLayout>
  );
}
