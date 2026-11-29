'use client';

import React from 'react';
import Image from 'next/image';
import { Download, Compass, Sparkles, Wand2, Award } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const HeroSection: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] pt-32 pb-20 overflow-hidden bg-rpg-grid flex items-center justify-center border-b-4 border-black"
    >
      {/* Background Decorative Radial Gradient */}
      <div className="absolute inset-0 bg-radial from-[#89B4FA]/10 via-[#0d0f18]/90 to-[#0d0f18] pointer-events-none" />

      {/* Floating Decorative Pixel Badges */}
      <div className="hidden xl:block absolute top-36 left-12 animate-neo-float z-10">
        <div className="bg-[#F2CA50] text-black border-3 border-black p-3 shadow-[4px_4px_0px_#000000] -rotate-3">
          <div className="flex items-center gap-2 font-pixel text-[10px]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>+250 FOCUS XP</span>
          </div>
        </div>
      </div>

      <div className="hidden xl:block absolute bottom-32 left-16 animate-neo-float-reverse z-10">
        <div className="bg-[#CBA6F7] text-black border-3 border-black p-3 shadow-[4px_4px_0px_#000000] rotate-2">
          <div className="flex items-center gap-2 font-pixel text-[10px]">
            <Wand2 className="w-3.5 h-3.5" />
            <span>LEVEL 3 CODING TOWER</span>
          </div>
        </div>
      </div>

      <div className="hidden xl:block absolute top-40 right-14 animate-neo-float-reverse z-10">
        <div className="bg-[#A6E3A1] text-black border-3 border-black p-3 shadow-[4px_4px_0px_#000000] rotate-3">
          <div className="flex items-center gap-2 font-pixel text-[10px]">
            <Award className="w-3.5 h-3.5" />
            <span>GEMINI AI LESSON READY</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2">
              <Badge variant="gold" size="md" isPixel className="animate-pulse">
                ★ 2D RPG ACADEMY
              </Badge>
              <Badge variant="blue" size="md">
                POWERED BY GEMINI & ELEVENLABS
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-4xl sm:text-6xl xl:text-7xl tracking-tight text-white uppercase leading-[1.08]">
              LEARN. <span className="text-[#F2CA50] underline decoration-4 decoration-black">EXPLORE.</span>{' '}
              <br />
              <span className="text-[#89B4FA]">BUILD YOUR</span>{' '}
              <span className="text-[#CBA6F7]">WORLD.</span>
            </h1>

            {/* Supporting Description */}
            <p className="text-slate-300 text-base sm:text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {SITE_CONFIG.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#download"
                onClick={(e) => handleScrollTo(e, '#download')}
                className="w-full sm:w-auto"
              >
                <Button variant="gold" size="lg" className="w-full sm:w-auto">
                  <Download className="w-5 h-5" />
                  <span>DOWNLOAD APK</span>
                </Button>
              </a>

              <a
                href="#world"
                onClick={(e) => handleScrollTo(e, '#world')}
                className="w-full sm:w-auto"
              >
                <Button variant="purple" size="lg" className="w-full sm:w-auto">
                  <Compass className="w-5 h-5" />
                  <span>EXPLORE THE WORLD</span>
                </Button>
              </a>
            </div>

            {/* Quick Specs Ticker */}
            <div className="pt-6 border-t-2 border-slate-800 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#A6E3A1] border border-black inline-block" />
                <span>Target: {SITE_CONFIG.minAndroid}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#F2CA50] border border-black inline-block" />
                <span>Build: {SITE_CONFIG.version}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#89B4FA] border border-black inline-block" />
                <span>Engine: Flutter & Flame 2D</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Composition */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Primary Neo Frame for Floating Island */}
              <div className="bg-[#161826] border-4 border-black shadow-[8px_8px_0px_#F2CA50] p-4 relative -rotate-1 transition-transform hover:rotate-0 duration-200">
                {/* Header Window Bar */}
                <div className="flex items-center justify-between border-b-3 border-black pb-2.5 mb-3 bg-[#0d0f18] px-3 py-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-[#F38BA8] border border-black inline-block" />
                    <span className="w-3 h-3 bg-[#F2CA50] border border-black inline-block" />
                    <span className="w-3 h-3 bg-[#A6E3A1] border border-black inline-block" />
                  </div>
                  <span className="font-pixel text-[10px] text-[#F2CA50] uppercase">
                    KNOWLEDGEVERSE_WORLD.MAP
                  </span>
                </div>

                {/* Visual Artwork Box */}
                <div className="relative w-full h-72 sm:h-80 bg-[#090a10] border-3 border-black overflow-hidden group">
                  <Image
                    src="/images/in_game_world_gameplay.png"
                    alt="KnowledgeVerse Live In-Game Floating Island Gameplay"
                    fill
                    priority
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />

                  {/* Character Sprite Overlay */}
                  <div className="absolute bottom-3 left-3 z-20 flex items-end gap-2.5">
                    <div className="bg-[#161826]/95 border-2 border-black p-2 text-[10px] font-mono text-white shadow-[2px_2px_0px_#000000] backdrop-blur-xs">
                      <div className="text-[#F2CA50] font-bold">2D Flame Engine</div>
                      <div className="text-slate-300">Live Academy World</div>
                    </div>
                  </div>

                  {/* Overlay Badge */}
                  <div className="absolute top-3 right-3 z-20">
                    <span className="font-pixel text-[9px] bg-[#89B4FA] text-black px-2 py-1 border-2 border-black font-bold shadow-[2px_2px_0px_#000000]">
                      LIVE GAMEPLAY
                    </span>
                  </div>
                </div>

                {/* Bottom Status Card */}
                <div className="mt-3 bg-[#0d0f18] border-2 border-black p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#F2CA50]" />
                    <span className="font-pixel text-[10px] text-white">7 SUBJECT REALMS</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#A6E3A1]">
                    LIVE SYNC
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
