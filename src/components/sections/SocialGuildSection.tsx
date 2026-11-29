'use client';

import React from 'react';
import { SOCIAL_STATS } from '@/config/site';
import { Badge } from '@/components/ui/Badge';
import { Users, MessageSquare, Shield, Send } from 'lucide-react';

const mockGuildMembers = [
  { name: 'Elena Vance', title: 'Grand Sorceress', role: 'Guildmaster', level: 18, xp: 14200, online: true, color: '#DEB7FF' },
  { name: 'Marcus Brody', title: 'Astral Scholar', role: 'Arcanist', level: 15, xp: 11800, online: true, color: '#89DCEB' },
  { name: 'Aria Thorne', title: 'Code Alchemist', role: 'Novice', level: 12, xp: 8900, online: false, color: '#A6E3A1' },
];

const mockChatMessages = [
  { sender: 'Elena Vance', role: 'Guildmaster', text: 'Math House quiz speed run in 10 mins! Who has the wand equipped?', time: '14:22' },
  { sender: 'Marcus Brody', role: 'Arcanist', text: 'I am in! Just finished the Astronomy Tower gravity lesson.', time: '14:23' },
  { sender: 'Aria Thorne', role: 'Novice', text: 'Level 3 Coding Tower unlocked! Focus XP multiplier is wild.', time: '14:25' },
];

export const SocialGuildSection: React.FC = () => {
  return (
    <section id="guilds" className="py-24 bg-[#0d0f18] relative border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Badge variant="coral" size="md" isPixel>
              ORDER OF ARCANISTS
            </Badge>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
            SOCIAL & <span className="text-[#FAB387]">GUILD EXPERIENCE</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
            Collaborative learning in shared guild halls. Track streaks, climb weekly orders, and
            discuss subject challenges with fellow scholars.
          </p>
        </div>

        {/* 4 Feature Stats Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {SOCIAL_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#161826] border-3 border-black p-4 shadow-[4px_4px_0px_#000000] hover:shadow-[5px_5px_0px_#FAB387] transition-all hover:-translate-y-0.5"
            >
              <div className="text-xs font-mono text-[#F2CA50] uppercase tracking-wider mb-1 font-bold">
                {stat.label}
              </div>
              <div className="font-display font-black text-lg text-white mb-1.5">
                {stat.value}
              </div>
              <p className="text-slate-400 text-xs leading-relaxed font-medium">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Live Guild Hall Preview Window */}
        <div className="bg-[#181a2b] border-4 border-black p-6 sm:p-8 shadow-[8px_8px_0px_#FAB387] relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-3 border-black pb-4 mb-6 gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#FAB387] border-2 border-black shadow-[2px_2px_0px_#000000] text-black">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-black text-xl text-white uppercase tracking-wider">
                  Order of Arcanists — Guild Hall
                </h3>
                <div className="text-[11px] font-mono text-slate-300">
                  Weekly Guild Goal: <span className="text-[#A6E3A1] font-bold">34,900 / 50,000 Focus XP</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#A6E3A1] inline-block border border-black animate-pulse" />
              <span className="font-pixel text-[10px] text-[#A6E3A1]">REALTIME SYNC</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Guild Roster */}
            <div className="lg:col-span-5 bg-[#0f111a] border-3 border-black p-4 shadow-[3px_3px_0px_#000000]">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                <span className="font-pixel text-[10px] text-[#FAB387] uppercase">
                  ACTIVE ARCANISTS (3 ONLINE)
                </span>
                <Users className="w-4 h-4 text-slate-400" />
              </div>

              <div className="space-y-2.5">
                {mockGuildMembers.map((member) => (
                  <div
                    key={member.name}
                    className="bg-[#161826] border-2 border-black p-2.5 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 border border-black flex items-center justify-center font-bold text-black text-xs font-mono"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white font-display">
                          {member.name}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {member.title} • Lvl {member.level}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-mono font-bold text-[#F2CA50]">
                        {member.xp} XP
                      </div>
                      <div className="text-[9px] text-[#A6E3A1] font-mono">
                        {member.online ? '● Online' : '○ Idle'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Guild Chat Feed */}
            <div className="lg:col-span-7 bg-[#0f111a] border-3 border-black p-4 shadow-[3px_3px_0px_#000000] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                  <span className="font-pixel text-[10px] text-[#89B4FA] uppercase">
                    GUILD BROADCAST CHANNEL
                  </span>
                  <MessageSquare className="w-4 h-4 text-slate-400" />
                </div>

                <div className="space-y-3 mb-4">
                  {mockChatMessages.map((msg, i) => (
                    <div key={i} className="bg-[#161826] border border-black p-2.5">
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className="text-[#FAB387] font-bold">
                          {msg.sender} <span className="text-slate-500 font-normal">[{msg.role}]</span>
                        </span>
                        <span className="text-slate-500">{msg.time}</span>
                      </div>
                      <p className="text-slate-200 text-xs">{msg.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Input Placeholder */}
              <div className="bg-[#161826] border-2 border-black p-2 flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  placeholder="In-game Guild Chat synced with game client..."
                  className="bg-transparent text-xs text-slate-400 placeholder:text-slate-500 w-full outline-none font-mono"
                />
                <button
                  disabled
                  className="p-1.5 bg-[#FAB387] border border-black text-black opacity-70"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
