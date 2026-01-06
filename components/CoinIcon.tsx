
import React from 'react';

const CoinIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => {
  return (
    <div className={`${className} relative`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* 外圈 */}
        <circle cx="50" cy="50" r="48" fill="#FFB74D" />
        {/* 內圈深色陰影 */}
        <circle cx="50" cy="50" r="38" fill="#E69138" />
        {/* 數字 10 */}
        <text 
          x="50" 
          y="65" 
          fontFamily="Arial, sans-serif" 
          fontSize="40" 
          fontWeight="900" 
          fill="#FFB74D" 
          textAnchor="middle"
        >10</text>
      </svg>
    </div>
  );
};

export default CoinIcon;
