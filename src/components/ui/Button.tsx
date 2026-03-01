import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    const variants = {
      primary: 'bg-emerald-950 text-white hover:bg-emerald-900 border border-emerald-950 hover:border-emerald-800 shadow-[0_0_15px_rgba(11,61,46,0.5)] hover:shadow-[0_0_25px_rgba(11,61,46,0.8)]',
      secondary: 'bg-gold-500 text-richblack hover:bg-gold-400 border border-gold-500 hover:border-gold-400 shadow-[0_0_15px_rgba(198,160,82,0.3)] hover:shadow-[0_0_25px_rgba(198,160,82,0.6)] font-semibold',
      outline: 'bg-transparent text-white border border-white/30 hover:bg-white hover:text-richblack hover:border-white',
      ghost: 'bg-transparent text-white hover:bg-white/10',
    };

    const sizes = {
      sm: 'px-4 py-2 text-xs tracking-widest uppercase',
      md: 'px-8 py-3 text-sm tracking-widest uppercase',
      lg: 'px-10 py-4 text-base tracking-widest uppercase',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-none transition-all duration-500 font-sans tracking-wide',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
