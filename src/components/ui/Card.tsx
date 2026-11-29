import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'dark' | 'light' | 'gold' | 'blue' | 'purple' | 'green';
  shadowColor?: 'black' | 'gold' | 'blue' | 'purple' | 'green' | 'coral';
  shadowSize?: 'sm' | 'md' | 'lg';
  tilt?: 'none' | 'left' | 'right' | 'subtle-left' | 'subtle-right';
  hoverEffect?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'dark',
  shadowColor = 'black',
  shadowSize = 'md',
  tilt = 'none',
  hoverEffect = true,
  className = '',
}) => {
  const bgStyles = {
    dark: 'bg-[#161826] text-slate-100 border-[#000000]',
    light: 'bg-[#fffdfa] text-slate-900 border-[#000000]',
    gold: 'bg-[#2a2618] text-[#F2CA50] border-[#F2CA50]',
    blue: 'bg-[#182338] text-[#89B4FA] border-[#89B4FA]',
    purple: 'bg-[#251d38] text-[#CBA6F7] border-[#CBA6F7]',
    green: 'bg-[#192b20] text-[#A6E3A1] border-[#A6E3A1]',
  };

  const shadowColorMap = {
    black: '#000000',
    gold: '#F2CA50',
    blue: '#89B4FA',
    purple: '#CBA6F7',
    green: '#A6E3A1',
    coral: '#FAB387',
  };

  const shadowStyles = {
    sm: `shadow-[3px_3px_0px_${shadowColorMap[shadowColor]}]`,
    md: `shadow-[5px_5px_0px_${shadowColorMap[shadowColor]}]`,
    lg: `shadow-[8px_8px_0px_${shadowColorMap[shadowColor]}]`,
  };

  const tiltStyles = {
    none: '',
    left: '-rotate-1',
    right: 'rotate-1',
    'subtle-left': '-rotate-0.5',
    'subtle-right': 'rotate-0.5',
  };

  const hoverClass = hoverEffect
    ? 'transition-transform duration-150 hover:-translate-y-1 hover:rotate-0'
    : '';

  return (
    <div
      className={`border-3 rounded-none relative ${bgStyles[variant]} ${shadowStyles[shadowSize]} ${tiltStyles[tilt]} ${hoverClass} ${className}`}
    >
      {children}
    </div>
  );
};
