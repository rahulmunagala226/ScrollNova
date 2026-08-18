"use client";

import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Network, Sparkles, BookOpen, AlertCircle, Compass } from "lucide-react";
import { motion } from "framer-motion";

const nodes = [
  { id: "core", label: "My Scroll", x: 200, y: 200, size: 24, fill: "url(#grad-core)", desc: "Central hub matching your social scrolling activities" },
  
  // Software Dev branch
  { id: "dev", label: "Software Dev", x: 100, y: 100, size: 16, fill: "#a855f7", parent: "core", desc: "Core interest in programming and software systems" },
  { id: "react", label: "React & Next.js", x: 50, y: 50, size: 12, fill: "#c084fc", parent: "dev", desc: "React 19, RSC, Next.js page models", timeSpent: "5.4h", level: "Advanced" },
  { id: "docker", label: "Docker & K8s", x: 60, y: 150, size: 12, fill: "#c084fc", parent: "dev", desc: "Containers, deployment optimization, scaling", timeSpent: "3.2h", level: "Intermediate" },
  
  // System Design branch
  { id: "sys", label: "System Design", x: 300, y: 100, size: 16, fill: "#3b82f6", parent: "core", desc: "Distributed networks and scalable database architecture" },
  { id: "cap", label: "CAP Theorem", x: 350, y: 50, size: 12, fill: "#60a5fa", parent: "sys", desc: "Database consistency models and availability", timeSpent: "2.1h", level: "Beginner" },
  { id: "databases", label: "NoSQL SQL", x: 340, y: 160, size: 12, fill: "#60a5fa", parent: "sys", desc: "Relational constraints and caching strategies", timeSpent: "1.8h", level: "Intermediate" },

  // Design branch
  { id: "design", label: "UI/UX Design", x: 100, y: 300, size: 16, fill: "#06b6d4", parent: "core", desc: "Designing premium dark interfaces and typography hierarchies" },
  { id: "figma", label: "Figma Tools", x: 50, y: 350, size: 12, fill: "#22d3ee", parent: "design", desc: "Auto layouts, color tokens, styling libraries", timeSpent: "2.8h", level: "Intermediate" },
  { id: "glass", label: "Aesthetic UI", x: 50, y: 250, size: 12, fill: "#22d3ee", parent: "design", desc: "Glassmorphism, gradients, shadow layering", timeSpent: "3.5h", level: "Advanced" },

  // Finance branch
  { id: "finance", label: "Finance Tech", x: 300, y: 300, size: 16, fill: "#f59e0b", parent: "core", desc: "Passive investment trends and automated financial logic" },
  { id: "investing", label: "Markets", x: 350, y: 350, size: 12, fill: "#fbbf24", parent: "finance", desc: "Stock analysis, compounding indices, valuation", timeSpent: "4.1h", level: "Intermediate" },
];

const connections = nodes
  .filter(node => node.parent)
  .map(node => {
    const parentNode = nodes.find(n => n.id === node.parent);
    return {
      id: `${node.id}-${node.parent}`,
      x1: node.x,
      y1: node.y,
      x2: parentNode ? parentNode.x : 200,
      y2: parentNode ? parentNode.y : 200,
      stroke: node.fill,
    };
  });

