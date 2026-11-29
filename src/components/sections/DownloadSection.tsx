'use client';

import React, { useState } from 'react';
import { SITE_CONFIG } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  Download,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Bell,
} from 'lucide-react';

export const DownloadSection: React.FC = () => {
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySuccess, setNotifySuccess] = useState(false);

  const hasDownloadUrl = Boolean(
    SITE_CONFIG.apkDownloadUrl && SITE_CONFIG.apkDownloadUrl.trim().length > 0
  );

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (notifyEmail.trim()) {
      setNotifySuccess(true);
      setNotifyEmail('');
    }
  };

  const steps = [
    {
      step: '01',
      title: 'DOWNLOAD APK',
      desc: `Download the ${SITE_CONFIG.version} package (~${SITE_CONFIG.apkSize}) onto your Android device.`,
    },
    {
      step: '02',
      title: 'ALLOW INSTALL',
      desc: 'If prompted by Android, enable "Install from Unknown Sources" in browser settings.',
    },
    {
      step: '03',
      title: 'ENTER WORLD',
      desc: 'Launch KnowledgeVerse, choose your scholar avatar, and begin exploring the floating realms.',
    },
  ];

  return (
    <section
      id="download"
      className="py-24 bg-[#0a0b12] relative border-b-4 border-black bg-rpg-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Container */}
        <div className="max-w-4xl mx-auto bg-[#161826] border-4 border-black p-8 sm:p-12 shadow-[10px_10px_0px_#F2CA50] text-center relative">
          {/* Header Badge */}
          <div className="inline-flex items-center gap-2 mb-4">
            <Badge variant="gold" size="md" isPixel className="animate-pulse">
              ★ OFFICIAL ANDROID BUILD
            </Badge>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
            READY TO ENTER THE <span className="text-[#F2CA50]">KNOWLEDGEVERSE?</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto mb-8">
            Experience the full gamified AI learning adventure. Explore floating islands, level up
            academic buildings, and study with voice-assisted RPG gameplay.
          </p>

          {/* APK Version & Specification Matrix */}
          <div className="bg-[#0f111a] border-3 border-black p-4 max-w-xl mx-auto mb-8 grid grid-cols-3 gap-2 text-center shadow-[3px_3px_0px_#000000]">
            <div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Platform</div>
              <div className="font-display font-black text-sm text-white">Android</div>
            </div>
            <div className="border-x-2 border-slate-800">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Version</div>
              <div className="font-display font-black text-sm text-[#F2CA50]">
                {SITE_CONFIG.version}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">File Size</div>
              <div className="font-display font-black text-sm text-[#A6E3A1]">
                {SITE_CONFIG.apkSize}
              </div>
            </div>
          </div>

          {/* Primary Action State (Configurable via NEXT_PUBLIC_APK_DOWNLOAD_URL) */}
          <div className="flex flex-col items-center justify-center gap-4 mb-10">
            {hasDownloadUrl ? (
              <a
                href={SITE_CONFIG.apkDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button variant="gold" size="xl" className="w-full sm:w-auto">
                  <Download className="w-6 h-6" />
                  <span>DOWNLOAD APK ({SITE_CONFIG.version})</span>
                </Button>
              </a>
            ) : (
              <div className="w-full max-w-md space-y-4">
                <div className="bg-[#181a27] border-3 border-black p-4 shadow-[4px_4px_0px_#F2CA50]">
                  <div className="flex items-center justify-center gap-2 text-sm font-bold font-display uppercase tracking-wider text-[#F2CA50] mb-1">
                    <Sparkles className="w-4 h-4" />
                    <span>APK DOWNLOAD COMING SOON</span>
                  </div>
                  <p className="text-slate-300 text-xs font-medium">
                    The standalone Android build is in active pre-release compilation. Get notified the second the APK goes live.
                  </p>
                </div>

                {/* Notification Form */}
                <form
                  onSubmit={handleNotifySubmit}
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    placeholder="scholar@academy.edu"
                    className="flex-1 px-4 py-2.5 bg-[#0f111a] border-2 border-black text-white text-xs font-mono placeholder:text-slate-500 outline-none focus:border-[#F2CA50]"
                  />
                  <Button variant="gold" size="sm" type="submit">
                    <Bell className="w-3.5 h-3.5" />
                    <span>NOTIFY ME</span>
                  </Button>
                </form>

                {notifySuccess && (
                  <div className="p-2.5 bg-[#192b20] border-2 border-black text-[#A6E3A1] text-xs font-bold flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>You are registered for early APK notifications!</span>
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <ShieldCheck className="w-4 h-4 text-[#A6E3A1]" />
              <span>Requires {SITE_CONFIG.minAndroid} • Free & Open-Source</span>
            </div>
          </div>

          {/* 3 Step Installation Flow */}
          <div className="border-t-3 border-black pt-8">
            <span className="font-pixel text-[11px] text-[#89B4FA] uppercase tracking-wider block mb-6">
              QUICK 3-STEP INSTALLATION GUIDE
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              {steps.map((s) => (
                <div
                  key={s.step}
                  className="bg-[#0f111a] border-2 border-black p-4 shadow-[3px_3px_0px_#000000]"
                >
                  <div className="flex items-center gap-2 font-pixel text-xs text-[#F2CA50] mb-1.5">
                    <span>STEP {s.step}</span>
                  </div>
                  <h4 className="font-display font-black text-sm text-white mb-1">
                    {s.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-medium">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
