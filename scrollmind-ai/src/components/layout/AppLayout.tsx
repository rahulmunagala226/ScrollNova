"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Film,
  BarChart2,
  Network,
  Compass,
  GitFork,
  Briefcase,
  History,
  Settings,
  Flame,
  Menu,
  X,
  User,
  Bell,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils/helpers";
import { useAppStore } from "@/store/store-context";

interface SidebarProps {
  children: React.ReactNode;
}

const navItems = [
  { name: "Scroll Feed", href: "/feed", icon: Film },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Learning Insights", href: "/insights", icon: BarChart2 },
  { name: "Interest Graph", href: "/interest-graph", icon: Network },
  { name: "Recommendations", href: "/recommendations", icon: Compass },
  { name: "Knowledge Gaps", href: "/knowledge-gaps", icon: GitFork },
  { name: "Career Matching", href: "/career", icon: Briefcase },
  { name: "Scroll Journal", href: "/history", icon: History },
  { name: "Settings", href: "/settings", icon: Settings },
];

import { CommandPalette } from "@/components/layout/CommandPalette";
import { Search } from "lucide-react";

export default function AppLayout({ children }: SidebarProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const { user } = useAppStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#f4f6fb] text-slate-900">
      {/* Background Gradient Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-200/40 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-200/40 blur-[120px] pointer-events-none" />

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-glass border-r border-indigo-100/80 sticky top-0 h-screen z-20">
        {/* Brand Header */}
        <div className="p-6 border-b border-indigo-100/80 flex items-center gap-3">
          <div className="p-2 bg-gradient-to-tr from-indigo-500 to-cyan-500 rounded-xl glow-purple">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg bg-gradient-to-r from-indigo-700 via-violet-600 to-cyan-600 bg-clip-text text-transparent">
              ScrollNova
            </h1>
            <p className="text-[10px] text-indigo-500 font-medium tracking-widest uppercase">
              Skillmind AI
            </p>
          </div>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                  isActive
                    ? "bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 border border-indigo-400/30 text-indigo-700 shadow-[0_4px_14px_rgba(99,102,241,0.15)]"
                    : "text-slate-500 hover:text-slate-900 hover:bg-indigo-50 border border-transparent"
                )}
              >
                <Icon className={cn("w-4 h-4", isActive ? "text-indigo-500" : "text-slate-400")} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Profile Summary */}
        <div className="p-4 border-t border-indigo-100/80 bg-white/50 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center font-bold text-white text-xs">
                {user.initials}
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-slate-800">{user.name}</p>
                <p className="text-[10px] text-slate-400">{user.role}</p>
              </div>
            </div>
            {/* Streak */}
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-300/50 px-2 py-0.5 rounded-full">
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="text-[11px] font-bold text-amber-600">{user.streakDays}d</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-glass border-b border-indigo-100/80 flex items-center justify-between px-6 z-30">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          <span className="font-bold text-md text-slate-900">ScrollNova</span>
        </div>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-1.5 rounded-lg border border-indigo-200 text-slate-600"
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 bg-white/95 backdrop-blur-md z-20 flex flex-col pt-20 px-6">
          <nav className="space-y-2 flex-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 text-sm font-medium",
                    isActive
                      ? "bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 border border-indigo-400/30 text-indigo-700"
                      : "text-slate-500 hover:text-slate-900 hover:bg-indigo-50 border border-transparent"
                  )}
                >
                  <Icon className="w-4 h-4 text-indigo-500" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="pb-8 border-t border-indigo-100 pt-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 flex items-center justify-center font-bold text-white text-sm">
                {user.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">{user.name}</p>
                <p className="text-xs text-slate-400">{user.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-300/50 px-2.5 py-1 rounded-full">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold text-amber-600">{user.streakDays}d Streak</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-0 pt-16 md:pt-0">
        {/* Top bar on Desktop */}
        <header className="hidden md:flex h-16 bg-white/70 border-b border-indigo-100/80 items-center justify-between px-8 z-10 sticky top-0 backdrop-blur-md">
          <div>
            {/* Page title placeholder based on pathname */}
            <h2 className="text-sm font-medium text-slate-400">
              Workspace / <span className="text-slate-800 capitalize">{pathname.split("/")[1] || "Home"}</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            {/* Search Launcher */}
            <button
              onClick={() => setIsCommandOpen(true)}
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-slate-500 hover:text-indigo-700 hover:border-indigo-400 transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-indigo-500" />
              <span>Search pages...</span>
              <kbd className="text-[10px] px-1.5 py-0.5 bg-white rounded border border-indigo-200 font-mono text-slate-400">⌘K</kbd>
            </button>

            {/* Quick Stat Badge */}
            <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-indigo-600 font-semibold">{user.totalXP.toLocaleString()} Skill XP</span>
            </div>
            {/* Notifications */}
            <button className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors relative">
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-indigo-500" />
              <Bell className="w-4 h-4" />
            </button>
            <div className="h-4 w-px bg-slate-200" />
            {/* User */}
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-slate-400" />
              <span className="text-xs text-slate-600">{user.name}</span>
            </div>
          </div>
        </header>

        {/* Content Children */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </main>
      </div>

      {/* Global Command Palette */}
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </div>
  );
}
