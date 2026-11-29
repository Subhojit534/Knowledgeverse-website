'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, Sparkles } from 'lucide-react';
import { GalleryItem } from '@/config/site';

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-w-4xl w-full bg-[#161826] border-4 border-black shadow-[8px_8px_0px_#F2CA50] p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between border-b-3 border-black pb-4 mb-4">
          <div className="flex items-center gap-2">
            <span
              className="font-pixel text-xs px-2.5 py-1 border-2 border-black font-bold uppercase"
              style={{ backgroundColor: item.badgeColor, color: '#000000' }}
            >
              {item.badge}
            </span>
            <h3 className="font-display font-black text-xl text-white tracking-wide">
              {item.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 bg-[#F38BA8] hover:bg-[#ff9bb4] border-2 border-black shadow-[2px_2px_0px_#000000] text-black font-bold transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Frame */}
        <div className="relative w-full h-72 sm:h-96 md:h-[450px] bg-[#0d0f18] border-3 border-black flex items-center justify-center overflow-hidden mb-4">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-contain p-2"
            sizes="(max-width: 768px) 100vw, 800px"
          />
        </div>

        {/* Description & Metadata */}
        <div className="bg-[#0f111a] border-2 border-black p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-slate-300 text-sm font-medium leading-relaxed">
            {item.description}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <Sparkles className="w-4 h-4 text-[#F2CA50]" />
            <span className="font-pixel text-[10px] text-[#F2CA50]">KNOWLEDGEVERSE ASSET</span>
          </div>
        </div>
      </div>
    </div>
  );
};
