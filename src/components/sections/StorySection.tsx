'use client';

import React from 'react';
import { BookOpen, Cpu, Gamepad2, Compass, TrendingUp, Users, CheckCircle2, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const StorySection: React.FC = () => {
  const pillars = [
    {
      icon: BookOpen,
      title: 'EDUCATION',
      color: '#89B4FA',
      text: 'Curriculum-tailored STEM & Humanities concepts converted into digestible modules.',
    },
    {
      icon: Cpu,
      title: 'AI POWER',
      color: '#CBA6F7',
      text: 'Google Gemini dynamic analogies & ElevenLabs natural voiceover narration.',
    },
    {
      icon: Gamepad2,
      title: 'GAMEPLAY',
      color: '#F2CA50',
      text: '2D RPG mechanics built with Flame engine, tactile movement, and interactive towers.',
    },
    {
      icon: Compass,
      title: 'EXPLORATION',
      color: '#94E2D5',
      text: 'Floating subject islands, secret archives, quests, and realm gates.',
    },
    {
      icon: TrendingUp,
      title: 'PROGRESSION',
      color: '#FAB387',
      text: 'Upgradable academy buildings (Level 1 → Level 3), focus XP, and collectible gear.',
    },
    {
      icon: Users,
      title: 'SOCIAL',
      color: '#A6E3A1',
      text: 'Guild halls, collaborative weekly XP orders, scholar chat, and friendly duels.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#0d0f18] relative border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Badge variant="gold" size="md" isPixel>
              THE VISION
            </Badge>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
            WHAT IS <span className="text-[#F2CA50]">KNOWLEDGEVERSE?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
            Traditional learning can feel disconnected from motivation and exploration. KnowledgeVerse
            turns education into an immersive adventure where{' '}
            <span className="text-[#F2CA50] font-bold underline">learning changes the world.</span>
          </p>
        </div>

        {/* Comparison Showcase: Old Way vs KnowledgeVerse Way */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Old Way */}
          <div className="bg-[#161826]/70 border-3 border-slate-700 p-6 sm:p-8 shadow-[6px_6px_0px_#000000] relative">
            <div className="flex items-center justify-between border-b-2 border-slate-700 pb-4 mb-5">
              <span className="font-display font-black text-lg text-slate-400 uppercase tracking-wider">
                TRADITIONAL PASSIVE LEARNING
              </span>
              <XCircle className="w-6 h-6 text-[#F38BA8]" />
            </div>
            <ul className="space-y-3.5 text-sm text-slate-400 font-medium">
              <li className="flex items-start gap-3">
                <span className="text-[#F38BA8] font-bold text-base">✕</span>
                <span>Static, repetitive textbook memorization with no immediate visual feedback.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F38BA8] font-bold text-base">✕</span>
                <span>Isolated study with zero sense of physical progress or creative agency.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F38BA8] font-bold text-base">✕</span>
                <span>One-size-fits-all explanations with no tailored analogies or multi-modal audio.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F38BA8] font-bold text-base">✕</span>
                <span>Disconnected from curiosity, worldbuilding, and playful experimentation.</span>
              </li>
            </ul>
          </div>

          {/* KnowledgeVerse Way */}
          <div className="bg-[#181a2b] border-4 border-black p-6 sm:p-8 shadow-[8px_8px_0px_#F2CA50] relative -rotate-0.5 hover:rotate-0 transition-transform">
            <div className="flex items-center justify-between border-b-3 border-black pb-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-xl text-white uppercase tracking-wider">
                  THE KNOWLEDGEVERSE RPG ACADEMY
                </span>
              </div>
              <CheckCircle2 className="w-6 h-6 text-[#A6E3A1]" />
            </div>
            <ul className="space-y-3.5 text-sm text-slate-200 font-semibold">
              <li className="flex items-start gap-3">
                <span className="text-[#A6E3A1] font-bold text-base">✓</span>
                <span>
                  <strong className="text-white">Active World Exploration:</strong> Move through floating islands and approach subject towers to trigger learning.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#F2CA50] font-bold text-base">✓</span>
                <span>
                  <strong className="text-white">Visible Upgrades:</strong> Correct answers yield Focus XP that physically upgrades your academy architecture from Level 1 to 3.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#89B4FA] font-bold text-base">✓</span>
                <span>
                  <strong className="text-white">Dual AI Synergy:</strong> Google Gemini creates personalized 1-minute analogies, while ElevenLabs narrates with human warmth.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#CBA6F7] font-bold text-base">✓</span>
                <span>
                  <strong className="text-white">Scholar Guilds:</strong> Complete shared study milestones in the Order of Arcanists and challenge peers to duel arena quizzes.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 6 Core Pillars */}
        <div className="mt-8">
          <div className="text-center mb-8">
            <span className="font-pixel text-xs text-[#89B4FA] tracking-widest uppercase">
              THE 6 PILLARS OF KNOWLEDGEVERSE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-[#161826] border-3 border-black p-5 shadow-[4px_4px_0px_#000000] hover:shadow-[6px_6px_0px_#F2CA50] transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="p-2 border-2 border-black shadow-[2px_2px_0px_#000000]"
                      style={{ backgroundColor: pillar.color }}
                    >
                      <Icon className="w-5 h-5 text-black" />
                    </div>
                    <h3 className="font-display font-black text-lg text-white tracking-wide">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed font-medium">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
