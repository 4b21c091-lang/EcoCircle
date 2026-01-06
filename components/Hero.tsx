
import React, { useState, useEffect } from 'react';
import { ArrowRight, Leaf, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  onNavigate: (tab: any) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [totalRecycled, setTotalRecycled] = useState(12845920);

  useEffect(() => {
    const interval = setInterval(() => {
      setTotalRecycled(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white pb-16">
      {/* 背景裝飾 */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-6 pt-12 lg:pt-24 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center space-x-2 bg-green-50 text-green-900 px-4 py-2 rounded-full mb-6 font-medium text-sm animate-pulse">
              <Leaf className="w-4 h-4" />
              <span>全台已回收破一千萬支寶特瓶</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
              讓回收變獎勵，<br />
              <span className="text-green-800">循環每一刻。</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
              EcoCircle 智慧機台自動辨識透明寶特瓶，即時回饋 Open Point、全家點數與 PX Pay，讓你的每一份環保心意都能化為實質回報。
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
              <button 
                onClick={() => onNavigate('map')}
                className="px-8 py-4 bg-green-800 text-white rounded-xl font-bold text-lg hover:bg-green-900 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-green-200"
              >
                <span>尋找最近機台</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onNavigate('dashboard')}
                className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center space-x-2"
              >
                <span>查詢點數獎勵</span>
              </button>
            </div>

            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">{totalRecycled.toLocaleString()}</div>
                <div className="text-slate-500 text-sm">累積回收瓶數</div>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">2,450+</div>
                <div className="text-slate-500 text-sm">全台據點</div>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">12M+</div>
                <div className="text-slate-500 text-sm">回饋點數</div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://picsum.photos/seed/recycle/800/600" 
                alt="智慧回收機" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 glass-morphism p-6 rounded-2xl shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-700 p-2 rounded-lg">
                      <Zap className="text-white w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">AI 即時辨識</div>
                      <div className="text-xs text-green-800 font-semibold">運作中 · 準確率 99.8%</div>
                    </div>
                  </div>
                  <div className="text-green-800 font-bold">+5 點</div>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-700 w-3/4 animate-pulse"></div>
                </div>
              </div>
            </div>
            {/* 懸浮標籤 */}
            <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 hidden md:flex items-center space-x-3 border border-slate-100">
              <div className="bg-blue-500 p-2 rounded-full">
                <ShieldCheck className="text-white w-4 h-4" />
              </div>
              <span className="font-bold text-sm text-slate-700">通過歐盟環保認證</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
