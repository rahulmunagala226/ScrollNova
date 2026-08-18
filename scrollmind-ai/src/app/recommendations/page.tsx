"use client";

import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import {
  Compass,
  PlayCircle,
  HelpCircle,
  BookOpen,
  ArrowRight,
  TrendingUp,
  Flame,
  Award
} from "lucide-react";

import { QuizModal } from "@/components/recommendations/QuizModal";
import { useAppStore } from "@/store/store-context";
import type { Lesson } from "@/types";

export default function Recommendations() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const { lessons, advanceLesson } = useAppStore();

  const filters = ["All", "Web Development", "System Design", "CSS & Design", "DevOps & Cloud"];

  const filteredLessons = selectedFilter === "All"
    ? lessons
    : lessons.filter(l => l.category === selectedFilter);

  const handleStartLesson = (id: string, currentProgress: number) => {
    advanceLesson(id, currentProgress + 25);
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Compass className="w-8 h-8 text-purple-400" />
              Tailored For You
            </h1>
            <p className="text-zinc-400 mt-1">
              ScrollNova parses your interest tags and constructs bite-sized modules to fill gaps in your profile.
            </p>
          </div>
        </div>

        {/* Quick Quiz Showcase */}
        <Card className="bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border border-purple-500/10 p-6 relative overflow-hidden">
          {/* Decorative glowing sphere */}
          <div className="absolute right-[-5%] top-[-20%] w-48 h-48 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-cyan-500/15 border border-cyan-500/30 rounded-2xl text-cyan-400">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <Badge variant="cyan" className="mb-2">Recommended Quiz</Badge>
                <h3 className="text-lg font-bold text-white">Interactive Quiz: React Server Components</h3>
                <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                  Test your understanding of React 19 server actions and client boundaries. Earn <strong className="text-white">150 XP</strong> and increase your Career Match Fit index!
                </p>
              </div>
            </div>
            <Button
              variant="primary"
              onClick={() => setIsQuizOpen(true)}
              className="flex items-center gap-2 text-sm whitespace-nowrap cursor-pointer"
            >
              Start Quiz (3 Questions)
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>

        {/* Quiz Modal */}
        <QuizModal
          isOpen={isQuizOpen}
          onClose={() => setIsQuizOpen(false)}
        />

        {/* Category Filters */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all duration-200 whitespace-nowrap ${
                selectedFilter === filter
                  ? "bg-purple-500/15 border-purple-500/40 text-white shadow-[0_0_15px_rgba(168,85,247,0.1)]"
                  : "bg-white/5 border-white/5 text-zinc-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLessons.map((lesson) => (
            <Card key={lesson.id} className={lesson.locked ? "opacity-60" : ""}>
              <CardContent className="p-6 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">
                      {lesson.category}
                    </span>
                    <Badge variant={lesson.difficulty === "Advanced" ? "warning" : lesson.difficulty === "Intermediate" ? "primary" : "secondary"}>
                      {lesson.difficulty}
                    </Badge>
                  </div>
                  <h3 className="text-md font-bold text-white">{lesson.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{lesson.description}</p>
                </div>

                <div className="space-y-4">
                  {/* Progress Bar */}
                  {lesson.progressPct > 0 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-zinc-500 font-medium">Lesson progress</span>
                        <span className="text-cyan-400 font-semibold">{lesson.progressPct}%</span>
                      </div>
                      <Progress value={lesson.progressPct} color="cyan" />
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2">
                    <div className="flex items-center gap-4 text-xs text-zinc-500">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        {lesson.durationMins} mins
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-cyan-400">
                        <Award className="w-3.5 h-3.5" />
                        +{lesson.xpReward} XP
                      </span>
                    </div>

                    {lesson.locked ? (
                      <Button variant="ghost" className="text-xs flex items-center gap-1" disabled>
                        Locked
                      </Button>
                    ) : (
                      <Button
                        variant={lesson.progressPct > 0 ? "secondary" : "primary"}
                        onClick={() => handleStartLesson(lesson.id, lesson.progressPct)}
                        className="text-xs flex items-center gap-1.5 px-3.5 py-2"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        {lesson.progressPct === 100 ? "Review" : lesson.progressPct > 0 ? "Continue" : "Start"}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
