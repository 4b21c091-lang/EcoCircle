
import React, { useState } from 'react';
import { MapPin, Info } from 'lucide-react';

const TAIWAN_CITIES = [
  "基隆市", "台北市", "新北市", "桃園市", "新竹市", "新竹縣", "苗栗縣", 
  "台中市", "彰化縣", "南投縣", "雲林縣", "嘉義市", "嘉義縣", "台南市", 
  "高雄市", "屏東縣", "宜蘭縣", "花蓮縣", "台東縣", "澎湖縣", "金門縣", "連江縣"
];

const StoreFinder: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('');

  const handleGlobalSearch = () => {
    // 連結至 Google Map 精準搜尋 iCircle
    const queryStr = selectedCity ? `${selectedCity} iCircle 智慧回收機` : "台灣 iCircle 智慧回收機";
    const query = encodeURIComponent(queryStr);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-2xl mx-auto bg-white rounded-[3rem] p-10 shadow-sm border border-slate-100">
        <h2 className="text-3xl font-black text-[#1a5d2e] mb-10 text-center tracking-tight">據點地圖導航</h2>
        
        <div className="space-y-6">
          <div className="relative">
            <label className="block text-xs font-black text-slate-400 mb-3 uppercase tracking-widest">選擇縣市範圍</label>
            <div className="relative">
              <select 
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#1a5d2e] transition-all cursor-pointer font-black text-slate-700 shadow-inner appearance-none"
              >
                <option value="">所有縣市 (顯示全台據點)</option>
                {TAIWAN_CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                <MapPin className="w-5 h-5 text-slate-300" />
              </div>
            </div>
          </div>

          <button 
            onClick={handleGlobalSearch}
            className="w-full py-5 bg-[#1a5d2e] text-white rounded-2xl font-black text-lg flex items-center justify-center space-x-3 hover:bg-[#124020] shadow-xl shadow-green-100 transition-all active:scale-95"
          >
            <MapPin className="w-6 h-6" />
            <span>開啟 Google Maps 精準搜尋</span>
          </button>
        </div>

        <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start space-x-4">
          <Info className="w-5 h-5 text-[#1a5d2e] mt-1 shrink-0" />
          <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
            系統將自動開啟 Google Maps，為您定位所在區域內合作通路（7-11、全家、全聯等）的 iCircle 智慧回收機。
          </p>
        </div>
      </div>
    </div>
  );
};

export default StoreFinder;
