import React from 'react';

interface ChaiQLogoProps {
  markOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark';
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'w-8 h-8 sm:w-9 sm:h-9', textClass: 'text-lg' },
  md: { box: 'w-10 h-10 sm:w-11 sm:h-11', textClass: 'text-xl' },
  lg: { box: 'w-14 h-14 sm:w-16 sm:h-16', textClass: 'text-2xl' },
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
      <span
        className={`relative inline-flex items-center justify-center overflow-hidden ${box} ${
          tone === 'light'
            ? 'rounded-lg bg-white/95 p-0.5'
            : 'dark:rounded-lg dark:bg-white/95 dark:p-0.5'
        }`}
      >
        <img
          src="/assets/aistudio/Gemini_Generated_Image_fz45sxfz45sxfz45_272385d7.png"
          alt="ChaiQ logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain scale-125 mix-blend-multiply"
        />
      </span>

      {!markOnly && (
        <span
          className={`font-sans font-bold tracking-tight leading-none whitespace-nowrap ${textClass} ${
            tone === 'light' ? 'text-white' : 'text-[#0B1712] dark:text-white'
          }`}
        >
          Chai
          <span
            className={
              tone === 'light'
                ? 'text-[#D9F99D]'
                : 'text-[#15803D] dark:text-[#D9F99D]'
            }
          >
            Q
          </span>
        </span>
      )}
    </span>
  );
};
