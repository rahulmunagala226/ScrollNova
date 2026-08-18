"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { useAppStore } from "@/store/store-context";
import {
  Sparkles,
  CheckCircle2,
  Brain,
  Zap,
  TrendingUp,
  FileText,
  Loader2,
  ArrowRight
} from "lucide-react";

interface ScreenTimeAnalyzerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ScreenTimeAnalyzerModal({ isOpen, onClose }: ScreenTimeAnalyzerModalProps) {
  const { addXP } = useAppStore();
  const [analyzing, setAnalyzing] = useState(false);
  const [step, setStep] = useState<"idle" | "scanning" | "complete">("idle");
  const [scanProgress, setScanProgress] = useState(0);

  const startAnalysis = () => {
    setAnalyzing(true);
    setStep("scanning");
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setAnalyzing(false);
          setStep("complete");
          addXP(350);
          return 100;
        }
        return prev + 20;
      });
    }, 400);
  };

  const handleReset = () => {
    setStep("idle");
    setScanProgress(0);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-400" />
          <span>AI Screen-Time Parser & Skill Extractor</span>
        </div>
      }
      maxWidth="xl"
    >
      <div className="space-y-6">
        {step === "idle" && (
          <div className="space-y-6">
            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl space-y-2">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Continuous Feed Analyzer
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Scan recent scroll sessions across TikTok, Instagram Reels, and YouTube Shorts. ScrollNova will automatically extract tech concepts, calculate passive vs. active ratios, and award skill XP.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                <span className="text-zinc-500 block uppercase text-[10px] font-bold">Estimated Scan Time</span>
                <span className="font-semibold text-white mt-1 block">~2.5 Seconds</span>
              </div>
              <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
                <span className="text-zinc-500 block uppercase text-[10px] font-bold">XP Bounty</span>
                <span className="font-bold text-cyan-400 mt-1 block">+350 Skill XP</span>
              </div>
            </div>

            <Button
              variant="primary"
              onClick={startAnalysis}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm"
            >
              <Zap className="w-4 h-4" />
              Start Real-Time Ingestion Scan
            </Button>
          </div>
        )}

        {step === "scanning" && (
          <div className="py-8 text-center space-y-6">
            <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-purple-500/20 animate-ping" />
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-600 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">Scanning Social Logs & Parsing Transcripts…</h3>
              <p className="text-xs text-zinc-400">
                Extracting entities: <span className="text-cyan-400 font-medium">#nextjs, #systemdesign, #kubernetes</span>
              </p>
            </div>

            <div className="max-w-xs mx-auto space-y-1">
              <div className="flex justify-between text-xs text-zinc-500">
                <span>Ingestion Progress</span>
                <span>{scanProgress}%</span>
              </div>
              <Progress value={scanProgress} color="gradient" />
            </div>
          </div>
        )}

        {step === "complete" && (
          <div className="space-y-6">
            <div className="p-5 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">Ingestion Complete & Verified!</h4>
                <p className="text-xs text-zinc-300">
                  Parsed 18 new reels, extracted 4 core programming topics, and rewarded <strong className="text-cyan-400">+350 XP</strong> to your profile.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">New Insights Extracted</span>
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-white/5 rounded-xl flex items-center justify-between border border-white/5">
                  <span className="text-zinc-300">Next.js 15 Partial Prerendering (PPR)</span>
                  <Badge variant="cyan">+100 XP</Badge>
                </div>
                <div className="p-3 bg-white/5 rounded-xl flex items-center justify-between border border-white/5">
                  <span className="text-zinc-300">PostgreSQL Partitioning Strategies</span>
                  <Badge variant="purple">+150 XP</Badge>
                </div>
                <div className="p-3 bg-white/5 rounded-xl flex items-center justify-between border border-white/5">
                  <span className="text-zinc-300">Tailwind Container Queries</span>
                  <Badge variant="primary">+100 XP</Badge>
                </div>
              </div>
            </div>

            <Button
              variant="primary"
              onClick={handleReset}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs"
            >
              Done & View Updated Stats
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
