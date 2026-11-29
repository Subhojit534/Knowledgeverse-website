'use client';

import React, { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import {
  Brain,
  Volume2,
  Sparkles,
  Play,
  Pause,
  CheckCircle2,
} from 'lucide-react';

export const AiLearningSection: React.FC = () => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);

  const mockQuiz = {
    question: 'Why do planets in our solar system orbit in nearly circular elliptical planes?',
    options: [
      'Solar radiation pressure actively pushes planets into flat paths.',
      'Conservation of angular momentum flattened the spinning protoplanetary gas disk.',
      'Atmospheric friction in space pulls celestial bodies into circular tracks.',
      'Magnetic poles of the central Sun keep planetary orbits locked horizontally.',
    ],
    correctIndex: 1,
    explanation:
      'Correct! As the early solar nebula collapsed under gravity, conservation of angular momentum caused it to spin faster and flatten into a protoplanetary disk, establishing planar orbits.',
  };

  return (
    <section id="ai-learning" className="py-24 bg-[#0d0f18] relative border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Badge variant="purple" size="md" isPixel>
              DUAL AI ENGINE
            </Badge>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
            AI-POWERED <span className="text-[#CBA6F7]">LEARNING ENGINE</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
            KnowledgeVerse combines Google Gemini AI for contextual curriculum deconstruction with ElevenLabs
            for human-like narration.
          </p>
        </div>

        {/* Dual AI Integrations Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Card 1: Google Gemini */}
          <div className="bg-[#161826] border-4 border-black p-6 sm:p-8 shadow-[6px_6px_0px_#89B4FA] relative">
            <div className="flex items-center justify-between border-b-3 border-black pb-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#89B4FA] border-2 border-black shadow-[2px_2px_0px_#000000] text-black">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl text-white">Google Gemini</h3>
                  <div className="text-[11px] font-mono text-[#89B4FA]">
                    gemini-3.5-flash-lite • Dynamic Synthesis
                  </div>
                </div>
              </div>
              <Badge variant="blue" size="sm" isPixel>
                INTELLIGENCE
              </Badge>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              When a scholar interacts with any academy building, Gemini generates tailored conceptual lessons and adaptive quiz evaluations in sub-1.5 seconds.
            </p>

            <div className="space-y-2.5">
              <div className="bg-[#0f111a] border-2 border-black p-3 text-xs font-semibold text-slate-200 flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#89B4FA] shrink-0" />
                <span>
                  <strong>1-Minute Read Explanations:</strong> High-impact conceptual analogies tailored to player level.
                </span>
              </div>
              <div className="bg-[#0f111a] border-2 border-black p-3 text-xs font-semibold text-slate-200 flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#89B4FA] shrink-0" />
                <span>
                  <strong>4 Dynamic MCQs:</strong> Contextual multiple-choice challenges with instant feedback logic.
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: ElevenLabs */}
          <div className="bg-[#161826] border-4 border-black p-6 sm:p-8 shadow-[6px_6px_0px_#FAB387] relative">
            <div className="flex items-center justify-between border-b-3 border-black pb-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#FAB387] border-2 border-black shadow-[2px_2px_0px_#000000] text-black">
                  <Volume2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-black text-2xl text-white">ElevenLabs Audio</h3>
                  <div className="text-[11px] font-mono text-[#FAB387]">
                    eleven_multilingual_v2 • Studio Speech TTS
                  </div>
                </div>
              </div>
              <Badge variant="coral" size="sm" isPixel>
                VOICE SYNTHESIS
              </Badge>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              Immerse yourself with realistic vocal narration for intro letters, topic explanations, and quiz guidance, eliminating reading fatigue for auditory learners.
            </p>

            <div className="space-y-2.5">
              <div className="bg-[#0f111a] border-2 border-black p-3 text-xs font-semibold text-slate-200 flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-[#FAB387] shrink-0" />
                <span>
                  <strong>Cinematic Story Intro Letters:</strong> Personalized welcoming letters read in full character voice.
                </span>
              </div>
              <div className="bg-[#0f111a] border-2 border-black p-3 text-xs font-semibold text-slate-200 flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-[#FAB387] shrink-0" />
                <span>
                  <strong>Asynchronous Streaming:</strong> Audio streams in background without UI blocking or latency.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Interactive In-Game AI Interaction Simulator */}
        <div className="bg-[#181a2b] border-4 border-black p-6 sm:p-8 shadow-[8px_8px_0px_#F2CA50] relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-3 border-black pb-4 mb-6 gap-3">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 bg-[#A6E3A1] border border-black inline-block animate-pulse" />
              <h3 className="font-display font-black text-xl text-white uppercase tracking-wider">
                Live AI Building Interaction Simulator
              </h3>
            </div>
            <span className="font-pixel text-[10px] bg-[#0d0f18] text-[#F2CA50] border-2 border-black px-2.5 py-1">
              BUILDING: ASTRONOMY TOWER
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: AI Generated Topic Explanation & Audio Player */}
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-[#0f111a] border-3 border-black p-5 shadow-[3px_3px_0px_#000000]">
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-[#89B4FA] font-mono">
                    ✦ GEMINI AI LESSON
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">Response time: 1.2s</span>
                </div>
                <h4 className="font-display font-black text-lg text-white mb-2">
                  Orbital Mechanics & Protoplanetary Disks
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                  &ldquo;Think of a spinning pizza dough tossed by a chef. As gravity draws matter together in space, the cloud spins faster (just like a figure skater pulling in their arms), flattening random chaos into a tidy spinning plate where planets are born.&rdquo;
                </p>

                {/* ElevenLabs Mock Voice Player Bar */}
                <div className="bg-[#161826] border-2 border-black p-3 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                    className="p-2 bg-[#F2CA50] hover:bg-[#ffe37d] border-2 border-black shadow-[2px_2px_0px_#000000] text-black cursor-pointer active:translate-x-0.5 active:translate-y-0.5"
                    aria-label={isPlayingAudio ? 'Pause Narration' : 'Play Narration'}
                  >
                    {isPlayingAudio ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 fill-black" />
                    )}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                      <span className="text-[#FAB387] font-bold">
                        {isPlayingAudio ? 'Playing ElevenLabs Audio...' : 'Audio Narration Available'}
                      </span>
                      <span>0:42</span>
                    </div>
                    {/* Simulated Waveform */}
                    <div className="flex items-center gap-1 h-3">
                      {[40, 70, 90, 60, 80, 100, 50, 75, 85, 45, 95, 65, 35, 80, 90, 70].map(
                        (h, i) => (
                          <div
                            key={i}
                            className={`w-1 transition-all duration-200 ${
                              isPlayingAudio ? 'bg-[#FAB387]' : 'bg-slate-700'
                            }`}
                            style={{ height: isPlayingAudio ? `${(h * ((i % 3) + 1)) / 3}%` : `${h / 2}%` }}
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: AI-Generated Adaptive Quiz */}
            <div className="lg:col-span-6 bg-[#0f111a] border-3 border-black p-5 shadow-[3px_3px_0px_#000000] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-[#F2CA50] font-mono">
                    ✦ AI ADAPTIVE QUIZ (1 of 4)
                  </span>
                  <span className="text-[10px] font-pixel text-[#A6E3A1]">+100 FOCUS XP</span>
                </div>

                <p className="font-display font-bold text-sm text-white mb-4 leading-snug">
                  {mockQuiz.question}
                </p>

                <div className="space-y-2 mb-4">
                  {mockQuiz.options.map((option, idx) => {
                    const isSelected = selectedQuizOption === idx;
                    const isCorrect = idx === mockQuiz.correctIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedQuizOption(idx)}
                        className={`w-full text-left p-3 text-xs font-medium border-2 transition-all cursor-pointer flex items-start gap-2.5 ${
                          isSelected
                            ? isCorrect
                              ? 'bg-[#192b20] border-[#A6E3A1] text-[#A6E3A1] shadow-[2px_2px_0px_#A6E3A1]'
                              : 'bg-[#2b1919] border-[#F38BA8] text-[#F38BA8] shadow-[2px_2px_0px_#F38BA8]'
                            : 'bg-[#161826] border-black text-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <span className="font-pixel text-[10px] px-1.5 py-0.5 border border-black bg-[#0d0f18] text-white">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="leading-snug">{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedQuizOption !== null && (
                <div className="bg-[#161826] border-2 border-black p-3 text-xs">
                  {selectedQuizOption === mockQuiz.correctIndex ? (
                    <div className="text-[#A6E3A1] font-semibold flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{mockQuiz.explanation}</span>
                    </div>
                  ) : (
                    <div className="text-[#F38BA8] font-semibold">
                      Incorrect attempt. Hint: Think of spinning velocity and momentum! Try again.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
