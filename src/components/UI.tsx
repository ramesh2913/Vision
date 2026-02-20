import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-[#FF6B6B] text-white hover:bg-[#ff5252] shadow-lg active:scale-95',
      secondary: 'bg-[#4ECDC4] text-white hover:bg-[#45b7af] shadow-lg active:scale-95',
      outline: 'border-2 border-[#FF6B6B] text-[#FF6B6B] hover:bg-[#FF6B6B]/10',
      ghost: 'text-gray-600 hover:bg-gray-100',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm rounded-lg',
      md: 'px-6 py-3 text-base rounded-2xl font-bold',
      lg: 'px-8 py-4 text-lg rounded-3xl font-bold',
      xl: 'px-10 py-6 text-2xl rounded-[2rem] font-black tracking-tight',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

export const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn('bg-white rounded-[2rem] p-6 shadow-xl border-4 border-black/5', className)}>
    {children}
  </div>
);
