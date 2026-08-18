"use client";

import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { History, Search, Filter, Play, Award, Clock } from "lucide-react";

import { useAppStore } from "@/store/store-context";

const formatTime = (isoString: string) => {
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.round(diffMs / 60000);
    
    if (diffMins < 60) {
      return `${diffMins} mins ago`;
    }
    const diffHours = Math.round(diffMins / 60);
    if (diffHours < 24) {
      return `${diffHours} hours ago`;
    }
    return date.toLocaleDateString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch (e) {
    return "Recently";
  }
};

export default function ScrollJournal() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const { history } = useAppStore();

  const categories = ["All", "Programming", "DevOps", "System Design", "UI/UX"];

  const filteredLogs = history.filter(log => {
    const matchesSearch = log.title.toLowerCase().includes(search.toLowerCase()) || 
                          log.creator.toLowerCase().includes(search.toLowerCase());
    
    // Categorize log tags
    const categoryLower = filter.toLowerCase();
    const tagsString = log.tags.join(" ").toLowerCase();
    
    let matchesFilter = filter === "All";
    if (filter === "Programming") {
      matchesFilter = tagsString.includes("react") || tagsString.includes("frontend") || tagsString.includes("backend");
    } else if (filter === "DevOps") {
      matchesFilter = tagsString.includes("docker") || tagsString.includes("devops") || tagsString.includes("cloud");
    } else if (filter === "System Design") {
      matchesFilter = tagsString.includes("systemdesign") || tagsString.includes("databases");
    } else if (filter === "UI/UX") {
      matchesFilter = tagsString.includes("figma") || tagsString.includes("design");
    }

    return matchesSearch && matchesFilter;
  });

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <History className="w-8 h-8 text-purple-400" />
            Scroll Journal
          </h1>
          <p className="text-zinc-400 mt-1">
            Browse through your complete timeline of analyzed social feeds and extracted knowledge points.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search scrolled videos, keywords, creators..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-glass border border-white/5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/50"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto w-full sm:w-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all duration-200 whitespace-nowrap ${
                  filter === cat
                    ? "bg-purple-500/15 border-purple-500/40 text-white"
                    : "bg-white/5 border-white/5 text-zinc-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Log */}
        <div className="space-y-6 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-white/5">
          {filteredLogs.length > 0 ? (
            filteredLogs.map((log) => (
              <div key={log.id} className="relative pl-12 group">
                {/* Bullet indicator */}
                <div className="absolute left-3.5 top-5 w-5 h-5 rounded-full bg-[#030308] border-2 border-purple-500/40 flex items-center justify-center -translate-x-1/2 group-hover:border-purple-400 transition-colors">
                  <Play className="w-2.5 h-2.5 text-purple-400 fill-purple-400 translate-x-px" />
                </div>

                <Card className="hover:bg-white/2 transition-colors">
                  <CardContent className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-zinc-500 font-semibold">{formatTime(log.watchedAt)}</span>
                        <span className="text-zinc-600">&bull;</span>
                        <span className="text-xs font-semibold text-purple-400">{log.creator}</span>
                        <Badge variant="secondary" className="capitalize">{log.source}</Badge>
                      </div>
                      <h3 className="text-sm font-bold text-white leading-tight">{log.title}</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {log.skills.map((s) => (
                          <Badge key={s} variant="cyan" className="text-[10px] py-px px-2">{s}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-6 justify-between w-full sm:w-auto shrink-0 border-t sm:border-t-0 sm:border-l border-white/5 pt-4 sm:pt-0 sm:pl-6 text-xs text-zinc-400">
                      <div>
                        <span className="text-[10px] text-zinc-500 font-bold uppercase block">Attention Focus</span>
                        <span className="font-semibold text-white mt-1 block">{log.attentionScore}% Focus</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 font-bold uppercase block flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Duration
                        </span>
                        <span className="font-semibold text-white mt-1 block whitespace-nowrap">{log.watchedSec} secs</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-zinc-500 font-bold uppercase block flex items-center gap-1">
                          <Award className="w-3 h-3 text-cyan-400" />
                          XP Converted
                        </span>
                        <span className="font-bold text-cyan-400 mt-1 block">+{log.xpEarned} XP</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))
          ) : (
            <div className="text-center py-12 border border-dashed border-white/5 rounded-2xl text-zinc-500 text-xs">
              No matching scroll logs found for search criteria.
            </div>
          )}
        </div>

      </div>
    </AppLayout>
  );
}
