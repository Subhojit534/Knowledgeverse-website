'use client';

import React from 'react';
import { GAMEPLAY_STEPS } from '@/config/site';
import { Badge } from '@/components/ui/Badge';
import { Compass, Sparkles, Brain, Target, Trophy, ArrowRight, ArrowDown } from 'lucide-react';

const iconMap = {
  Compass,
  Sparkles,
  Brain,
  Target,
  Trophy,
};

export const GameplayLoopSection: React.FC = () => {
  return (
    <section id="gameplay" className="py-24 bg-[#0d0f18] relative border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Badge variant="purple" size="md" isPixel>
              CORE GAMEPLAY LOOP
            </Badge>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
            HOW <span className="text-[#CBA6F7]">LEARNING WORKS</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
            KnowledgeVerse weaves curriculum topics directly into a classic 5-step RPG gameplay loop.
            Every action drives visible progress.
          </p>
        </div>

        {/* 5-Step Visual Flow */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {GAMEPLAY_STEPS.map((step, index) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap] || Sparkles;
            return (
              <div key={step.step} className="flex flex-col relative group">
                {/* Step Card */}
                <div
                  className="bg-[#161826] border-3 border-black p-5 h-full flex flex-col justify-between shadow-[5px_5px_0px_#000000] hover:shadow-[7px_7px_0px_#F2CA50] transition-all duration-150 hover:-translate-y-1"
                >
                  <div>
                    {/* Step Header */}
                    <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-3">
                      <span
                        className="font-pixel text-xs px-2 py-0.5 border-2 border-black font-black"
                        style={{ backgroundColor: step.color, color: '#000000' }}
                      >
                        STEP {step.step}
                      </span>
                      <div
                        className="p-1.5 border border-black shadow-[2px_2px_0px_#000000]"
                        style={{ backgroundColor: step.color }}
                      >
                        <Icon className="w-4 h-4 text-black" />
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3 className="font-display font-black text-xl text-white uppercase tracking-wide mb-1">
                      {step.title}
                    </h3>
                    <div className="text-[10px] font-mono text-[#F2CA50] uppercase tracking-wider mb-2.5">
                      {step.badge}
                    </div>

                    {/* Short Description */}
                    <p className="text-slate-200 text-xs font-semibold leading-relaxed mb-3">
                      {step.description}
                    </p>

                    {/* Detailed explanation */}
                    <p className="text-slate-400 text-[11px] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>

                {/* Arrow indicator between steps for mobile / desktop */}
                {index < GAMEPLAY_STEPS.length - 1 && (
                  <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 bg-[#F2CA50] border-2 border-black shadow-[2px_2px_0px_#000000] items-center justify-center text-black font-black">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
                {index < GAMEPLAY_STEPS.length - 1 && (
                  <div className="md:hidden flex justify-center py-2 text-[#F2CA50]">
                    <ArrowDown className="w-5 h-5 animate-bounce" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Banner Note */}
        <div className="mt-14 bg-[#181a2b] border-3 border-black p-6 shadow-[6px_6px_0px_#A6E3A1] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#A6E3A1] border-2 border-black shadow-[2px_2px_0px_#000000] text-black">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-black text-base text-white uppercase">
                Continuous Reinforcement Cycle
              </h4>
              <p className="text-slate-300 text-xs font-medium">
                No dead ends: Every quiz attempt grants Focus XP and unlocks deeper subject lore.
              </p>
            </div>
          </div>
          <Badge variant="green" size="md" isPixel className="shrink-0">
            100% RETENTION FOCUS
          </Badge>
        </div>
      </div>
    </section>
  );
};
