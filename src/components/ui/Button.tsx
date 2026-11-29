'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'gold' | 'purple' | 'blue' | 'green' | 'coral' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isPixel?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'gold',
  size = 'md',
  isPixel = false,
  className = '',
  children,
  ...props
}) => {
  const variantStyles = {
    gold: 'bg-[#F2CA50] text-black hover:bg-[#ffe072] border-black shadow-[4px_4px_0px_#000000]',
    purple: 'bg-[#CBA6F7] text-black hover:bg-[#ddbfff] border-black shadow-[4px_4px_0px_#000000]',
    blue: 'bg-[#89B4FA] text-black hover:bg-[#a6c8ff] border-black shadow-[4px_4px_0px_#000000]',
    green: 'bg-[#A6E3A1] text-black hover:bg-[#bcf0b8] border-black shadow-[4px_4px_0px_#000000]',
    coral: 'bg-[#FAB387] text-black hover:bg-[#ffc6a2] border-black shadow-[4px_4px_0px_#000000]',
    dark: 'bg-[#181a27] text-white hover:bg-[#222538] border-black shadow-[4px_4px_0px_#F2CA50]',
    white: 'bg-white text-black hover:bg-slate-100 border-black shadow-[4px_4px_0px_#000000]',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs font-bold border-2',
    md: 'px-5 py-2.5 text-sm font-bold border-3',
    lg: 'px-7 py-3.5 text-base font-extrabold border-3',
    xl: 'px-9 py-4 text-lg font-black border-4',
  };

  const fontStyle = isPixel ? 'font-pixel tracking-wider' : 'font-display uppercase tracking-wide';

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-none transition-all duration-100 cursor-pointer select-none active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${fontStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
