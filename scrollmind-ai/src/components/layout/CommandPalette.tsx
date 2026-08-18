"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import {
  Search,
  LayoutDashboard,
  Film,
  BarChart2,
  Network,
  Compass,
  GitFork,
  Briefcase,
  History,
  Settings,
  Sparkles,
  Zap,
  ArrowRight
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const commands = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, category: "Navigation" },
  { name: "Scroll Feed (Reels)", href: "/feed", icon: Film, category: "Navigation" },
  { name: "Learning Insights", href: "/insights", icon: BarChart2, category: "Navigation" },
  { name: "Interest Graph", href: "/interest-graph", icon: Network, category: "Navigation" },
  { name: "Personalized Recommendations", href: "/recommendations", icon: Compass, category: "Navigation" },
  { name: "Knowledge Gaps", href: "/knowledge-gaps", icon: GitFork, category: "Navigation" },
  { name: "Career Matching", href: "/career", icon: Briefcase, category: "Navigation" },
  { name: "Scroll Journal", href: "/history", icon: History, category: "Navigation" },
  { name: "Account Settings", href: "/settings", icon: Settings, category: "Navigation" },
];

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setQuery("");
    }
  }, [isOpen]);

  const filtered = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href: string) => {
    onClose();
    router.push(href);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="xl">
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, page name, or search..."
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/50"
          />
        </div>

        {/* Results */}
        <div className="max-h-72 overflow-y-auto space-y-1 pr-1">
          {filtered.length > 0 ? (
            filtered.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.href}
                  onClick={() => handleSelect(cmd.href)}
                  className="w-full flex items-center justify-between p-3 rounded-xl text-left text-sm text-zinc-300 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/5 text-purple-400 group-hover:bg-purple-500/20 group-hover:text-purple-300 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">{cmd.name}</div>
                      <div className="text-[10px] text-zinc-500">{cmd.category}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 transition-colors" />
                </button>
              );
            })
          ) : (
            <div className="py-8 text-center text-xs text-zinc-500">
              No matching pages or commands found for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>

        {/* Footer shortcuts hint */}
        <div className="flex justify-between items-center pt-3 border-t border-white/5 text-[11px] text-zinc-500">
          <div className="flex items-center gap-2">
            <span>Navigation:</span>
            <kbd className="px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] text-zinc-400">↵ Select</kbd>
            <kbd className="px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] text-zinc-400">ESC Close</kbd>
          </div>
          <span className="text-purple-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> ScrollNova Quick Nav
          </span>
        </div>
      </div>
    </Modal>
  );
}
