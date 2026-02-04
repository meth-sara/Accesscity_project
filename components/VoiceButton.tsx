
import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';

interface VoiceButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'primary' | 'hazard' | 'outline' | 'ghost';
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({ label, variant = 'primary', className, onClick, ...props }) => {
  const { speak } = useAccessibility();

  const handleFocus = () => {
    speak(label);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    speak(`${label} clicked`);
    if (onClick) onClick(e);
  };

  const variantStyles = {
    primary: 'bg-[#3b82f6] text-white',
    hazard: 'bg-[#fbbf24] text-black font-bold',
    outline: 'border-4 border-[#3b82f6] text-white',
    ghost: 'text-white'
  };

  return (
    <button
      {...props}
      onFocus={handleFocus}
      onClick={handleClick}
      aria-label={label}
      className={`px-6 py-4 rounded-xl text-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${variantStyles[variant]} ${className}`}
    >
      {props.children || label}
    </button>
  );
};
