import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'neutral';
  className?: string;
}

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  const variantStyles = {
    primary: 'bg-[#4A90E2]/10 text-[#4A90E2] border border-[#4A90E2]/20',
    secondary: 'bg-[#667eea]/10 text-[#667eea] border border-[#667eea]/20',
    success: 'bg-[#00C896]/10 text-[#00C896] border border-[#00C896]/20',
    warning: 'bg-[#E24A4A]/10 text-[#E24A4A] border border-[#E24A4A]/20',
    neutral: 'bg-[#F5F7FA] text-[#657786] border border-[#E1E8ED]',
  };
  
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
