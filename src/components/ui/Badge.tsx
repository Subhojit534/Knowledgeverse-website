import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'blue' | 'purple' | 'green' | 'coral' | 'cyan' | 'dark' | 'outline';
  isPixel?: boolean;
  className?: string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gold',
  isPixel = false,
  className = '',
  size = 'md',
}) => {
  const variantStyles = {
    gold: 'bg-[#F2CA50] text-black border-black shadow-[2px_2px_0px_#000000]',
    blue: 'bg-[#89B4FA] text-black border-black shadow-[2px_2px_0px_#000000]',
    purple: 'bg-[#CBA6F7] text-black border-black shadow-[2px_2px_0px_#000000]',
    green: 'bg-[#A6E3A1] text-black border-black shadow-[2px_2px_0px_#000000]',
    coral: 'bg-[#FAB387] text-black border-black shadow-[2px_2px_0px_#000000]',
    cyan: 'bg-[#89DCEB] text-black border-black shadow-[2px_2px_0px_#000000]',
    dark: 'bg-[#181a27] text-white border-[#313244] shadow-[2px_2px_0px_#000000]',
    outline: 'bg-transparent text-slate-200 border-slate-400 shadow-[2px_2px_0px_#000000]',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px] font-bold border',
    md: 'px-3 py-1 text-xs font-extrabold border-2',
  };

  const fontStyle = isPixel ? 'font-pixel tracking-wider text-[10px]' : 'font-display uppercase tracking-wider';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-none select-none ${variantStyles[variant]} ${sizeStyles[size]} ${fontStyle} ${className}`}
    >
      {children}
    </span>
  );
};
