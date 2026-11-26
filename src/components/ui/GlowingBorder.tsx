import React from 'react';

interface GlowingBorderProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'purple' | 'blue' | 'multi';
}

export const GlowingBorder: React.FC<GlowingBorderProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`p-[1px] rounded-2xl bg-gradient-to-br from-[#7655E8]/20 via-[#EAE8F0] to-[#5799EF]/20 shadow-card hover:shadow-card-hover transition-all duration-300 ${className}`}>
      <div className="rounded-[15px] bg-white overflow-hidden h-full w-full">
        {children}
      </div>
    </div>
  );
};
