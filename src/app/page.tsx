import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { StorySection } from '@/components/sections/StorySection';
import { WorldArchipelagoSection } from '@/components/sections/WorldArchipelagoSection';
import { GameplayLoopSection } from '@/components/sections/GameplayLoopSection';
import { FeaturesGridSection } from '@/components/sections/FeaturesGridSection';
import { AiLearningSection } from '@/components/sections/AiLearningSection';
import { ScreenshotGallerySection } from '@/components/sections/ScreenshotGallerySection';
import { SocialGuildSection } from '@/components/sections/SocialGuildSection';
import { DownloadSection } from '@/components/sections/DownloadSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d0f18] text-slate-100 selection:bg-[#F2CA50] selection:text-black">
      {/* Top Sticky Navigation */}
      <Navbar />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. What is KnowledgeVerse? */}
      <StorySection />

      {/* 3. Explore the KnowledgeVerse (Floating Islands) */}
      <WorldArchipelagoSection />

      {/* 4. How Learning Works (5-Step Gameplay Loop) */}
      <GameplayLoopSection />

      {/* 5. Game Features & RPG Inventory */}
      <FeaturesGridSection />

      {/* 6. AI Learning (Gemini + ElevenLabs) */}
      <AiLearningSection />

      {/* 7. Gameplay Screenshots & Artwork Gallery */}
      <ScreenshotGallerySection />

      {/* 8. Social / Guild Experience */}
      <SocialGuildSection />

      {/* 9. Download Android APK */}
      <DownloadSection />

      {/* 10. Footer */}
      <Footer />
    </main>
  );
}
