"use client";

import React, { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { useAppStore } from "@/store/store-context";
import { weeklyScrollData } from "@/data/analytics";
import {
  TrendingUp, Clock, Award, Flame, ArrowRight,
  Sparkles, BookOpen, CheckCircle2, Film,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import Link from "next/link";

const chartData = weeklyScrollData.map((d) => ({
  name: d.day,
  "Passive (mins)": d.passiveMins,
  "Active (mins)": d.activeMins,
}));

import { ScreenTimeAnalyzerModal } from "@/components/ai/ScreenTimeAnalyzerModal";

export default function Dashboard() {
  const { user, quests, toggleQuest } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [isAnalyzerOpen, setIsAnalyzerOpen] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const displayName = user.name;
  const streak = user.streakDays;
  const totalXP = user.totalXP;

  return (
    <AppLayout>
      <div className="space-y-8 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Welcome back, {displayName}!
            </h1>
            <p className="text-slate-600 mt-1">
              Your scrolling has unlocked{" "}
              <span className="text-cyan-700 font-semibold">3 new concepts</span> today. Let's make it count!
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/feed">
              <Button variant="secondary" className="flex items-center gap-2">
                <Film className="w-4 h-4 text-purple-400" />
                Scroll Feed
              </Button>
            </Link>
            <Button
              variant="primary"
              onClick={() => setIsAnalyzerOpen(true)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Analyze Screen Time
            </Button>
          </div>
        </div>

        {/* Ingestion Analyzer Modal */}
        <ScreenTimeAnalyzerModal
          isOpen={isAnalyzerOpen}
          onClose={() => setIsAnalyzerOpen(false)}
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-violet-100 border border-violet-200 rounded-xl text-violet-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Passive vs Active</p>
                <h3 className="text-xl font-bold text-slate-900 mt-1">2.4h : 1.2h</h3>
                <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">+12% active learning</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-cyan-100 border border-cyan-200 rounded-xl text-cyan-700">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Total XP</p>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{totalXP.toLocaleString()} XP</h3>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">3 paths in progress</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-amber-100 border border-amber-200 rounded-xl text-amber-600">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Streak</p>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{streak} Days</h3>
                <p className="text-[10px] text-amber-600 font-semibold mt-0.5">🔥 Daily quest active</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-indigo-100 border border-indigo-200 rounded-xl text-indigo-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Career Fit</p>
                <h3 className="text-xl font-bold text-slate-900 mt-1">74%</h3>
                <p className="text-[10px] text-indigo-600 font-semibold mt-0.5">Product Engineer path</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chart + Quests */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader className="flex justify-between items-center flex-row">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Scroll Conversion Ratio</h2>
                <p className="text-xs text-slate-500 mt-0.5">Passive doomscrolling vs active concept extraction.</p>
              </div>
              <Badge variant="purple">Weekly</Badge>
            </CardHeader>
            <CardContent className="h-80 pt-6">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                    <RechartsTooltip
                      contentStyle={{
                        background: "rgba(255,255,255,0.97)",
                        border: "1px solid rgba(99,102,241,0.15)",
                        borderRadius: "12px",
                        color: "#0f172a",
                        boxShadow: "0 8px 30px rgba(99,102,241,0.12)",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="Passive (mins)" fill="rgba(124,58,237,0.35)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Active (mins)" fill="#0891b2" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                  Daily Quests
                </h2>
              </CardHeader>
              <CardContent className="space-y-3">
                {quests.map((q) => (
                  <div
                    key={q.id}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
                    onClick={() => toggleQuest(q.id)}
                  >
                    <input
                      type="checkbox"
                      checked={q.completed}
                      readOnly
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-400 w-4 h-4 bg-white cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-semibold text-slate-800 ${q.completed ? "line-through opacity-50" : ""}`}>
                        {q.label}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {q.completed ? `Completed (+${q.xpReward} XP)` : q.unlocks ? `Unlock: ${q.unlocks}` : `+${q.xpReward} XP`}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-600" />
                  Active Skills
                </h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-semibold">React Server Components</span>
                    <span className="text-cyan-700 font-bold">70%</span>
                  </div>
                  <Progress value={70} color="cyan" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-semibold">Tailwind CSS v4</span>
                    <span className="text-violet-600 font-bold">45%</span>
                  </div>
                  <Progress value={45} color="purple" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Banner */}
        <Card className="p-6 bg-gradient-to-r from-indigo-50 to-cyan-50 border border-indigo-200">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-md font-bold text-slate-900">Personalized recommendations ready</h3>
              <p className="text-xs text-slate-600 mt-1">
                Based on your recent scroll logs about "next.js state management", we built a 3-step learning plan.
              </p>
            </div>
            <Link href="/recommendations">
              <Button variant="primary" className="flex items-center gap-2 text-xs">
                Go to Recommendations
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
