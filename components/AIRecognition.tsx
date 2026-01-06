
import React, { useState, useRef } from 'react';
import { Camera, Info, Sparkles, Loader2, QrCode, Monitor, Droplets, Scan, Recycle } from 'lucide-react';
import { identifyBottle } from '../services/gemini';

const AIRecognition: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ isValid: boolean, confidence: number, reason: string, pointsEarned: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!image) return;
    setAnalyzing(true);
    const base64Data = image.split(',')[1];
    const data = await identifyBottle(base64Data);
    setResult(data);
    setAnalyzing(false);
  };

  const reset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-8 items-start justify-center max-w-6xl mx-auto">
        
        {/* 左側：控制面板 */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div className="bg-white rounded-[3rem] p-8 shadow-sm border border-slate-100">
            <h3 className="text-xl font-black mb-6 text-slate-800">模擬投瓶辨識</h3>
            
            <div 
              className={`relative border-4 border-dashed rounded-[2rem] flex flex-col items-center justify-center h-[260px] transition-all duration-500 mb-6 ${image ? 'border-green-200 bg-green-50/5' : 'border-slate-100 hover:border-green-400 hover:bg-slate-50 cursor-pointer'}`}
              onClick={() => !image && fileInputRef.current?.click()}
            >
              {image ? (
                <img src={image} alt="Input" className="w-full h-full object-contain p-4" />
              ) : (
                <div className="text-center">
                  <Camera className="text-slate-200 w-12 h-12 mx-auto mb-3" />
                  <p className="text-slate-900 font-black">拍攝瓶身影像</p>
                  <p className="text-slate-400 text-xs font-bold">上傳模擬寶特瓶照片</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
            </div>

            <button 
              onClick={startAnalysis}
              disabled={!image || analyzing || !!result}
              className={`w-full py-5 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 transition-all ${!image || analyzing || !!result ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-[#1a5d2e] text-white hover:bg-[#124020] shadow-xl shadow-green-100'}`}
            >
              {analyzing ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>確認投入回收機</span>}
            </button>
          </div>

          {/* 獎勵結果 - 辨識前灰、完成後綠 */}
          <div className={`p-8 rounded-[2.5rem] shadow-xl transition-all duration-700 ${result && result.isValid ? 'bg-[#1a5d2e] text-white' : 'bg-slate-200 text-slate-400 scale-95 opacity-80'}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-black opacity-70 mb-1 tracking-widest uppercase">本次回收獎勵</div>
                <div className="text-5xl font-black">
                  {result?.isValid ? result.pointsEarned : 0} <span className="text-xl opacity-60">PTS</span>
                </div>
              </div>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${result?.isValid ? 'bg-white/20 animate-pulse' : 'bg-slate-300'}`}>
                <Sparkles className="w-8 h-8" />
              </div>
            </div>
            {result && (
              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-xs font-bold flex items-start space-x-2 leading-relaxed">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{result.reason}</span>
                </p>
              </div>
            )}
          </div>
          
          {result && (
            <button onClick={reset} className="w-full text-slate-400 font-black hover:text-slate-900 transition-colors tracking-widest text-[10px] uppercase text-center">
              重置模擬，準備下一次回收
            </button>
          )}
        </div>

        {/* 右側：回收機外型模擬 (獨立視窗) */}
        <div className="w-full lg:w-[320px] shrink-0">
          <div className="bg-[#1a5d2e] rounded-[3rem] p-6 shadow-2xl border-x-[8px] border-b-[8px] border-slate-300 flex flex-col h-[520px]">
            <div className="text-white font-black text-center text-[10px] tracking-widest mb-4 opacity-40 uppercase">iCircle Machine Interface</div>
            
            {/* 投入口 + AI 鏡頭 */}
            <div className="bg-slate-900 rounded-[2.5rem] p-5 flex flex-col items-center border border-white/5 mb-4">
              <div className="relative mb-3">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-850 rounded-full border border-slate-700 flex items-center justify-center">
                  <div className={`w-1.5 h-1.5 rounded-full ${analyzing ? 'bg-blue-400 animate-pulse' : 'bg-slate-950'}`}></div>
                </div>
                <div className="w-24 h-24 bg-black rounded-full border-[5px] border-slate-750 shadow-[inset_0_5px_20px_rgba(0,0,0,1)] flex items-center justify-center">
                   <div className={`w-full h-full bg-green-500/10 transition-opacity duration-300 ${analyzing ? 'opacity-100' : 'opacity-0'}`}></div>
                </div>
              </div>
              <div className="text-[7px] text-white/30 font-black tracking-widest uppercase">投瓶專用口 (PET)</div>
            </div>

            {/* LCD 操作面板 */}
            <div className="bg-slate-950 rounded-2xl p-4 border border-white/5 flex-grow mb-4 flex flex-col shadow-inner">
              <div className="bg-[#020202] rounded-xl border border-white/5 flex-grow p-4 flex flex-col items-center justify-center text-center">
                {analyzing ? (
                  <div className="text-blue-400 space-y-2">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                    <div className="text-[8px] font-black tracking-widest uppercase">辨識感應中...</div>
                  </div>
                ) : result ? (
                  <div className="animate-in fade-in zoom-in duration-300">
                    <div className={`text-2xl font-black mb-1 ${result.isValid ? 'text-green-500' : 'text-rose-500'}`}>
                      {result.isValid ? '辨識完成' : '不合規範'}
                    </div>
                    <div className="text-[10px] font-bold text-white/30">+{result.pointsEarned} PTS</div>
                  </div>
                ) : (
                  <div className="opacity-10 flex flex-col items-center">
                    <Monitor className="text-white w-8 h-8 mb-2" />
                    <div className="text-white text-[10px] font-black uppercase tracking-tighter">等待投瓶</div>
                  </div>
                )}
              </div>
              <div className="mt-3 flex justify-between items-center px-1">
                <div className="flex space-x-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
                </div>
                <div className="text-[6px] text-white/20 font-bold uppercase tracking-widest">iCircle OS v4.5</div>
              </div>
            </div>

            {/* 會員掃描鏡頭 */}
            <div className="bg-slate-900/80 rounded-2xl p-4 border border-white/5 flex flex-col items-center mb-4">
              <div className="w-14 h-14 bg-slate-950 rounded-xl flex items-center justify-center border border-slate-800 relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-red-600/60 animate-[scan_2s_infinite]"></div>
                <QrCode className="text-slate-700 w-8 h-8" />
              </div>
              <div className="text-white/30 text-[7px] font-black mt-3 tracking-widest uppercase">會員掃描感應處</div>
            </div>

            {/* 步驟說明 */}
            <div className="bg-white/5 rounded-xl p-3 border border-white/5 text-[8px] text-white/40 space-y-1 font-medium">
              <div className="flex justify-between items-center"><span>1. 掃會員碼</span><Scan className="w-2 h-2"/></div>
              <div className="flex justify-between items-center"><span>2. 投入空瓶</span><Droplets className="w-2 h-2"/></div>
              <div className="flex justify-between items-center"><span>3. 確認獎勵</span><Recycle className="w-2 h-2"/></div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          0% { top: 0; }
          50% { top: 100%; }
          100% { top: 0; }
        }
      `}</style>
    </div>
  );
};

export default AIRecognition;
