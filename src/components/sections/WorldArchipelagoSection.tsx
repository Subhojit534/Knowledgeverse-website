'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SUBJECT_ISLANDS, SubjectIsland } from '@/config/site';
import { Badge } from '@/components/ui/Badge';
import { Sparkles } from 'lucide-react';

export const WorldArchipelagoSection: React.FC = () => {
  const [selectedIsland, setSelectedIsland] = useState<SubjectIsland>(SUBJECT_ISLANDS[0]);

  return (
    <section id="world" className="py-24 bg-[#0a0b12] relative border-b-4 border-black bg-rpg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Badge variant="blue" size="md" isPixel>
              REALM ARCHIPELAGO
            </Badge>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
            EXPLORE THE <span className="text-[#89B4FA]">KNOWLEDGEVERSE</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
            A vast archipelago of floating islands, where each realm represents a discipline of human knowledge.
          </p>

          {/* Flow Stepper Indicator */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] font-pixel text-slate-300">
            <span className="bg-[#161826] px-2.5 py-1 border-2 border-black text-[#F2CA50]">WORLD MAP</span>
            <span className="text-slate-500">→</span>
            <span className="bg-[#161826] px-2.5 py-1 border-2 border-black text-[#89B4FA]">SUBJECT ISLAND</span>
            <span className="text-slate-500">→</span>
            <span className="bg-[#161826] px-2.5 py-1 border-2 border-black text-[#CBA6F7]">ACADEMY</span>
            <span className="text-slate-500">→</span>
            <span className="bg-[#161826] px-2.5 py-1 border-2 border-black text-[#FAB387]">BUILDING</span>
            <span className="text-slate-500">→</span>
            <span className="bg-[#161826] px-2.5 py-1 border-2 border-black text-[#A6E3A1]">LESSON & QUIZ</span>
          </div>
        </div>

        {/* Island Navigation Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar justify-start lg:justify-center">
          {SUBJECT_ISLANDS.map((island) => {
            const isSelected = island.id === selectedIsland.id;
            return (
              <button
                key={island.id}
                onClick={() => setSelectedIsland(island)}
                className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all border-3 border-black select-none cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#F2CA50] text-black shadow-[4px_4px_0px_#000000] -translate-y-1 font-black'
                    : 'bg-[#161826] text-slate-300 hover:text-white hover:bg-[#202336] shadow-[2px_2px_0px_#000000]'
                }`}
              >
                <div
                  className="w-2.5 h-2.5 border border-black"
                  style={{ backgroundColor: island.themeColor }}
                />
                <span>{island.name}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Island Showcase Box */}
        <div
          className="bg-[#161826] border-4 border-black p-6 sm:p-8 md:p-10 relative transition-all duration-300"
          style={{
            boxShadow: `8px 8px 0px ${selectedIsland.themeColor}`,
          }}
        >
          {/* Header Bar inside Showcase */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b-3 border-black pb-4 mb-6 gap-3">
            <div className="flex items-center gap-3">
              <span
                className="font-pixel text-xs px-3 py-1 border-2 border-black font-black uppercase"
                style={{ backgroundColor: selectedIsland.themeColor, color: '#000000' }}
              >
                {selectedIsland.category}
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-wide">
                {selectedIsland.academyTitle}
              </h3>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
              <span className="text-[#A6E3A1]">●</span>
              <span>{selectedIsland.stats.xpMultiplier}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Island Artwork Frame */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm h-64 sm:h-72 bg-[#0d0f18] border-3 border-black p-4 flex items-center justify-center shadow-[4px_4px_0px_#000000]">
                <div className="relative w-full h-full">
                  <Image
                    src={selectedIsland.image}
                    alt={selectedIsland.name}
                    fill
                    className="object-contain animate-neo-float"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 border border-slate-700 px-2 py-0.5 text-[9px] font-pixel text-[#F2CA50]">
                  ARCHIPELAGO SPRITE
                </div>
              </div>

              {/* Building Thumbnail preview */}
              <div className="mt-4 w-full max-w-sm bg-[#0d0f18] border-2 border-black p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 bg-black/50 border border-black p-1 shrink-0">
                    <Image
                      src={selectedIsland.buildingImage}
                      alt={selectedIsland.academyTitle}
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white font-display">
                      Level 3 Citadel Sprite
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      {selectedIsland.stats.buildings} Upgradable Buildings
                    </div>
                  </div>
                </div>
                <Badge variant="gold" size="sm" isPixel>
                  ACTIVE
                </Badge>
              </div>
            </div>

            {/* Right: Island Lore, Topics & Features */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[#F2CA50] text-sm font-bold font-display uppercase tracking-wider mb-2">
                  {selectedIsland.tagline}
                </p>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                  {selectedIsland.description}
                </p>
              </div>

              {/* Topics Covered Chips */}
              <div>
                <span className="font-pixel text-[11px] text-[#89B4FA] uppercase tracking-wider block mb-3">
                  FEATURED CURRICULUM TOPICS:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedIsland.topics.map((topic) => (
                    <div
                      key={topic}
                      className="bg-[#0f111a] border-2 border-black p-2.5 text-xs font-bold text-slate-200 flex items-center gap-2 shadow-[2px_2px_0px_#000000]"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#F2CA50] shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats Summary Bar */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-[#0f111a] border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000000]">
                  <div className="text-lg font-black text-white font-display">
                    {selectedIsland.stats.buildings}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Buildings</div>
                </div>
                <div className="bg-[#0f111a] border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000000]">
                  <div className="text-lg font-black text-[#A6E3A1] font-display">
                    {selectedIsland.stats.quizzesTailored}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Quizzes</div>
                </div>
                <div className="bg-[#0f111a] border-2 border-black p-3 text-center shadow-[2px_2px_0px_#000000]">
                  <div className="text-lg font-black text-[#CBA6F7] font-display">
                    {selectedIsland.stats.xpMultiplier.split(' ')[0]}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Multiplier</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
