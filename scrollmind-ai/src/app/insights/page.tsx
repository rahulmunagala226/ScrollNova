"use client";

import React, { useState, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import {
  TrendingUp,
  Brain,
  Award,
  Zap,
  Sparkles,
  RefreshCw,
  Lightbulb,
  AlertCircle
} from "lucide-react";

const timeBreakdown = [
  { name: "Software Dev", value: 45, color: "#a855f7" }, // Purple
  { name: "Finance & Investing", value: 20, color: "#06b6d4" }, // Cyan
  { name: "Design & UI/UX", value: 15, color: "#3b82f6" }, // Blue
  { name: "Entertainment / Memes", value: 20, color: "#52525b" }, // Zinc
];

const conversionHistory = [
  { day: "Mon", passive: 50, conversion: 10 },
  { day: "Tue", passive: 65, conversion: 15 },
  { day: "Wed", passive: 40, conversion: 28 },
  { day: "Thu", passive: 55, conversion: 20 },
  { day: "Fri", passive: 30, conversion: 32 },
  { day: "Sat", passive: 20, conversion: 55 },
  { day: "Sun", passive: 15, conversion: 65 },
];

import { ScreenTimeAnalyzerModal } from "@/components/ai/ScreenTimeAnalyzerModal";

export default function Insights() {
  const [mounted, setMounted] = useState(false);
  const [isSyncOpen, setIsSyncOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Learning Insights
            </h1>
            <p className="text-zinc-400 mt-1">
              AI-generated breakdown of your scrolling habits and passive skill discovery.
            </p>
          </div>
          <Button
            variant="glass"
            onClick={() => setIsSyncOpen(true)}
            className="flex items-center gap-2 text-xs cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Sync Social Logs
          </Button>
        </div>

        {/* Sync Modal */}
        <ScreenTimeAnalyzerModal
          isOpen={isSyncOpen}
          onClose={() => setIsSyncOpen(false)}
        />

        {/* Highlight Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 bg-gradient-to-tr from-purple-950/20 via-black/40 to-cyan-950/20 border border-purple-500/10">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400 mt-1">
                <Brain className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-md font-bold text-white flex items-center gap-1.5">
                  AI Behavior Report
                  <Badge variant="cyan">Aesthetic Level: High</Badge>
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  You spend most of your scroll time (45%) on <strong className="text-white">Software Development</strong> content. However, your concept retention peaks when scrolling between <strong className="text-white">6:00 PM and 8:00 PM</strong> on weekends, where you actively save reels or check recommended code bases. 
                </p>
                <div className="flex gap-4 pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-purple-400 font-semibold">
                    <Zap className="w-3.5 h-3.5" />
                    Productivity index: 78/100
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-semibold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Retention rate: +24% this week
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
              <div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">PRODUCTIVE INDEX SCORE</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-extrabold text-white">78</span>
                  <span className="text-sm text-zinc-500">/ 100</span>
                </div>
                <p className="text-xs text-zinc-400 mt-2">
                  Ranked in the top <strong className="text-cyan-400">5%</strong> of self-directed tech learners.
                </p>
              </div>
              <div>
                <Progress value={78} color="gradient" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Scroll Time Allocation */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-bold text-white">Interest Allocation</h2>
              <p className="text-xs text-zinc-400">Content category breakdown of scrolled feeds.</p>
            </CardHeader>
            <CardContent className="h-72 flex flex-col md:flex-row items-center justify-center gap-6">
              {mounted && (
                <div className="w-full h-48 md:w-1/2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={timeBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={85}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {timeBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        contentStyle={{
                          background: "rgba(10, 10, 20, 0.9)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: "12px",
                          color: "#fff",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Legends list */}
              <div className="flex flex-col gap-3 justify-center w-full md:w-1/2">
                {timeBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <div className="flex-1 flex justify-between text-xs">
                      <span className="text-zinc-300 font-medium">{item.name}</span>
                      <span className="text-white font-bold">{item.value}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Retention & Scroll Conversion Chart */}
          <Card>
            <CardHeader>
              <h2 className="text-lg font-bold text-white">Doomscroll vs Concept Conversion</h2>
              <p className="text-xs text-zinc-400">How much scroll time gets successfully converted to educational XP.</p>
            </CardHeader>
            <CardContent className="h-72 pt-6">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={conversionHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPassive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorConversion" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#52525b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#52525b" fontSize={11} tickLine={false} />
                    <RechartsTooltip
                      contentStyle={{
                        background: "rgba(10, 10, 20, 0.9)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "12px",
                      }}
                    />
                    <Area type="monotone" dataKey="passive" name="Passive Scroll (mins)" stroke="#a855f7" fillOpacity={1} fill="url(#colorPassive)" strokeWidth={2} />
                    <Area type="monotone" dataKey="conversion" name="Concept XP Earned" stroke="#06b6d4" fillOpacity={1} fill="url(#colorConversion)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Actionable Tips */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-cyan-400 animate-float" />
            AI-Suggested Learning Hacks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-5 flex items-start gap-4">
              <AlertCircle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Optimize Friday Evenings</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  You scrolled through 12 Kubernetes posts last Friday but didn't open recommendations. Try setting a 5-minute reminder to test those topics while fresh in your memory.
                </p>
              </div>
            </Card>

            <Card className="p-5 flex items-start gap-4">
              <AlertCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-white">Bookmark-to-Sandbox Automation</h4>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  We've noticed you save Github-related tech reels. We can automatically export these repositories to an online Sandbox sandbox environment for you to try.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
