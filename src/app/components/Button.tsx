import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'success' | 'warning';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick,
  disabled = false 
}: ButtonProps) {
  const baseStyles = 'rounded-lg font-semibold transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'bg-[#4A90E2] text-white hover:bg-[#357ABD] shadow-md',
    secondary: 'bg-[#667eea] text-white hover:bg-[#5568d3] shadow-md',
    outline: 'border-2 border-[#4A90E2] text-[#4A90E2] hover:bg-[#4A90E2]/5',
    success: 'bg-[#00C896] text-white hover:bg-[#00b386] shadow-md',
    warning: 'bg-[#E24A4A] text-white hover:bg-[#d43838] shadow-md',
  };
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3.5 text-lg',
  };
  
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
