'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GALLERY_ITEMS, GalleryItem } from '@/config/site';
import { Badge } from '@/components/ui/Badge';
import { LightboxModal } from '@/components/ui/LightboxModal';
import { Maximize2 } from 'lucide-react';

export const ScreenshotGallerySection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'islands' | 'buildings' | 'items'>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="py-24 bg-[#0a0b12] relative border-b-4 border-black bg-rpg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Badge variant="green" size="md" isPixel>
              VISUAL SHOWCASE
            </Badge>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
            GAME ARTWORK & <span className="text-[#A6E3A1]">ACADEMY REALMS</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed">
            Pixel-art assets, floating island vistas, and 16-bit RPG citadel architecture from the live game.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2.5 mb-12 flex-wrap">
          {(
            [
              { id: 'all', label: 'ALL ARTWORK' },
              { id: 'islands', label: 'FLOATING REALMS' },
              { id: 'buildings', label: 'ACADEMY CITADELS' },
              { id: 'items', label: 'RPG ARTIFACTS' },
            ] as const
          ).map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-3 border-black cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#A6E3A1] text-black shadow-[4px_4px_0px_#000000] -translate-y-0.5 font-black'
                    : 'bg-[#161826] text-slate-300 hover:text-white shadow-[2px_2px_0px_#000000]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => {
            const rotationClass =
              index % 3 === 0
                ? '-rotate-1 hover:rotate-0'
                : index % 3 === 1
                ? 'rotate-1 hover:rotate-0'
                : 'hover:rotate-0';

            return (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={`bg-[#161826] border-4 border-black p-4 shadow-[6px_6px_0px_#000000] transition-all duration-200 cursor-pointer group hover:-translate-y-1 hover:shadow-[8px_8px_0px_${item.badgeColor}] ${rotationClass}`}
              >
                {/* Header inside frame */}
                <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
                  <span
                    className="font-pixel text-[9px] px-2 py-0.5 border border-black font-black uppercase"
                    style={{ backgroundColor: item.badgeColor, color: '#000000' }}
                  >
                    {item.badge}
                  </span>
                  <div className="p-1 bg-[#0d0f18] border border-black text-slate-400 group-hover:text-white">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Media frame */}
                <div className="relative w-full h-56 bg-[#0d0f18] border-3 border-black overflow-hidden mb-3">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Info Card */}
                <div>
                  <h3 className="font-display font-black text-lg text-white group-hover:text-[#F2CA50] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-xs mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      <LightboxModal item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
};
