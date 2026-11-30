import React from 'react';

interface ChaiQLogoProps {
  markOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-9 h-9', textClass: 'text-lg' },
  md: { box: 'w-11 h-11', textClass: 'text-xl' },
  lg: { box: 'w-16 h-16', textClass: 'text-2xl' },
};

export const ChaiQLogo: React.FC<ChaiQLogoProps> = ({
  markOnly = false,
  size = 'md',
  tone = 'dark',
  className = '',
}) => {
  const { box, textClass } = SIZE_MAP[size];

  return (
    <span className={`inline-flex items-center gap-2 shrink-0 select-none ${className}`}>
      {/* Exact unaltered brand logo asset; mix-blend-multiply removes white box on light canvases */}
      <span className={`relative inline-flex items-center justify-center overflow-hidden ${box}`}>
        <img
          src="/assets/aistudio/image_0d6252bf.png"
          alt="chaiQ logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain scale-125 mix-blend-multiply"
        />
      </span>

      {!markOnly && (
        <span
          className={`font-sans font-bold tracking-tight leading-none whitespace-nowrap ${textClass} ${
            tone === 'light' ? 'text-white' : 'text-[#0B1712]'
          }`}
        >
          chai<span className={tone === 'light' ? 'text-[#84CC16]' : 'text-[#15803D]'}>Q</span>
        </span>
      )}
    </span>
  );
};
