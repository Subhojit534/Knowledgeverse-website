'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Download, Menu, X, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#0d0f18]/95 backdrop-blur-md border-b-3 border-black py-2.5 shadow-[0_4px_0_#000000]'
          : 'bg-[#0d0f18]/80 backdrop-blur-sm border-b-2 border-slate-900 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="#hero"
          onClick={(e) => handleScrollTo(e, '#hero')}
          className="flex items-center gap-3 group select-none"
        >
          <div className="relative w-10 h-10 bg-[#F2CA50] border-2 border-black shadow-[2px_2px_0px_#000000] p-1 flex items-center justify-center transition-transform group-hover:-rotate-3">
            <Image
              src="/images/logo.png"
              alt="KnowledgeVerse Logo"
              width={32}
              height={32}
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-xl tracking-wider text-white group-hover:text-[#F2CA50] transition-colors">
                KNOWLEDGEVERSE
              </span>
              <Badge variant="gold" size="sm" isPixel>
                RPG
              </Badge>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#89B4FA] uppercase">
              AI Academy RPG
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-black hover:bg-[#F2CA50] hover:border-2 hover:border-black hover:shadow-[2px_2px_0px_#000000] border-2 border-transparent transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#download"
            onClick={(e) => handleScrollTo(e, '#download')}
          >
            <Button variant="gold" size="sm">
              <Download className="w-4 h-4" />
              <span>GET APK</span>
            </Button>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          className="lg:hidden p-2 bg-[#161826] border-2 border-black shadow-[2px_2px_0px_#F2CA50] text-white active:translate-x-0.5 active:translate-y-0.5"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#161826] border-b-4 border-black px-4 pt-4 pb-6 shadow-[0_8px_0_#000000] animate-slide-down">
          <div className="flex flex-col gap-2 mb-5">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-slate-100 bg-[#0f111a] border-2 border-black shadow-[3px_3px_0px_#000000] hover:bg-[#F2CA50] hover:text-black transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
                <Sparkles className="w-3.5 h-3.5 text-[#F2CA50]" />
              </a>
            ))}
          </div>

          <a
            href="#download"
            onClick={(e) => handleScrollTo(e, '#download')}
            className="block"
          >
            <Button variant="gold" size="md" className="w-full">
              <Download className="w-4 h-4" />
              <span>DOWNLOAD APK ({SITE_CONFIG.version})</span>
            </Button>
          </a>
        </div>
      )}
    </header>
  );
};
