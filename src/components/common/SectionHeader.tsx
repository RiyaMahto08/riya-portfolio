import React from 'react';
import { Badge } from '../ui/Badge';

interface SectionHeaderProps {
  badgeText?: string;
  badgeVariant?: 'purple' | 'blue' | 'cyan' | 'neutral';
  title: string;
  highlightedText?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badgeText,
  badgeVariant = 'purple',
  title,
  highlightedText,
  subtitle,
  align = 'center',
  className = '',
}) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'} ${className}`}>
      {badgeText && (
        <div className="mb-3">
          <Badge variant={badgeVariant}>{badgeText}</Badge>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17172B] mb-4">
        {title}{' '}
        {highlightedText && (
          <span className="text-gradient">
            {highlightedText}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="text-[#686879] text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
