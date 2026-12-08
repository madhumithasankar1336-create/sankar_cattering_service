import React from 'react';

export const VelDivider: React.FC<{ className?: string; light?: boolean }> = ({
  className = '',
  light = false,
}) => {
  const strokeColor = light ? '#DFB350' : '#C6922C';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div
        className="h-px flex-1 max-w-[110px]"
        style={{
          background: `linear-gradient(to right, transparent, ${strokeColor})`,
        }}
      />
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Subtle Vel spearhead + lotus base */}
        <path
          d="M18 3C15.8 7.5 13 11.2 13 15.2C13 18.2 15.1 20.5 18 20.5C20.9 20.5 23 18.2 23 15.2C23 11.2 20.2 7.5 18 3Z"
          stroke={strokeColor}
          strokeWidth="1.4"
          fill={strokeColor}
          fillOpacity="0.16"
        />
        <path
          d="M15.5 13.5H20.5M15.5 15.5H20.5"
          stroke={strokeColor}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="18" cy="14.5" r="1.2" fill="#A61D2B" />
        <path
          d="M12.5 21.5C14.5 20.5 16.5 21 18 22.5C19.5 21 21.5 20.5 23.5 21.5"
          stroke={strokeColor}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path d="M18 20.5V33" stroke={strokeColor} strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="10" cy="18" r="1.2" fill={strokeColor} fillOpacity="0.7" />
        <circle cx="26" cy="18" r="1.2" fill={strokeColor} fillOpacity="0.7" />
      </svg>
      <div
        className="h-px flex-1 max-w-[110px]"
        style={{
          background: `linear-gradient(to left, transparent, ${strokeColor})`,
        }}
      />
    </div>
  );
};

export const BrassLampAnimated: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="54"
    height="84"
    viewBox="0 0 64 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Warm ambient glow */}
    <circle cx="32" cy="18" r="16" fill="#F59E0B" fillOpacity="0.14" />
    {/* Flame */}
    <g className="animate-flame">
      <path
        d="M32 6C28.5 12 26.5 16.5 27.5 20.5C28.2 23.2 30 24.5 32 24.5C34 24.5 35.8 23.2 36.5 20.5C37.5 16.5 35.5 12 32 6Z"
        fill="#F59E0B"
      />
      <path
        d="M32 11C30 14.8 29.2 17.8 29.8 20.2C30.3 21.8 31.1 22.5 32 22.5C32.9 22.5 33.7 21.8 34.2 20.2C34.8 17.8 34 14.8 32 11Z"
        fill="#FEF08A"
      />
    </g>
    {/* Side flames */}
    <g className="animate-flame" style={{ animationDelay: '0.4s' }}>
      <path d="M17 24C15.5 27.2 15 29.5 16.2 31C17.2 32 18.8 31.5 19.2 29.8C19.6 28.1 18.5 26 17 24Z" fill="#FBBF24" />
      <path d="M47 24C48.5 27.2 49 29.5 47.8 31C46.8 32 45.2 31.5 44.8 29.8C44.4 28.1 45.5 26 47 24Z" fill="#FBBF24" />
    </g>
    {/* Top finial / Kalasam */}
    <path d="M32 22V29" stroke="#DFB350" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="32" cy="31" r="3" fill="#C6922C" stroke="#F3E2B3" strokeWidth="0.8" />
    {/* Oil dish */}
    <path
      d="M15 34C18 41 24.5 44 32 44C39.5 44 46 41 49 34H15Z"
      fill="url(#brassGrad)"
      stroke="#F3E2B3"
      strokeWidth="0.8"
    />
    {/* Stem */}
    <path d="M29.5 44H34.5L35.5 76H28.5L29.5 44Z" fill="url(#brassGrad)" />
    <ellipse cx="32" cy="54" rx="5.5" ry="2.2" fill="#DFB350" />
    <ellipse cx="32" cy="64" rx="6.5" ry="2.2" fill="#C6922C" />
    {/* Base */}
    <path
      d="M21 76H43L48 86H16L21 76Z"
      fill="url(#brassGrad)"
      stroke="#F3E2B3"
      strokeWidth="0.8"
    />
    <rect x="14" y="86" width="36" height="4" rx="2" fill="#9A6B19" />
    <defs>
      <linearGradient id="brassGrad" x1="16" y1="34" x2="48" y2="86" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F3E2B3" />
        <stop offset="0.5" stopColor="#C6922C" />
        <stop offset="1" stopColor="#8B5E14" />
      </linearGradient>
    </defs>
  </svg>
);

export const PeacockFeatherMotif: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    width="68"
    height="68"
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`animate-peacock-sway ${flip ? '-scale-x-100' : ''} ${className}`}
    aria-hidden="true"
  >
    <path
      d="M12 70C20 52 34 34 56 16"
      stroke="#C6922C"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Feather plume */}
    <path
      d="M35 39C32 27 42 15 58 13C64 25 57 42 43 45C39 46 36 43 35 39Z"
      fill="#143D28"
      fillOpacity="0.88"
      stroke="#C6922C"
      strokeWidth="1"
    />
    <ellipse cx="50" cy="27" rx="8.5" ry="10.5" transform="rotate(30 50 27)" fill="#1D4F36" stroke="#DFB350" strokeWidth="1" />
    <ellipse cx="50" cy="26.5" rx="5.2" ry="6.8" transform="rotate(30 50 26.5)" fill="#0F766E" />
    <ellipse cx="50.5" cy="26" rx="2.6" ry="3.4" transform="rotate(30 50.5 26)" fill="#4A0E17" />
    {/* Delicate barbs */}
    <path d="M24 55C20 50 20 44 24 41" stroke="#DFB350" strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.7" />
    <path d="M30 48C26 43 26 36 30 33" stroke="#DFB350" strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.7" />
    <path d="M32 51C38 53 44 51 47 47" stroke="#DFB350" strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.7" />
  </svg>
);

export const KolamCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="56"
    height="56"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 8H52M8 8V52"
      stroke="#C6922C"
      strokeWidth="1.2"
      strokeOpacity="0.45"
    />
    <path
      d="M14 26C14 19 19 14 26 14C33 14 38 19 38 26C38 33 33 38 26 38C19 38 14 33 14 26Z"
      stroke="#C6922C"
      strokeWidth="1.1"
      strokeOpacity="0.4"
      strokeDasharray="3 3"
    />
    <circle cx="26" cy="26" r="2.2" fill="#C6922C" fillOpacity="0.6" />
    <circle cx="14" cy="14" r="1.8" fill="#C6922C" fillOpacity="0.6" />
    <circle cx="38" cy="14" r="1.5" fill="#C6922C" fillOpacity="0.45" />
    <circle cx="14" cy="38" r="1.5" fill="#C6922C" fillOpacity="0.45" />
  </svg>
);

export const VegNonVegIndicator: React.FC<{
  type: 'veg' | 'nonveg';
  label: string;
}> = ({ type, label }) => {
  const isVeg = type === 'veg';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide">
      <span
        className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border ${
          isVeg
            ? 'border-[#15803D] bg-[#F0FDF4]'
            : 'border-[#881337] bg-[#FFF1F2]'
        }`}
        aria-hidden="true"
      >
        {isVeg ? (
          <span className="w-2 h-2 rounded-full bg-[#15803D]" />
        ) : (
          <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
            <path d="M5 1.5L9 8.5H1L5 1.5Z" fill="#9F1239" />
          </svg>
        )}
      </span>
      <span className={isVeg ? 'text-[#166534]' : 'text-[#881337]'}>{label}</span>
    </span>
  );
};