export default function InterestGraph() {
  const [selectedNode, setSelectedNode] = useState(nodes[0]);

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <Network className="w-8 h-8 text-purple-400" />
            Interest Graph
          </h1>
          <p className="text-zinc-400 mt-1">
            Visualizing how your passive media browsing connects to academic disciplines and technical fields.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Interactive SVG Network Map (Col Span 3) */}
          <Card className="lg:col-span-3 flex items-center justify-center p-6 bg-glass min-h-[420px] overflow-hidden relative">
            <div className="absolute top-4 left-4">
              <Badge variant="purple" className="flex items-center gap-1 text-[10px]">
                <Sparkles className="w-3 h-3" />
                Click nodes to inspect details
              </Badge>
            </div>
            
            <svg
              viewBox="0 0 400 400"
              className="w-full max-w-[360px] aspect-square select-none relative z-10"
            >
              <defs>
                <radialGradient id="grad-core" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#a855f7" />
                </radialGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Draw Lines */}
              {connections.map((conn) => (
                <line
                  key={conn.id}
                  x1={conn.x1}
                  y1={conn.y1}
                  x2={conn.x2}
                  y2={conn.y2}
                  stroke={conn.stroke}
                  strokeWidth="1.5"
                  strokeOpacity="0.4"
                  strokeDasharray="4 2"
                />
              ))}

              {/* Draw Nodes */}
              {nodes.map((node) => {
                const isSelected = selectedNode.id === node.id;
                return (
                  <g
                    key={node.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(node)}
                  >
                    {/* Glow outline on selection */}
                    {isSelected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.size + 4}
                        fill="none"
                        stroke="#fff"
                        strokeWidth="1"
                        strokeOpacity="0.8"
                        filter="url(#glow)"
                      />
                    )}
                    {/* Main Node */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.size}
                      fill={node.fill === "url(#grad-core)" ? "url(#grad-core)" : node.fill}
                      fillOpacity={isSelected ? 1 : 0.85}
                    />
                    {/* Node Text Label */}
                    <text
                      x={node.x}
                      y={node.y + node.size + 12}
                      textAnchor="middle"
                      fill={isSelected ? "#fff" : "#9ca3af"}
                      fontSize={isSelected ? "9" : "8"}
                      fontWeight={isSelected ? "bold" : "normal"}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Card>

          {/* Node Inspector Side Panel (Col Span 2) */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="h-full flex flex-col justify-between">
              <CardHeader>
                <h3 className="text-md font-bold text-white flex items-center gap-1.5">
                  <Network className="w-4 h-4 text-purple-400" />
                  Node Inspector
                </h3>
                <p className="text-xs text-zinc-500">Inspection panel for graph items.</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">SELECTED TOPIC</span>
                  <h2 className="text-xl font-bold text-white mt-1 flex items-center gap-2">
                    {selectedNode.label}
                    {selectedNode.level && <Badge variant="cyan">{selectedNode.level}</Badge>}
                  </h2>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{selectedNode.desc}</p>
                </div>

                {selectedNode.timeSpent && (
                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Time Logged</p>
                        <p className="font-semibold text-white mt-0.5">{selectedNode.timeSpent}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">Retention Level</p>
                        <p className="font-semibold text-cyan-400 mt-0.5">High Focus</p>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-zinc-500 font-medium">Mapped Path Completion</span>
                        <span className="text-purple-400 font-semibold">60%</span>
                      </div>
                      <Progress value={60} color="purple" />
                    </div>

                    <div className="p-3 bg-purple-500/5 border border-purple-500/10 rounded-xl flex items-center gap-3">
                      <BookOpen className="w-4.5 h-4.5 text-purple-400 shrink-0" />
                      <div className="text-[11px] leading-normal text-zinc-400">
                        We detected <strong className="text-white">Next.js 15 Server Actions</strong> as a matching lesson. Click below to practice.
                      </div>
                    </div>
                  </div>
                )}

                {!selectedNode.timeSpent && (
                  <div className="p-4 bg-zinc-900/40 border border-zinc-800 rounded-xl flex items-center gap-3 text-zinc-400 text-xs">
                    <AlertCircle className="w-4.5 h-4.5 text-zinc-500 shrink-0" />
                    Select a sub-node leaf on the network to view screen-time conversion logs and XP metrics.
                  </div>
                )}
              </CardContent>
              <div className="p-6 border-t border-white/5 mt-auto">
                <Button
                  variant="primary"
                  className="w-full flex items-center gap-2 text-xs py-2.5"
                  disabled={!selectedNode.timeSpent}
                >
                  Explore Lessons
                  <Compass className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
