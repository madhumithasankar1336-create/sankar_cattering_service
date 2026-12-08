import React from 'react';
import type { DishArtType } from '../types/catering';

interface DishArtworkProps {
  art: DishArtType;
  dietary?: 'veg';
}

export const DishArtwork: React.FC<DishArtworkProps> = ({ art }) => {
  const renderIllustration = () => {
    switch (art) {
      case 'idli':
        return (
          <g>
            <ellipse cx="40" cy="46" rx="28" ry="18" fill="#1D4F36" />
            <path d="M16 46H64" stroke="#347954" strokeWidth="1" strokeOpacity="0.6" />
            <ellipse cx="32" cy="42" rx="10" ry="7" fill="#FFFDF8" stroke="#E5DEC9" strokeWidth="1" />
            <ellipse cx="47" cy="40" rx="10" ry="7" fill="#FFFDF8" stroke="#E5DEC9" strokeWidth="1" />
            <ellipse cx="39" cy="49" rx="10.5" ry="7.2" fill="#FFFFFF" stroke="#E5DEC9" strokeWidth="1" />
            <circle cx="56" cy="54" r="6" fill="#C6922C" />
            <circle cx="56" cy="53.5" r="4.5" fill="#EA580C" />
          </g>
        );
      case 'pongal':
      case 'upma':
        return (
          <g>
            <path d="M18 42C18 54 27 62 40 62C53 62 62 54 62 42H18Z" fill="#C6922C" />
            <ellipse cx="40" cy="42" rx="22" ry="7" fill="#F5E6C4" stroke="#B47B1B" strokeWidth="1" />
            <path d="M22 42C24 31 32 27 40 27C48 27 56 31 58 42C52 46 28 46 22 42Z" fill="#FDE68A" />
            <ellipse cx="35" cy="34" rx="3" ry="1.8" transform="rotate(-20 35 34)" fill="#D97706" />
            <ellipse cx="45" cy="36" rx="3" ry="1.8" transform="rotate(25 45 36)" fill="#D97706" />
            <circle cx="40" cy="32" r="1.2" fill="#1F2937" />
            <circle cx="43" cy="39" r="1.1" fill="#1F2937" />
            <path d="M36 39C38 37 40 37 41 39" stroke="#15803D" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        );
      case 'poori':
        return (
          <g>
            <ellipse cx="40" cy="48" rx="28" ry="16" fill="#1D4F36" />
            <ellipse cx="33" cy="43" rx="13" ry="10" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" />
            <ellipse cx="31" cy="40" rx="7" ry="4" fill="#FCD34D" fillOpacity="0.6" />
            <ellipse cx="48" cy="47" rx="12" ry="9" fill="#EA580C" stroke="#9A3412" strokeWidth="1.2" />
            <circle cx="54" cy="36" r="7" fill="#C6922C" />
            <circle cx="54" cy="35.5" r="5.3" fill="#FBBF24" />
          </g>
        );
      case 'dosa':
      case 'rava_dosa':
        return (
          <g>
            <ellipse cx="40" cy="48" rx="29" ry="16" fill="#1D4F36" />
            <path
              d="M16 48L58 30C62 34 62 46 56 50L16 48Z"
              fill="#D97706"
              stroke="#92400E"
              strokeWidth="1.2"
            />
            <path d="M22 47L55 34" stroke="#FCD34D" strokeWidth="1.2" strokeOpacity="0.7" />
            <path d="M26 48L56 41" stroke="#B45309" strokeWidth="1" strokeOpacity="0.6" />
            <circle cx="24" cy="35" r="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
            <circle cx="36" cy="32" r="5" fill="#DC2626" stroke="#991B1B" strokeWidth="1" />
          </g>
        );
      case 'vada':
        return (
          <g>
            <ellipse cx="40" cy="48" rx="27" ry="15" fill="#1D4F36" />
            <ellipse cx="32" cy="45" rx="12" ry="9" fill="#B45309" stroke="#78350F" strokeWidth="1.2" />
            <ellipse cx="32" cy="45" rx="3.5" ry="2.5" fill="#1D4F36" />
            <ellipse cx="49" cy="42" rx="11.5" ry="8.5" fill="#D97706" stroke="#92400E" strokeWidth="1.2" />
            <ellipse cx="49" cy="42" rx="3.3" ry="2.3" fill="#1D4F36" />
            <circle cx="27" cy="43" r="1" fill="#14532D" />
            <circle cx="53" cy="40" r="1" fill="#14532D" />
          </g>
        );
      case 'idiyappam':
      case 'puttu':
        return (
          <g>
            <ellipse cx="40" cy="48" rx="27" ry="15" fill="#1D4F36" />
            <ellipse cx="34" cy="44" rx="12" ry="8" fill="#FFFDF8" stroke="#E2E8F0" strokeWidth="1" />
            <path d="M25 43C29 39 39 39 43 43M26 46C31 42 38 42 42 46" stroke="#CBD5E1" strokeWidth="1" />
            <ellipse cx="48" cy="45" rx="11" ry="7.5" fill="#FFFDF8" stroke="#E2E8F0" strokeWidth="1" />
            <path d="M40 44C44 40 52 40 56 44M41 47C45 43 51 43 55 47" stroke="#CBD5E1" strokeWidth="1" />
            <circle cx="40" cy="33" r="5.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1" />
          </g>
        );
      case 'sambar':
      case 'coconut_chutney':
      case 'tomato_chutney':
        return (
          <g>
            <path d="M19 38C19 53 28 61 40 61C52 61 61 53 61 38H19Z" fill="#C6922C" />
            <ellipse
              cx="40"
              cy="38"
              rx="21"
              ry="7.5"
              fill={
                art === 'sambar'
                  ? '#D97706'
                  : art === 'coconut_chutney'
                  ? '#F8FAFC'
                  : '#DC2626'
              }
              stroke="#B47B1B"
              strokeWidth="1.2"
            />
            <circle cx="34" cy="37" r="1.4" fill="#166534" />
            <circle cx="45" cy="39" r="1.2" fill="#1F2937" />
            <path d="M36 33C38 29 36 27 38 24" stroke="#B47B1B" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.45" />
            <path d="M44 33C46 29 44 27 46 24" stroke="#B47B1B" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.45" />
          </g>
        );
      case 'meals_leaf':
        return (
          <g>
            <path
              d="M10 42C10 31 24 25 42 25C58 25 69 31 70 43C69 54 56 60 40 60C22 60 10 53 10 42Z"
              fill="#143D28"
            />
            <path d="M12 43H68" stroke="#2D7A4F" strokeWidth="1" strokeOpacity="0.7" />
            <ellipse cx="38" cy="47" rx="10" ry="7.5" fill="#FFFFFF" />
            <circle cx="38" cy="46" r="3.5" fill="#D97706" />
            <circle cx="24" cy="35" r="4.5" fill="#C6922C" />
            <circle cx="24" cy="34.5" r="3.3" fill="#EA580C" />
            <circle cx="36" cy="33" r="4.5" fill="#C6922C" />
            <circle cx="36" cy="32.5" r="3.3" fill="#FACC15" />
            <circle cx="48" cy="34" r="4.5" fill="#C6922C" />
            <circle cx="48" cy="33.5" r="3.3" fill="#FDE68A" />
            <circle cx="57" cy="48" r="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="1" />
            <circle cx="23" cy="49" r="4.2" fill="#B45309" />
          </g>
        );
      case 'variety_rice':
        return (
          <g>
            <ellipse cx="40" cy="48" rx="26" ry="15" fill="#1D4F36" />
            <ellipse cx="40" cy="45" rx="18" ry="11" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
            <circle cx="34" cy="43" r="1.5" fill="#78350F" />
            <circle cx="44" cy="46" r="1.5" fill="#166534" />
            <circle cx="41" cy="40" r="1.6" fill="#B45309" />
            <ellipse cx="55" cy="50" rx="5.5" ry="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="0.9" />
          </g>
        );
      case 'veg_biryani':
        return (
          <g>
            <path d="M17 38C17 53 26 62 40 62C54 62 63 53 63 38H17Z" fill="#B47B1B" />
            <ellipse cx="40" cy="38" rx="23" ry="8" fill="#DFB350" />
            <ellipse cx="40" cy="37" rx="19" ry="6.5" fill="#F59E0B" />
            <path d="M29 36C33 31 47 31 51 36" fill="#FBBF24" />
            <circle cx="36" cy="35" r="2" fill="#15803D" />
            <circle cx="44" cy="36" r="2" fill="#EA580C" />
            <ellipse cx="40" cy="32" rx="3" ry="1.8" fill="#16A34A" />
          </g>
        );
      case 'parotta':
      case 'chapati':
        return (
          <g>
            <ellipse cx="40" cy="48" rx="27" ry="15" fill="#1D4F36" />
            <circle cx="35" cy="45" r="13" fill="#F3D19C" stroke="#B45309" strokeWidth="1.2" />
            <path d="M26 45C30 40 40 40 44 45M28 48C32 44 38 44 42 48" stroke="#92400E" strokeWidth="1" strokeOpacity="0.6" />
            <circle cx="49" cy="43" r="11" fill="#E8BE7D" stroke="#B45309" strokeWidth="1.2" />
            <circle cx="56" cy="54" r="5.5" fill="#C6922C" />
            <circle cx="56" cy="53.5" r="4" fill="#EA580C" />
          </g>
        );
      case 'sundal':
        return (
          <g>
            <path d="M18 40C18 54 27 62 40 62C53 62 62 54 62 40H18Z" fill="#C6922C" />
            <ellipse cx="40" cy="40" rx="22" ry="8" fill="#F5E6C4" stroke="#B47B1B" strokeWidth="1.2" />
            <circle cx="32" cy="39" r="3" fill="#78350F" />
            <circle cx="38" cy="37" r="3" fill="#92400E" />
            <circle cx="44" cy="40" r="3" fill="#78350F" />
            <circle cx="48" cy="37" r="2.8" fill="#B45309" />
            <circle cx="35" cy="42" r="2.8" fill="#92400E" />
            <circle cx="41" cy="42" r="2.8" fill="#78350F" />
            <path d="M36 35C38 33 41 33 43 35" stroke="#15803D" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        );
      case 'kesari':
        return (
          <g>
            <path d="M18 40C18 54 27 62 40 62C53 62 62 54 62 40H18Z" fill="#C6922C" />
            <ellipse cx="40" cy="40" rx="22" ry="8" fill="#F59E0B" stroke="#B47B1B" strokeWidth="1.2" />
            <path d="M24 39C28 32 52 32 56 39" fill="#FBBF24" />
            <ellipse cx="36" cy="36" rx="3" ry="1.8" transform="rotate(-15 36 36)" fill="#FEF3C7" />
            <ellipse cx="45" cy="37" rx="3" ry="1.8" transform="rotate(20 45 37)" fill="#FEF3C7" />
            <circle cx="40" cy="35" r="1.4" fill="#991B1B" />
          </g>
        );
      case 'paneer_gobi':
      case 'poriyal_kootu':
      case 'payasam':
      case 'appalam_pickle':
      default:
        return (
          <g>
            <path d="M18 40C18 54 27 62 40 62C53 62 62 54 62 40H18Z" fill="#C6922C" />
            <ellipse
              cx="40"
              cy="40"
              rx="22"
              ry="8"
              fill={
                art === 'payasam'
                  ? '#FDE68A'
                  : art === 'poriyal_kootu'
                  ? '#65A30D'
                  : art === 'appalam_pickle'
                  ? '#F59E0B'
                  : '#EA580C'
              }
              stroke="#B47B1B"
              strokeWidth="1.2"
            />
            <circle cx="34" cy="39" r="3" fill={art === 'payasam' ? '#D97706' : '#FEF3C7'} fillOpacity="0.9" />
            <circle cx="45" cy="41" r="2.8" fill={art === 'payasam' ? '#92400E' : '#FDE047'} fillOpacity="0.9" />
            <circle cx="40" cy="37" r="1.5" fill="#15803D" />
          </g>
        );
    }
  };

  return (
    <div
      className="relative w-20 h-20 rounded-xl bg-gradient-to-br from-[#F6F0E0] via-[#EFE7D1] to-[#E5ECD9] border border-[#C6922C]/25 flex items-center justify-center shrink-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg width="72" height="72" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {renderIllustration()}
      </svg>
    </div>
  );
};
