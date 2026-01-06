
import React, { useState } from 'react';
import { Gift, ChevronRight, X, QrCode, Filter, AlertCircle, Clock } from 'lucide-react';
import CoinIcon from './CoinIcon';

interface Product {
  id: string;
  name: string;
  category: '飲品' | '購物金' | '電子券';
  points: number;
  originalPoints?: number;
  isLimitedTime?: boolean;
  image: string;
  provider: string;
}

const PRODUCTS: Product[] = [
  { 
    id: 'p1', 
    name: '全家 10元 購物金', 
    category: '購物金', 
    points: 20, 
    originalPoints: 40,
    isLimitedTime: true,
    // 使用更符合描述的圖片網址，或在此示意
    image: 'https://images.unsplash.com/photo-1554224155-16974a4f25b6?w=600&auto=format&fit=crop&q=80', 
    provider: 'FamilyMart / 全家' 
  },
  { 
    id: 'p2', 
    name: '拿鐵咖啡 (大杯)', 
    category: '飲品', 
    points: 55, 
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000&auto=format&fit=crop&q=80', 
    provider: 'Let\'s Café / 全家' 
  },
  { 
    id: 'p3', 
    name: '大杯冰美式咖啡', 
    category: '飲品', 
    points: 45, 
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80', 
    provider: 'FamilyMart / 全家' 
  },
  { 
    id: 'p4', 
    name: 'PX Pay 50 點購物點數', 
    category: '購物金', 
    points: 500, 
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=600&auto=format&fit=crop&q=80', 
    provider: '全聯 / PX Pay' 
  },
  { 
    id: 'p5', 
    name: '7-11 50元 虛擬商品卡', 
    category: '電子券', 
    points: 550, 
    image: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=600&auto=format&fit=crop&q=80', 
    provider: '7-11 門市限定' 
  },
];

