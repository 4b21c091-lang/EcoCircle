
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { TrendingUp, History, User } from 'lucide-react';
import CoinIcon from './CoinIcon';

const DATA = [
  { name: '一月', bottles: 45 },
  { name: '二月', bottles: 52 },
  { name: '三月', bottles: 38 },
  { name: '四月', bottles: 65 },
  { name: '五月', bottles: 48 },
  { name: '六月', bottles: 72 },
];

const HISTORY = [
  { id: '1', store: '全家 敦化店', points: 15, bottles: 3, date: '2024-06-12 14:30' },
  { id: '2', store: '7-11 忠孝門市', points: 25, bottles: 5, date: '2024-06-10 11:20' },
  { id: '3', store: '全聯 士林中山店', points: 5, bottles: 1, date: '2024-06-08 19:45' },
  { id: '4', store: '7-11 國父紀念館', points: 30, bottles: 6, date: '2024-06-05 09:15' },
  { id: '5', store: '家樂福 成功店', points: 10, bottles: 2, date: '2024-06-02 16:40' },
  { id: '6', store: '全家 府中店', points: 20, bottles: 4, date: '2024-05-28 12:10' },
  { id: '7', store: '7-11 台北車站', points: 15, bottles: 3, date: '2024-05-25 09:00' },
  { id: '8', store: '全聯 北投門市', points: 40, bottles: 8, date: '2024-05-22 18:30' },
  { id: '9', store: '7-11 信義店', points: 10, bottles: 2, date: '2024-05-18 14:20' },
  { id: '10', store: '全家 松山店', points: 15, bottles: 3, date: '2024-05-15 10:45' },
];

const Dashboard: React.FC = () => {
  const userPoints = 1250;

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* 用戶概況 */}
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center border-4 border-white shadow-md overflow-hidden">
              <img src="https://picsum.photos/seed/avatar/100" alt="用戶頭像" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">王小明</h2>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em] flex items-center">
                <User className="w-3 h-3 mr-1" />
                Platinum Member
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="bg-[#FFF8E1] p-6 rounded-[2rem] text-center border border-amber-100 shadow-lg shadow-amber-50 min-w-[150px] flex flex-col items-center">
              <div className="flex items-center space-x-2">
                <CoinIcon className="w-8 h-8" />
                <div className="text-amber-900 font-black text-3xl">{userPoints.toLocaleString()}</div>
              </div>
              <div className="text-amber-700/60 text-[10px] font-black uppercase tracking-widest mt-1">累積點數</div>
            </div>
            <div className="bg-blue-50 p-6 rounded-[2rem] text-center border border-blue-100 min-w-[150px]">
              <div className="text-blue-700 font-black text-3xl">320</div>
              <div className="text-blue-600 text-[10px] font-black uppercase tracking-widest mt-1">回收總數</div>
            </div>
          </div>
        </div>

        {/* 趨勢與歷史紀錄 */}
        <div className="grid grid-cols-1 gap-8">
          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
            <h3 className="text-xl font-black mb-8 flex items-center text-slate-800">
              <TrendingUp className="w-5 h-5 mr-3 text-[#1a5d2e]" />
              回收趨勢統計
            </h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                  <Bar dataKey="bottles" radius={[10, 10, 0, 0]} barSize={45}>
                    {DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === DATA.length - 1 ? '#1a5d2e' : '#e2e8f0'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
            <h3 className="text-xl font-black mb-6 flex items-center text-slate-800">
              <History className="w-5 h-5 mr-3 text-[#1a5d2e]" />
              完整回收紀錄表
            </h3>
            {/* 滾動式列表 */}
            <div className="max-h-[380px] overflow-y-auto pr-3 custom-scrollbar">
              <table className="w-full">
                <thead className="sticky top-0 bg-white z-10">
                  <tr className="text-left text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                    <th className="pb-4">門市位置</th>
                    <th className="pb-4">時間</th>
                    <th className="pb-4 text-center">瓶數</th>
                    <th className="pb-4 text-right">獎勵</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {HISTORY.map(item => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="py-5 font-bold text-slate-800 text-sm">{item.store}</td>
                      <td className="py-5 text-slate-400 text-xs">{item.date}</td>
                      <td className="py-5 text-center">
                        <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full font-black text-[10px]">{item.bottles} 瓶</span>
                      </td>
                      <td className="py-5 text-right flex items-center justify-end space-x-1">
                        <span className="text-[#1a5d2e] font-black text-sm">+{item.points}</span>
                        <CoinIcon className="w-4 h-4" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">
              上下捲動查看全部歷史紀錄
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
      `}</style>
    </div>
  );
};

export default Dashboard;
