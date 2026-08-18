"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Film, TrendingUp, Network, Award, Flame, LogIn } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Progress } from "@/components/ui/Progress";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030308] text-[#f4f4f9] overflow-hidden relative flex flex-col justify-between">
      {/* Dynamic Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/15 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-cyan-900/15 blur-[160px] pointer-events-none" />

      {/* Top Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-white/5 relative z-10">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gradient-to-tr from-purple-500 to-cyan-500 rounded-xl glow-purple">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            ScrollNova
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm font-semibold text-zinc-400 hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link href="/onboarding">
            <Button variant="glass" className="flex items-center gap-2 text-xs py-2">
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 max-w-5xl mx-auto relative z-10 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/25 px-3 py-1 rounded-full text-xs font-semibold text-purple-300">
            <Flame className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            Empowering passive screentime
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
            Turn Your Scroll Into <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent text-glow-purple">
              Your Skill Path
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-400 leading-relaxed">
            ScrollNova parses your interest tags on social feeds, maps them into an interactive skill graph, exposes knowledge gaps, and designs customized micro-lessons.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/onboarding">
            <Button variant="primary" size="lg" className="flex items-center gap-2">
              Start Learning Path
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/feed">
            <Button variant="glass" size="lg" className="flex items-center gap-2">
              Explore Demo Feed
            </Button>
          </Link>
        </motion.div>

        {/* App Mock Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full max-w-4xl mx-auto"
        >
          <Card className="bg-glass border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-6 relative">
            <div className="absolute top-2 left-4 flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/40" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/40" />
              <span className="w-3 h-3 rounded-full bg-green-500/40" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 text-left">
              <div className="space-y-2">
                <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">Active Level</span>
                <h3 className="text-xl font-bold text-white">Fullstack Dev Path</h3>
                <Progress value={65} color="purple" />
                <p className="text-[10px] text-zinc-500">65% matching requirements</p>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Recent Interests</span>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[11px] px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-zinc-300">#nextjs</span>
                  <span className="text-[11px] px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-zinc-300">#docker</span>
                  <span className="text-[11px] px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-zinc-300">#recharts</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Conversion Summary</span>
                <h4 className="text-sm font-semibold text-white">🔥 1,240 Skill XP</h4>
                <p className="text-[11px] text-zinc-400">Scrolled 45 mins. Converted 15 mins to active study.</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full pt-10 text-left">
          <Card className="p-6">
            <Film className="w-6 h-6 text-purple-400 mb-3" />
            <h3 className="text-sm font-bold text-white mb-1">Scroll Feed</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Watch reels with realtime skill-matching overlays and automated takeaways.
            </p>
          </Card>

          <Card className="p-6">
            <TrendingUp className="w-6 h-6 text-cyan-400 mb-3" />
            <h3 className="text-sm font-bold text-white mb-1">Behavior Analytics</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Track passive vs active learning, focus periods, and topic engagement trends.
            </p>
          </Card>

          <Card className="p-6">
            <Network className="w-6 h-6 text-blue-400 mb-3" />
            <h3 className="text-sm font-bold text-white mb-1">Interest Graph</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Explore a visual, connected tree of topics you consume and how they map to tech skills.
            </p>
          </Card>

          <Card className="p-6">
            <Award className="w-6 h-6 text-amber-400 mb-3" />
            <h3 className="text-sm font-bold text-white mb-1">Recommendations</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Complete quiz modules and micro-courses based directly on your scrolled subjects.
            </p>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 h-16 flex items-center justify-between border-t border-white/5 relative z-10 text-xs text-zinc-500">
        <p>© 2026 ScrollNova. Built with Next.js & Tailwind CSS.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </footer>
    </div>
  );
}
