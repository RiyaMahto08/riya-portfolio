import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'purple' | 'blue' | 'cyan' | 'neutral';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'purple',
  className = '',
}) => {
  const variantStyles = {
    purple: 'bg-[#F4F1FF] text-[#7655E8] border-[#E2DBFA]',
    blue: 'bg-[#EFF6FF] text-[#2563EB] border-[#DBEAFE]',
    cyan: 'bg-[#ECFEFF] text-[#0891B2] border-[#CFFAFE]',
    neutral: 'bg-[#F4F4F7] text-[#4E4E61] border-[#EAE8F0]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border font-mono tracking-wide transition-colors ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
