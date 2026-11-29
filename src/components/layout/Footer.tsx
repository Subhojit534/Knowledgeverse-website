import React from 'react';
import Image from 'next/image';
import { MessageSquare, Download, Sparkles, Shield } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { Badge } from '@/components/ui/Badge';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#090a10] border-t-4 border-black relative overflow-hidden">
      {/* Decorative top yellow accent stripe */}
      <div className="h-2 bg-[#F2CA50] border-b-2 border-black" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Lore */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#F2CA50] border-2 border-black shadow-[2px_2px_0px_#000000] p-1 flex items-center justify-center">
                <Image
                  src="/images/logo.png"
                  alt="KnowledgeVerse"
                  width={28}
                  height={28}
                  className="object-contain"
                />
              </div>
              <span className="font-display font-black text-xl text-white tracking-wider">
                KNOWLEDGEVERSE
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              An AI-powered gamified education platform. Explore floating archipelago realms,
              conquer interactive subject academies, and level up your world with Google Gemini &
              ElevenLabs.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <Badge variant="gold" size="sm" isPixel>
                2D FLAME ENGINE
              </Badge>
              <Badge variant="blue" size="sm" isPixel>
                GEMINI AI
              </Badge>
              <Badge variant="purple" size="sm" isPixel>
                ELEVENLABS
              </Badge>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-display font-black text-sm uppercase tracking-wider text-[#F2CA50] flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>World Map & Navigation</span>
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a
                  href="#about"
                  className="text-slate-300 hover:text-[#F2CA50] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#89B4FA]">▶</span> What is KnowledgeVerse?
                </a>
              </li>
              <li>
                <a
                  href="#world"
                  className="text-slate-300 hover:text-[#F2CA50] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#89B4FA]">▶</span> Floating Islands (7 Realms)
                </a>
              </li>
              <li>
                <a
                  href="#gameplay"
                  className="text-slate-300 hover:text-[#F2CA50] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#89B4FA]">▶</span> How Learning Works (Loop)
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="text-slate-300 hover:text-[#F2CA50] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#89B4FA]">▶</span> Game Engine & Features
                </a>
              </li>
              <li>
                <a
                  href="#ai-learning"
                  className="text-slate-300 hover:text-[#F2CA50] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#89B4FA]">▶</span> AI Engine & Audio
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Community & Open Source */}
          <div className="space-y-3">
            <h4 className="font-display font-black text-sm uppercase tracking-wider text-[#89B4FA] flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Community & Guilds</span>
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-[#161826] border-2 border-black shadow-[2px_2px_0px_#000000] hover:border-[#F2CA50] hover:text-[#F2CA50] text-slate-200 text-xs font-bold flex items-center gap-2 transition-all"
              >
                <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <span>GitHub Repository</span>
              </a>

              <a
                href={SITE_CONFIG.discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-[#161826] border-2 border-black shadow-[2px_2px_0px_#000000] hover:border-[#89B4FA] hover:text-[#89B4FA] text-slate-200 text-xs font-bold flex items-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4 text-[#89B4FA]" />
                <span>Scholar Discord Guild</span>
              </a>
            </div>
          </div>

          {/* Col 4: APK Distribution Card */}
          <div className="space-y-3">
            <h4 className="font-display font-black text-sm uppercase tracking-wider text-[#A6E3A1] flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span>Android Distribution</span>
            </h4>
            <div className="bg-[#161826] border-2 border-black shadow-[3px_3px_0px_#A6E3A1] p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400">Target</span>
                <span className="text-white font-bold">{SITE_CONFIG.minAndroid}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400">Package Size</span>
                <span className="text-[#F2CA50] font-bold">{SITE_CONFIG.apkSize}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono border-t border-slate-800 pt-1.5">
                <span className="text-slate-400">Build Stage</span>
                <span className="text-[#A6E3A1] font-bold">{SITE_CONFIG.version}</span>
              </div>
              <a
                href="#download"
                className="block text-center mt-2 py-1.5 bg-[#A6E3A1] text-black font-extrabold text-xs uppercase border border-black hover:bg-[#bef5b9] transition-colors"
              >
                Go to Download
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="border-t-2 border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} KnowledgeVerse. Open-source educational game under MIT License.</span>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted for scholars who explore</span>
            <Sparkles className="w-3.5 h-3.5 text-[#F2CA50]" />
          </div>
        </div>
      </div>
    </footer>
  );
};
