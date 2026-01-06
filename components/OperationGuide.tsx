
import React from 'react';
import { Droplets, Scan, CornerDownLeft, Gift } from 'lucide-react';

const steps = [
  {
    icon: Droplets,
    title: 'Step 1: 清空瓶內液體',
    desc: '確保瓶身乾淨，不影響 AI 判斷並保持環境衛生。',
    note: '瓶蓋可留在瓶身上',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: Scan,
    title: 'Step 2: 掃描會員條碼',
    desc: '登入您的 Open Point、全家或 PX Pay 會員帳號。',
    note: '支援 App 二維碼或手機門號',
    color: 'bg-green-50 text-green-700'
  },
  {
    icon: CornerDownLeft,
    title: 'Step 3: 投入透明瓶',
    desc: '容量 250ml - 2000ml 之透明瓶放入回收口，AI 將自動辨識。',
    note: '請撕除外部包裝塑膠模',
    color: 'bg-teal-50 text-teal-600'
  },
  {
    icon: Gift,
    title: 'Step 4: 即時領取回饋',
    desc: '點數即刻入帳，或選擇現場列印消費折抵券。',
    note: '每瓶可獲得 1-10 點',
    color: 'bg-orange-50 text-orange-600'
  }
];

const OperationGuide: React.FC = () => {
  return (
    <section className="py-20 bg-white select-none pointer-events-none">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">回收流程指南</h2>
          <div className="w-16 h-1.5 bg-[#1a5d2e] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
              <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center mb-6`}>
                <step.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">{step.title}</h3>
              <p className="text-slate-500 mb-6 text-sm leading-relaxed font-medium">
                {step.desc}
              </p>
              <div className="pt-4 border-t border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                備註：{step.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OperationGuide;
