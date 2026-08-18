"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { useAppStore } from "@/store/store-context";
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Award,
  Sparkles,
  ArrowRight,
  Flame
} from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: "Where do React Server Components (RSC) execute their code?",
    options: [
      "In the user's browser client engine",
      "Exclusively on the server during build or request time",
      "Inside a client WebWorker thread",
      "On a CDN edge worker only",
    ],
    correctIndex: 1,
    explanation: "RSCs run exclusively on the server, keeping large dependencies out of the client JS bundle.",
  },
  {
    id: 2,
    question: "What directive is used in React 19 to define a Server Action?",
    options: ["'use client'", "'use action'", "'use server'", "'use api'"],
    correctIndex: 2,
    explanation: "The 'use server' directive at the top of an async function marks it as a callable Server Action.",
  },
  {
    id: 3,
    question: "Which theorem states a distributed database can only provide 2 of Consistency, Availability, and Partition Tolerance?",
    options: ["Moore's Law", "CAP Theorem", "Amdahl's Law", "Conway's Law"],
    correctIndex: 1,
    explanation: "Eric Brewer's CAP theorem proves that network partitions require choosing between consistency or availability.",
  },
];

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuizModal({ isOpen, onClose }: QuizModalProps) {
  const { addXP } = useAppStore();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = quizQuestions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (submitted) return;
    setSelectedOpt(idx);
  };

  const handleCheckAnswer = () => {
    if (selectedOpt === null) return;
    setSubmitted(true);
    if (selectedOpt === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
      setSubmitted(false);
    } else {
      setFinished(true);
      const earnedXP = (score + (selectedOpt === currentQ.correctIndex ? 1 : 0)) * 75;
      if (earnedXP > 0) {
        addXP(earnedXP);
      }
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-cyan-400" />
          <span>Interactive Quiz Challenge</span>
        </div>
      }
      maxWidth="xl"
    >
      <div className="space-y-6">
        {!finished ? (
          <div className="space-y-6">
            {/* Progress Header */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-zinc-400 font-semibold">
                Question {currentIdx + 1} of {quizQuestions.length}
              </span>
              <Badge variant="purple">Earn up to 225 XP</Badge>
            </div>
            <Progress value={((currentIdx + 1) / quizQuestions.length) * 100} color="gradient" />

            {/* Question Card */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white leading-snug">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOpt === idx;
                  let optStyle = "bg-white/5 border-white/5 text-zinc-300 hover:bg-white/10 hover:border-white/10";
                  
                  if (submitted) {
                    if (idx === currentQ.correctIndex) {
                      optStyle = "bg-emerald-500/20 border-emerald-500/50 text-emerald-300";
                    } else if (isSelected) {
                      optStyle = "bg-red-500/20 border-red-500/50 text-red-300";
                    } else {
                      optStyle = "opacity-40 bg-white/5 border-white/5 text-zinc-400";
                    }
                  } else if (isSelected) {
                    optStyle = "bg-purple-500/20 border-purple-500/50 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={submitted}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs font-medium transition-all duration-200 flex items-center justify-between ${optStyle}`}
                    >
                      <span>{opt}</span>
                      {submitted && idx === currentQ.correctIndex && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {submitted && isSelected && idx !== currentQ.correctIndex && (
                        <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation note */}
              {submitted && (
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-xs text-zinc-300 space-y-1">
                  <span className="font-bold text-cyan-400 block">Explanation:</span>
                  <p>{currentQ.explanation}</p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
              {!submitted ? (
                <Button
                  variant="primary"
                  onClick={handleCheckAnswer}
                  disabled={selectedOpt === null}
                  className="text-xs py-2 px-5"
                >
                  Submit Answer
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={handleNext}
                  className="text-xs py-2 px-5 flex items-center gap-1.5"
                >
                  {currentIdx < quizQuestions.length - 1 ? "Next Question" : "View Results"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              )}
            </div>
          </div>
        ) : (
          /* Finished Screen */
          <div className="py-6 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-500 mx-auto flex items-center justify-center glow-purple">
              <Award className="w-8 h-8 text-white" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Quiz Completed!</h3>
              <p className="text-xs text-zinc-400">
                You scored <strong className="text-cyan-400">{score} of {quizQuestions.length}</strong> correct answers!
              </p>
            </div>

            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl inline-flex items-center gap-2 text-sm font-bold text-purple-300">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>+{score * 75} Skill XP Added to Profile!</span>
            </div>

            <Button
              variant="primary"
              onClick={handleReset}
              className="w-full py-2.5 text-xs flex items-center justify-center gap-2"
            >
              Continue Learning
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
