"use client";

import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Briefcase, TrendingUp, DollarSign, ArrowRight, ShieldCheck, Map, ChevronDown, ChevronUp } from "lucide-react";

import { useAppStore } from "@/store/store-context";

export default function CareerMatching() {
  const { careers, setTargetCareer } = useAppStore();
  const [activeJobId, setActiveJobId] = useState<string | null>("role-001");

  const toggleExpand = (id: string) => {
    setActiveJobId(prev => prev === id ? null : id);
  };

  const primaryJob = careers.find((c) => c.isPrimary) || careers[0];
  const targetJob = primaryJob.title;
  const targetMatchPct = primaryJob.matchPct;

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Briefcase className="w-8 h-8 text-purple-400" />
              Career Matching
            </h1>
            <p className="text-zinc-400 mt-1">
              ScrollNova matches your passive attention focus against market job descriptions to model career compatibility.
            </p>
          </div>
        </div>

        {/* Selected Primary Target */}
        <Card className="p-6 bg-gradient-to-r from-purple-900/10 to-cyan-900/10 border border-purple-500/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-3 flex-1">
              <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">ACTIVE GOAL PATHWAY</span>
              <h3 className="text-lg font-bold text-white">{targetJob}</h3>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Current match qualification</span>
                  <span className="text-cyan-400 font-bold">{targetMatchPct}% Match</span>
                </div>
                <Progress value={targetMatchPct} color="gradient" />
              </div>
            </div>
            <Button variant="glass" className="text-xs flex items-center gap-1.5 py-2.5 px-4 shrink-0">
              <Map className="w-4 h-4 text-purple-400" />
              View Full Syllabus
            </Button>
          </div>
        </Card>

        {/* Roles List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Suggested Job Pathways</h3>
          
          <div className="space-y-4">
            {careers.map((job) => {
              const isExpanded = activeJobId === job.id;
              const isPrimary = job.isPrimary;
              
              return (
                <Card key={job.id} className="overflow-hidden">
                  {/* Summary row */}
                  <div
                    onClick={() => toggleExpand(job.id)}
                    className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer hover:bg-white/2 transition-colors select-none"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-md font-bold text-white">{job.title}</h4>
                        {isPrimary && (
                          <Badge variant="purple" className="flex items-center gap-1">
                            Target
                          </Badge>
                        )}
                        <Badge variant="cyan">{job.trend}</Badge>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed max-w-2xl">{job.description}</p>
                    </div>

                    <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-8 shrink-0">
                      <div className="text-left md:text-right">
                        <span className="text-[10px] text-zinc-500 font-bold uppercase">Compatibility</span>
                        <p className="text-xl font-bold text-white mt-0.5">{job.matchPct}%</p>
                      </div>
                      <div className="text-left md:text-right">
                        <span className="text-[10px] text-zinc-500 font-bold uppercase">Avg. Salary</span>
                        <p className="text-sm font-semibold text-emerald-400 mt-1 flex items-center gap-0.5">
                          <DollarSign className="w-3.5 h-3.5" />
                          {job.salaryRange.split(" ")[0]}
                        </p>
                      </div>
                      <button className="text-zinc-500 hover:text-white transition-colors">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Roadmap details */}
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-white/5 bg-black/15 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                        
                        {/* Completed Skills */}
                        <div className="space-y-3">
                          <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <ShieldCheck className="w-4.5 h-4.5" />
                            Acquired Requirements ({job.acquiredSkills.length})
                          </span>
                          <ul className="space-y-2">
                            {job.acquiredSkills.map((s, i) => (
                              <li key={i} className="flex items-center gap-2 text-zinc-400">
                                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Missing Gaps */}
                        <div className="space-y-3">
                          <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <TrendingUp className="w-4.5 h-4.5" />
                            Unresolved Knowledge Gaps ({job.missingSkills.length})
                          </span>
                          <ul className="space-y-2">
                            {job.missingSkills.map((s, i) => (
                              <li key={i} className="flex items-center gap-2 text-zinc-400">
                                <span className="w-1 h-1 rounded-full bg-purple-400" />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>

                      <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                        {!isPrimary && (
                          <Button
                            variant="secondary"
                            onClick={(e) => {
                              e.stopPropagation();
                              setTargetCareer(job.title);
                            }}
                            className="text-xs"
                          >
                            Set as primary target
                          </Button>
                        )}
                        <Button variant="primary" className="text-xs flex items-center gap-1.5">
                          Start Next Bridging Challenge
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