const Mall: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [showRedeemModal, setShowRedeemModal] = useState<Product | null>(null);
  const [redeemed, setRedeemed] = useState(false);
  const [userPoints, setUserPoints] = useState(1250);

  const filteredProducts = PRODUCTS.filter(p => {
    return (selectedCategory === '全部' || p.category === selectedCategory);
  });

  const handleRedeem = (product: Product) => {
    setShowRedeemModal(product);
    setRedeemed(false);
  };

  const confirmRedeem = () => {
    if (showRedeemModal && userPoints >= showRedeemModal.points) {
      setUserPoints(prev => prev - showRedeemModal.points);
      setRedeemed(true);
    }
  };

  return (
    <div className="container mx-auto px-6 py-12">
      {/* 餘額卡片 */}
      <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 mb-12 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex items-center space-x-8">
          <div className="p-1 rounded-[2rem] shadow-2xl">
            <CoinIcon className="w-20 h-20 drop-shadow-xl" />
          </div>
          <div>
            <div className="text-slate-400 font-black text-xs mb-2 uppercase tracking-widest">目前帳戶可用點數</div>
            <div className="text-6xl font-black text-slate-900 flex items-baseline">
              {userPoints.toLocaleString()}
              <span className="text-2xl ml-3 text-[#E69138] font-black">PTS</span>
            </div>
          </div>
        </div>
        <div className="text-slate-500 font-bold max-w-xs text-xs bg-slate-50 p-6 rounded-2xl border border-slate-100">
           每投入一個寶特瓶，即可獲得 <span className="text-[#E69138]">EcoCoins</span>。您可以兌換下方由合作通路提供的驚喜獎勵。
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* 分類導覽 */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 sticky top-28">
            <h3 className="text-lg font-black mb-8 text-slate-900 flex items-center">
              <Filter className="w-5 h-5 mr-3 text-[#1a5d2e]" />
              獎勵分類
            </h3>
            <div className="space-y-3">
              {['全部', '飲品', '購物金', '電子券'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-5 py-4 rounded-xl font-black text-sm transition-all flex items-center justify-between group ${selectedCategory === cat ? 'bg-[#1a5d2e] text-white shadow-lg translate-x-1' : 'bg-slate-50 text-slate-500 hover:bg-green-50'}`}
                >
                  <span>{cat}</span>
                  <ChevronRight className={`w-4 h-4 ${selectedCategory === cat ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 商品列表 */}
        <div className="lg:w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProducts.map(product => {
              const canAfford = userPoints >= product.points;
              return (
                <div key={product.id} className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 flex flex-col hover:shadow-2xl transition-all duration-300 group relative">
                  {/* 限時半價 Ribbon */}
                  {product.isLimitedTime && (
                    <div className="absolute top-0 right-0 z-20 overflow-hidden w-32 h-32 pointer-events-none">
                      <div className="bg-[#D32F2F] text-white text-[10px] font-black py-1.5 w-[160px] text-center transform rotate-45 translate-x-[35px] translate-y-[20px] shadow-lg flex items-center justify-center space-x-1">
                        <span>限時半價</span>
                      </div>
                    </div>
                  )}

                  <div className={`relative h-64 overflow-hidden ${product.id === 'p1' ? 'bg-white p-6' : 'bg-slate-100'}`}>
                    {product.id === 'p1' ? (
                      <div className="w-full h-full border-2 border-slate-50 rounded-2xl flex flex-col items-center justify-center text-center p-4 relative overflow-hidden bg-white">
                         <div className="flex items-center space-x-2 mb-2 scale-75">
                           <div className="w-8 h-4 bg-[#00A1E9]"></div>
                           <div className="w-8 h-4 bg-[#008A3E]"></div>
                           <span className="font-bold text-blue-900">FamilyMart</span>
                         </div>
                         <div className="text-3xl font-black text-slate-900 mb-2">$10 購物金</div>
                         <div className="text-[10px] text-slate-400 font-bold">請直接至全家門市櫃台</div>
                         <div className="text-[10px] text-slate-400 font-bold">由店員掃取條碼兌換</div>
                         <div className="absolute bottom-2 right-4 flex items-baseline space-x-1">
                            <span className="text-3xl font-black text-orange-400">20</span>
                            <span className="text-[8px] font-bold text-slate-300">點</span>
                         </div>
                      </div>
                    ) : (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    )}
                    <div className="absolute top-4 left-4 bg-white/95 px-3 py-1 rounded-full text-[9px] font-black text-[#1a5d2e] shadow-md uppercase">
                      {product.category}
                    </div>
                  </div>
                  
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="text-slate-400 text-[10px] font-black mb-1 uppercase tracking-tighter">{product.provider}</div>
                    <h4 className="text-lg font-black text-slate-900 mb-6 line-clamp-2 min-h-[3.5rem]">{product.name}</h4>
                    
                    <div className="mt-auto flex items-end justify-between pt-5 border-t border-slate-50">
                      <div className="flex flex-col">
                        {product.originalPoints && (
                          <span className="text-xs text-slate-300 font-bold line-through mb-1">
                            原價 {product.originalPoints} 點
                          </span>
                        )}
                        <div className="flex items-center space-x-2">
                          <CoinIcon className="w-6 h-6" />
                          <span className={`text-3xl font-black ${canAfford ? (product.isLimitedTime ? 'text-red-600' : 'text-[#1a5d2e]') : 'text-slate-300'}`}>
                            {product.points}
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleRedeem(product)}
                        disabled={!canAfford}
                        className={`px-5 py-2.5 rounded-xl font-black text-xs transition-all ${canAfford ? (product.isLimitedTime ? 'bg-red-600 hover:bg-red-700' : 'bg-[#1a5d2e] hover:bg-[#124020]') + ' text-white shadow-md active:scale-95' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}
                      >
                        {canAfford ? '點點兌換' : '點數不足'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 兌換確認彈窗 */}
      {showRedeemModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-sm rounded-[3rem] overflow-hidden shadow-2xl relative">
            <button onClick={() => setShowRedeemModal(null)} className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full text-slate-400">
              <X className="w-5 h-5" />
            </button>

            {!redeemed ? (
              <div className="p-10 text-center">
                <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <Gift className="w-10 h-10 text-[#1a5d2e]" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tighter">確認兌換項目？</h3>
                <p className="text-slate-500 font-bold text-sm mb-8">{showRedeemModal.name}</p>
                <div className="bg-slate-50 p-6 rounded-2xl mb-8 flex items-center justify-center space-x-4">
                  <CoinIcon className="w-10 h-10" />
                  <span className={`text-4xl font-black ${showRedeemModal.isLimitedTime ? 'text-red-600' : 'text-[#1a5d2e]'}`}>{showRedeemModal.points}</span>
                </div>
                <button 
                  onClick={confirmRedeem} 
                  className={`w-full py-5 ${showRedeemModal.isLimitedTime ? 'bg-red-600' : 'bg-[#1a5d2e]'} text-white rounded-xl font-black text-lg shadow-lg active:scale-95 transition-all`}
                >
                  立即兌換
                </button>
              </div>
            ) : (
              <div className="p-10 text-center">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <QrCode className="w-10 h-10 text-[#1a5d2e]" />
                </div>
                <h3 className="text-2xl font-black text-[#1a5d2e] mb-8 tracking-tighter">兌換條碼已生成</h3>
                
                <div className="bg-white p-8 rounded-2xl border-4 border-[#1a5d2e] border-dashed mb-8 flex flex-col items-center">
                  <div className="space-y-1.5 mb-5">
                    {[1.2, 3.5, 2.3, 4.8, 2.1, 5.2, 2.8].map((w, i) => (
                      <div key={i} className="bg-slate-900 h-2.5 rounded-full" style={{ width: `${w * 20 + 30}px` }}></div>
                    ))}
                  </div>
                  <div className="text-base font-black text-slate-900 tracking-[0.4em] uppercase">EC-{showRedeemModal.id.toUpperCase()}-X99</div>
                </div>

                <div className="bg-amber-50 p-5 rounded-2xl flex items-start space-x-3 text-left mb-8 border border-amber-100">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                  <p className="text-[10px] text-amber-900 font-bold leading-tight">請直接向門市櫃台出示此畫面條碼完成兌換。逾期點數將於隔日退還。</p>
                </div>

                <button onClick={() => setShowRedeemModal(null)} className="w-full py-5 bg-[#1a5d2e] text-white rounded-xl font-black text-lg">
                  完成領取
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Mall;
