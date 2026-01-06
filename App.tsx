
import React, { useState, useEffect } from 'react';
import { 
  Recycle, 
  MapPin, 
  User, 
  Menu, 
  X,
  Camera,
  ShoppingBag
} from 'lucide-react';
import Hero from './components/Hero';
import StoreFinder from './components/StoreFinder';
import AIRecognition from './components/AIRecognition';
import OperationGuide from './components/OperationGuide';
import Dashboard from './components/Dashboard';
import Mall from './components/Mall';
import Logo from './components/Logo';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'ai' | 'dashboard' | 'mall'>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: '首頁', icon: Recycle },
    { id: 'map', label: '據點查詢', icon: MapPin },
    { id: 'ai', label: 'AI 辨識', icon: Camera },
    { id: 'mall', label: '環保商城', icon: ShoppingBag },
    { id: 'dashboard', label: '我的帳戶', icon: User },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <><Hero onNavigate={setActiveTab} /><OperationGuide /></>;
      case 'map': return <StoreFinder />;
      case 'ai': return <AIRecognition />;
      case 'mall': return <Mall />;
      case 'dashboard': return <Dashboard />;
      default: return <Hero onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-morphism shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <Logo className="w-10 h-10" />
            <span className="text-2xl font-black bg-gradient-to-r from-green-800 to-emerald-900 bg-clip-text text-transparent tracking-tighter">
              EcoCircle
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex items-center space-x-2 font-bold transition-all px-3 py-2 rounded-xl ${activeTab === item.id ? 'bg-green-800 text-white shadow-md' : 'text-slate-600 hover:text-green-800 hover:bg-green-50'}`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden pt-24 px-6 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-4">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id as any); setIsMenuOpen(false); }}
                className={`flex items-center space-x-4 p-4 rounded-2xl text-xl font-bold transition-all ${activeTab === item.id ? 'bg-green-800 text-white' : 'text-slate-800 bg-slate-50'}`}
              >
                <item.icon className="w-6 h-6" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow pt-10">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 mt-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <Logo className="w-12 h-12" />
                <span className="text-2xl font-black">EcoCircle</span>
              </div>
              <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
                結合先進 AI 辨識技術與全台連鎖通路點數系統，我們致力於建立一個永續、便利且充滿樂趣的資源回收新生態。
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer text-xs font-bold">FB</div>
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer text-xs font-bold">IG</div>
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer text-xs font-bold">LI</div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">快速連結</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="hover:text-green-500 cursor-pointer transition-colors">服務條款</li>
                <li className="hover:text-green-500 cursor-pointer transition-colors">隱私政策</li>
                <li className="hover:text-green-500 cursor-pointer transition-colors">合作夥伴</li>
                <li className="hover:text-green-500 cursor-pointer transition-colors">常見問題</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">聯繫我們</h4>
              <p className="text-slate-400 mb-2">service@ecocircle.com</p>
              <p className="text-slate-400 mb-2">0800-123-456</p>
              <p className="text-slate-400">台北市大安區敦化南路二段 123 號</p>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm font-medium">
            © 2025 EcoCircle Smart Recycling. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
