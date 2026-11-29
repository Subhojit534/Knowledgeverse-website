'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GAME_FEATURES } from '@/config/site';
import { Badge } from '@/components/ui/Badge';
import {
  Gamepad2,
  Building2,
  Backpack,
  Zap,
  Volume2,
  Users2,
  Sparkles,
} from 'lucide-react';

const iconMap = {
  Gamepad2,
  Building2,
  Backpack,
  Zap,
  Volume2,
  Users2,
};

const INVENTORY_ITEMS = [
  {
    name: 'Celestial Wand',
    type: 'Equipped Weapon',
    bonus: '+20% Focus XP on STEM Quizzes',
    image: '/images/items/pixel_wand.jpg',
    color: '#CBA6F7',
  },
  {
    name: 'Elixir of Clarity',
    type: 'Alchemy Consumable',
    bonus: 'Reveals 1 Hint in Difficult MCQs',
    image: '/images/items/pixel_potion.jpg',
    color: '#A6E3A1',
  },
  {
    name: 'Aegis Shield',
    type: 'Defensive Relic',
    bonus: 'Protects Daily Learning Streaks',
    image: '/images/items/pixel_shield.jpg',
    color: '#F2CA50',
  },
  {
    name: 'Arcanist Robe',
    type: 'Apparel',
    bonus: '+15% Academy Building Visual Glow',
    image: '/images/items/pixel_robe.jpg',
    color: '#89B4FA',
  },
  {
    name: 'Ancient Scroll',
    type: 'Lore Artifact',
    bonus: 'Unlocks Historical Archive Quests',
    image: '/images/items/pixel_scroll.jpg',
    color: '#FAB387',
  },
  {
    name: 'Mana Gem',
    type: 'Catalyst',
    bonus: 'Instantly Synthesizes AI Audio',
    image: '/images/items/pixel_gem.jpg',
    color: '#89DCEB',
  },
];

export const FeaturesGridSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState(INVENTORY_ITEMS[0]);

  return (
    <section id="features" className="py-24 bg-[#0a0b12] relative border-b-4 border-black bg-rpg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Badge variant="gold" size="md" isPixel>
              RPG SYSTEMS & TECH
            </Badge>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
            DESIGNED LIKE A <span className="text-[#F2CA50]">REAL GAME</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
            KnowledgeVerse combines robust game engineering with intelligent AI systems to deliver
            rewarding gameplay instead of generic quiz cards.
          </p>
        </div>

        {/* 6-Card Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {GAME_FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] || Sparkles;
            return (
              <div
                key={feature.id}
                className="bg-[#161826] border-3 border-black p-6 shadow-[5px_5px_0px_#000000] hover:shadow-[7px_7px_0px_#F2CA50] transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
                    <span
                      className="font-pixel text-[10px] px-2 py-0.5 border border-black font-black uppercase"
                      style={{ backgroundColor: feature.color, color: '#000000' }}
                    >
                      {feature.tag}
                    </span>
                    <div
                      className="p-1.5 border border-black shadow-[2px_2px_0px_#000000]"
                      style={{ backgroundColor: feature.color }}
                    >
                      <Icon className="w-4 h-4 text-black" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-black text-xl text-white tracking-wide mb-2">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium mb-4">
                    {feature.description}
                  </p>
                </div>

                {/* Highlight Badge */}
                <div className="bg-[#0f111a] border-2 border-black p-2.5 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Spec:</span>
                  <span className="text-[#F2CA50] font-bold">{feature.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive RPG Inventory Showcase */}
        <div className="bg-[#181a2b] border-4 border-black p-6 sm:p-8 shadow-[8px_8px_0px_#CBA6F7] relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b-3 border-black pb-4 mb-6 gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#CBA6F7] border-2 border-black shadow-[2px_2px_0px_#000000] text-black">
                <Backpack className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-2xl text-white uppercase tracking-wider">
                Scholar RPG Inventory System
              </h3>
            </div>
            <span className="font-pixel text-xs text-[#CBA6F7]">6-SLOT COLLECTIBLE ARTIFACTS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* 6 Equipment Slots */}
            <div className="lg:col-span-7">
              <span className="text-xs font-mono text-slate-400 mb-3 block">
                CLICK AN ITEM TO INSPECT STATS:
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {INVENTORY_ITEMS.map((item) => {
                  const isSelected = item.name === selectedItem.name;
                  return (
                    <button
                      key={item.name}
                      onClick={() => setSelectedItem(item)}
                      className={`relative aspect-square bg-[#0d0f18] border-3 transition-all cursor-pointer p-1.5 select-none ${
                        isSelected
                          ? 'border-[#F2CA50] shadow-[3px_3px_0px_#F2CA50] -translate-y-1'
                          : 'border-black shadow-[3px_3px_0px_#000000] hover:border-slate-400'
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="60px"
                        className="object-cover p-1"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Item Inspection Panel */}
            <div className="lg:col-span-5 bg-[#0f111a] border-3 border-black p-5 shadow-[4px_4px_0px_#000000]">
              <div className="flex items-center gap-3 mb-3">
                <div className="relative w-14 h-14 bg-[#161826] border-2 border-black shrink-0 p-1">
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-display font-black text-lg text-white">
                    {selectedItem.name}
                  </h4>
                  <span
                    className="font-pixel text-[10px] px-2 py-0.5 border border-black font-bold uppercase inline-block"
                    style={{ backgroundColor: selectedItem.color, color: '#000000' }}
                  >
                    {selectedItem.type}
                  </span>
                </div>
              </div>

              <div className="border-t-2 border-slate-800 pt-3 space-y-2">
                <div className="text-xs font-mono text-slate-400">ITEM ENCHANTMENT:</div>
                <div className="text-xs font-bold text-[#A6E3A1] bg-[#161826] border border-black p-2.5">
                  ✦ {selectedItem.bonus}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
