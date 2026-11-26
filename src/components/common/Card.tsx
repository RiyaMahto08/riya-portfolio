import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  ...props
}) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -3, transition: { duration: 0.2 } } : undefined}
      className={`bg-white border border-[#EAE8F0] rounded-2xl p-6 shadow-card ${hoverEffect ? 'hover:shadow-card-hover hover:border-[#D6D0F2]' : ''} transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
