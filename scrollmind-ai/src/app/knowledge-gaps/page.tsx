"use client";

import React from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { useAppStore } from "@/store/store-context";
import { GitFork, AlertTriangle, ShieldCheck, BookOpen, Check } from "lucide-react";

export default function KnowledgeGaps() {
  const { gaps, resolveGap } = useAppStore();

  const openGaps = gaps.filter((g) => g.status === "Open");
  const totalGaps = gaps.length;
  const resolvedPct = totalGaps > 0 ? Math.round(((totalGaps - openGaps.length) / totalGaps) * 100) : 0;

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <GitFork className="w-8 h-8 text-purple-400" />
            Knowledge Gaps
          </h1>
          <p className="text-zinc-400 mt-1">
            ScrollNova compares your scroll metrics against Senior developer curricula to flag topics you missed.
          </p>
        </div>

        {/* Global Progress */}
        <Card className="bg-gradient-to-r from-purple-900/10 to-cyan-900/10 border border-purple-500/10 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-3">
              <h3 className="text-md font-bold text-white">Prerequisite Progress</h3>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-lg">
                Resolving gaps cements passive interests into production-grade skills.
                You've resolved{" "}
                <strong className="text-white">{totalGaps - openGaps.length} of {totalGaps}</strong>{" "}
                identified gaps.
              </p>
              <Progress value={resolvedPct} color="gradient" />
            </div>
            <div className="flex justify-start md:justify-end gap-6 text-xs border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6">
              <div>
                <p className="text-zinc-500 font-bold uppercase">Pending</p>
                <p className="text-2xl font-bold text-white mt-1">{openGaps.length}</p>
              </div>
              <div>
                <p className="text-zinc-500 font-bold uppercase">XP Available</p>
                <p className="text-2xl font-bold text-cyan-400 mt-1">
                  {openGaps.reduce((sum, g) => sum + g.xpReward, 0)} XP
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Gaps List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Identified Discrepancies</h3>
          {gaps.map((gap) => {
            const isOpen = gap.status === "Open";
              return (
                <Card key={gap.id} className={isOpen ? "" : "border-emerald-500/20 bg-emerald-950/5 opacity-80"}>
                  <CardContent className="p-6 flex flex-col md:flex-row items-start justify-between gap-6">
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-md font-bold text-white">{gap.skill}</h4>
                        <Badge variant={
                          gap.careerImpact === "Critical" ? "warning"
                          : gap.careerImpact === "High" ? "primary"
                          : "secondary"
                        }>
                          {gap.careerImpact} Impact
                        </Badge>
                        {!isOpen && (
                          <Badge variant="success" className="flex items-center gap-1">
                            <Check className="w-3 h-3" /> Resolved
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">{gap.description}</p>
                      <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-medium">
                        <BookOpen className="w-3.5 h-3.5" />
                        Triggered from:{" "}
                        <span className="text-zinc-300 font-semibold italic">"{gap.sourceReel}"</span>
                      </div>
                    </div>

                    <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center w-full md:w-auto gap-4 shrink-0 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-6">
                      <div className="text-left md:text-right">
                        <span className="text-[10px] text-zinc-500 font-bold uppercase">Reward</span>
                        <p className="text-sm font-bold text-cyan-400">+{gap.xpReward} XP</p>
                      </div>
                      {isOpen ? (
                        <Button
                          variant="primary"
                          onClick={() => resolveGap(gap.id)}
                          className="text-xs py-2 px-4 whitespace-nowrap flex items-center gap-1.5"
                        >
                          <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
                          Resolve Now
                        </Button>
                      ) : (
                        <Button variant="ghost" className="text-xs py-2 px-4" disabled>
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
      </div>
    </AppLayout>
  );
}
