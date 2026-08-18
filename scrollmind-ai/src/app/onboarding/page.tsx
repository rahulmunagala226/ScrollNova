"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, ArrowLeft, Check, Compass, Link as LinkIcon, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

const interestTags = [
  "Next.js & React", "Python & AI", "System Design", "UI/UX & Figma",
  "Product Management", "Cybersecurity", "Docker & Kubernetes", "SQL & Databases",
  "Personal Finance", "Public Speaking", "Data Science", "Marketing Automation"
];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [connectedAccounts, setConnectedAccounts] = useState<string[]>([]);
  const [linkingAccount, setLinkingAccount] = useState<string | null>(null);
  const [dailyGoal, setDailyGoal] = useState<string>("30 mins/day");

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleConnect = (platform: string) => {
    if (connectedAccounts.includes(platform)) return;
    setLinkingAccount(platform);
    // Simulate API link latency
    setTimeout(() => {
      setConnectedAccounts(prev => [...prev, platform]);
      setLinkingAccount(null);
    }, 1500);
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      // Completed, redirect to dashboard
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#030308] text-[#f4f4f9] overflow-hidden relative flex flex-col justify-center items-center p-6">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/10 blur-[140px] pointer-events-none" />

      {/* Brand Icon */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-purple-400" />
        <span className="font-extrabold text-md text-white">ScrollNova Setup</span>
      </div>

      <div className="w-full max-w-xl">
        {/* Step Indicator */}
        <div className="flex justify-between items-center mb-8 px-4 text-xs font-semibold text-zinc-500">
          <span className={step >= 1 ? "text-purple-400" : ""}>1. Interests</span>
          <span className="w-8 h-px bg-zinc-800" />
          <span className={step >= 2 ? "text-purple-400" : ""}>2. Connect Feeds</span>
          <span className="w-8 h-px bg-zinc-800" />
          <span className={step >= 3 ? "text-purple-400" : ""}>3. Targets</span>
        </div>

        <Card className="p-8 bg-glass border border-white/10 rounded-2xl relative shadow-2xl overflow-hidden min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Compass className="w-5 h-5 text-purple-400" />
                    Select your focus areas
                  </h2>
                  <p className="text-xs text-zinc-400">
                    ScrollNova maps your scrolling to these subjects to filter educational value. Select at least 2.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {interestTags.map((tag) => {
                    const isSelected = selectedInterests.includes(tag);
                    return (
                      <button
                        key={tag}
                        onClick={() => toggleInterest(tag)}
                        className={`px-3 py-2 text-xs rounded-xl border font-medium transition-all duration-200 ${
                          isSelected
                            ? "bg-purple-600/20 border-purple-500/50 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                            : "bg-white/5 border-white/5 text-zinc-400 hover:text-white hover:border-white/10"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <LinkIcon className="w-5 h-5 text-cyan-400" />
                    Connect Social Accounts
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Securely sync your view history to extract knowledge topics. Data stays localized.
                  </p>
                </div>

                <div className="space-y-4">
                  {["TikTok", "Instagram Reels", "YouTube Shorts"].map((platform) => {
                    const isConnected = connectedAccounts.includes(platform);
                    const isLoading = linkingAccount === platform;
                    return (
                      <div
                        key={platform}
                        className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{platform}</p>
                          <p className="text-[10px] text-zinc-500">
                            {isConnected ? "Linked successfully" : "Feed activity sync support"}
                          </p>
                        </div>

                        <Button
                          variant={isConnected ? "ghost" : "glass"}
                          onClick={() => handleConnect(platform)}
                          disabled={isLoading}
                          className="text-xs py-2 px-4 flex items-center gap-1.5"
                        >
                          {isConnected ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              Synced
                            </>
                          ) : isLoading ? (
                            <span className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                          ) : (
                            "Sync Feed"
                          )}
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Target className="w-5 h-5 text-amber-400" />
                    Define study targets
                  </h2>
                  <p className="text-xs text-zinc-400">
                    Set a daily goal for converting passive doomscroll content into active concept exercises.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { title: "Casual", time: "15 mins/day", desc: "For starting out" },
                    { title: "Standard", time: "30 mins/day", desc: "Recommended balance" },
                    { title: "Deep Focus", time: "1 hr/day", desc: "Accelerated skills" }
                  ].map((goal) => {
                    const isSelected = dailyGoal === goal.time;
                    return (
                      <button
                        key={goal.title}
                        onClick={() => setDailyGoal(goal.time)}
                        className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all duration-200 ${
                          isSelected
                            ? "bg-purple-600/10 border-purple-500/50 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                            : "bg-white/5 border-white/5 text-zinc-400 hover:text-white"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-zinc-500 uppercase">{goal.title}</p>
                          <p className="text-sm font-bold text-white mt-1">{goal.time}</p>
                        </div>
                        <p className="text-[10px] text-zinc-500 mt-4 leading-normal">{goal.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav Buttons */}
          <div className="flex justify-between items-center pt-8 border-t border-white/5 mt-8">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1}
              className="text-xs flex items-center gap-1.5 px-3 py-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </Button>

            <Button
              variant="primary"
              onClick={handleNext}
              disabled={step === 1 && selectedInterests.length < 2}
              className="text-xs flex items-center gap-1.5 px-4.5 py-2.5"
            >
              {step === 3 ? "Complete Setup" : "Next"}
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
