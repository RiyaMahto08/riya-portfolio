import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface BaseProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
}

type ButtonAsButton = BaseProps &
  Omit<HTMLMotionProps<'button'>, keyof BaseProps | 'children'> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  Omit<HTMLMotionProps<'a'>, keyof BaseProps | 'children'> & {
    href: string;
    download?: string | boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#7655E8]/30 disabled:opacity-50 disabled:pointer-events-none select-none';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-[#7655E8] hover:bg-[#6543D7] text-white shadow-btn-violet hover:shadow-lg active:scale-[0.98]',
    secondary: 'bg-white text-[#17172B] border border-[#EAE8F0] hover:bg-[#F4F1FF] hover:border-[#7655E8]/40 shadow-soft active:scale-[0.98]',
    outline: 'border border-[#7655E8] text-[#7655E8] bg-transparent hover:bg-[#F4F1FF] active:scale-[0.98]',
    ghost: 'text-[#686879] hover:text-[#17172B] hover:bg-[#F4F1FF] active:scale-[0.98]',
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </>
  );

  if ('href' in props && props.href) {
    const { href, download, ...rest } = props as ButtonAsAnchor;
    return (
      <motion.a
        href={href}
        download={download}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...(props as HTMLMotionProps<'button'>)}
    >
      {content}
    </motion.button>
  );
};
