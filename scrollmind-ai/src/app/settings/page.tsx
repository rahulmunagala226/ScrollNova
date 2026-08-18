"use client";

import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Settings, Save, Sparkles, User, Shield, Sliders, Bell } from "lucide-react";

import { useAppStore } from "@/store/store-context";

export default function SettingsPage() {
  const { user, linkAccount } = useAppStore();
  const [model, setModel] = useState("gemini-flash");
  const [verbosity, setVerbosity] = useState("bullets");
  const [tiktokLinked, setTiktokLinked] = useState(user.linkedAccounts.includes("tiktok"));
  const [instagramLinked, setInstagramLinked] = useState(user.linkedAccounts.includes("instagram"));
  const [youtubeLinked, setYoutubeLinked] = useState(user.linkedAccounts.includes("youtube"));
  const [reminders, setReminders] = useState(true);
  
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    if (tiktokLinked) linkAccount("tiktok");
    if (instagramLinked) linkAccount("instagram");
    if (youtubeLinked) linkAccount("youtube");
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2000);
  };

  return (
    <AppLayout>
      <div className="space-y-8 max-w-4xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Settings className="w-8 h-8 text-purple-400" />
              Settings
            </h1>
            <p className="text-zinc-400 mt-1">
              Configure your ScrollNova parser preferences, linked feeds, and account configurations.
            </p>
          </div>
          <Button variant="primary" onClick={handleSave} className="flex items-center gap-2 text-xs py-2.5">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>

        {/* Success toast mock */}
        {saveSuccess && (
          <div className="fixed bottom-6 right-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl shadow-lg relative z-50 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            Changes saved successfully!
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Navigation Sub-Tabs sidebar */}
          <div className="space-y-2">
            <button className="w-full text-left p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/25 text-white flex items-center gap-3 text-sm font-semibold">
              <Sliders className="w-4 h-4 text-purple-400" />
              AI Preferences
            </button>
            <button className="w-full text-left p-3.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent flex items-center gap-3 text-sm font-medium">
              <User className="w-4 h-4 text-zinc-500" />
              Linked Feed Accounts
            </button>
            <button className="w-full text-left p-3.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent flex items-center gap-3 text-sm font-medium">
              <Bell className="w-4 h-4 text-zinc-500" />
              Notifications & Reminders
            </button>
            <button className="w-full text-left p-3.5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent flex items-center gap-3 text-sm font-medium">
              <Shield className="w-4 h-4 text-zinc-500" />
              Security & Privacy
            </button>
          </div>

          {/* Core Content Form */}
          <div className="md:col-span-2 space-y-6">
            
            {/* AI Preferences Card */}
            <Card>
              <CardHeader>
                <h3 className="text-md font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-purple-400 animate-float" />
                  AI Parser Preferences
                </h3>
              </CardHeader>
              <CardContent className="space-y-6 text-sm">
                
                {/* AI Model selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400">AI Analyzer Engine Model</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: "gemini-flash", label: "Gemini 2.5 Flash", speed: "Instant", desc: "Fast indexing, low delay" },
                      { id: "gemini-pro", label: "Gemini 1.5 Pro", speed: "Standard", desc: "Detailed reasoning gaps" },
                      { id: "gpt-deep", label: "GPT-4o Custom", speed: "Deep Anal.", desc: "Advanced semantic mapping" }
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setModel(m.id)}
                        className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 ${
                          model === m.id
                            ? "bg-purple-500/10 border-purple-500/30 text-white"
                            : "bg-white/2 border-white/5 text-zinc-400 hover:text-white"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-white">{m.label}</p>
                          <span className="text-[9px] text-cyan-400 font-semibold">{m.speed}</span>
                        </div>
                        <p className="text-[10px] text-zinc-500 mt-2 leading-tight">{m.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summarization Level */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400">Concept Verbosity Output</label>
                  <select
                    value={verbosity}
                    onChange={(e) => setVerbosity(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-glass border border-white/5 text-sm text-zinc-300 focus:outline-none focus:border-purple-500/50"
                  >
                    <option value="bullets">Bullet points & Code lines (Default)</option>
                    <option value="detailed">In-depth tutorials & reference links</option>
                    <option value="code-only">Code sandbox repositories snippets only</option>
                  </select>
                </div>

              </CardContent>
            </Card>

            {/* Account Feeds integration */}
            <Card>
              <CardHeader>
                <h3 className="text-md font-bold text-white">Social Feed Account Connections</h3>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                
                {/* TikTok switch */}
                <div className="flex items-center justify-between p-3.5 bg-white/2 border border-white/5 rounded-xl">
                  <div>
                    <p className="font-semibold text-white">TikTok Integration</p>
                    <p className="text-[10px] text-zinc-500">Sync history logs from mobile app.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={tiktokLinked}
                    onChange={(e) => setTiktokLinked(e.target.checked)}
                    className="w-9 h-5 bg-zinc-800 rounded-full border-zinc-700 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  />
                </div>

                {/* Instagram Switch */}
                <div className="flex items-center justify-between p-3.5 bg-white/2 border border-white/5 rounded-xl">
                  <div>
                    <p className="font-semibold text-white">Instagram Reels Integration</p>
                    <p className="text-[10px] text-zinc-500">Extract tags from saved reels.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={instagramLinked}
                    onChange={(e) => setInstagramLinked(e.target.checked)}
                    className="w-9 h-5 bg-zinc-800 rounded-full border-zinc-700 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  />
                </div>

                {/* YouTube switch */}
                <div className="flex items-center justify-between p-3.5 bg-white/2 border border-white/5 rounded-xl">
                  <div>
                    <p className="font-semibold text-white">YouTube Shorts Integration</p>
                    <p className="text-[10px] text-zinc-500">Extract details from watch history.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={youtubeLinked}
                    onChange={(e) => setYoutubeLinked(e.target.checked)}
                    className="w-9 h-5 bg-zinc-800 rounded-full border-zinc-700 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  />
                </div>

              </CardContent>
            </Card>

            {/* Reminders config */}
            <Card>
              <CardHeader>
                <h3 className="text-md font-bold text-white">Interface & Notifications Settings</h3>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                
                <div className="flex items-center justify-between p-3.5 bg-white/2 border border-white/5 rounded-xl">
                  <div>
                    <p className="font-semibold text-white">Daily Recap Email Reports</p>
                    <p className="text-[10px] text-zinc-500">Get daily reviews of skills and gaps compiled by email.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={reminders}
                    onChange={(e) => setReminders(e.target.checked)}
                    className="w-9 h-5 bg-zinc-800 rounded-full border-zinc-700 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  />
                </div>

              </CardContent>
            </Card>

          </div>
        </div>

      </div>
    </AppLayout>
  );
}
