
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`${className} bg-[#1a5d2e] rounded-[22%] flex items-center justify-center overflow-hidden shadow-sm`}>
      <svg viewBox="0 0 100 100" className="w-[85%] h-[85%]" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M32 38 L42 12 Q43 10 45 10 L55 10 Q57 10 58 12 L68 38 L78 42 Q82 43 82 48 L82 88 Q82 94 76 94 L24 94 Q18 94 18 88 L18 48 Q18 43 22 42 Z" 
          fill="white" 
        />
        <text 
          x="50" 
          y="68" 
          fontFamily="'Arial Black', sans-serif" 
          fontSize="24" 
          fontWeight="900" 
          fill="#1a5d2e" 
          textAnchor="middle"
          letterSpacing="-1.5"
        >E.C.</text>
      </svg>
    </div>
  );
};

export default Logo;
