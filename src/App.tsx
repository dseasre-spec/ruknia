/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Play, Newspaper, ChevronLeft, Share2, Bell, Home, Search, User, X } from 'lucide-react';

// --- Types ---

type Tab = 'live' | 'news';

interface NewsItem {
  id: string;
  title: string;
  image: string;
  time: string;
}

interface Match {
  id: string;
  title: string;
  thumbnail: string;
  isLive: boolean;
}

// --- Mock Data ---

const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    title: 'شاهد ملخص مباراة العراق والنرويج',
    image: 'https://picsum.photos/seed/iraq1/400/300',
    time: 'منذ ساعتين',
  },
  {
    id: '2',
    title: 'المؤتمر الصحفي لمدرب المنتخب العراقي',
    image: 'https://picsum.photos/seed/iraq2/400/300',
    time: 'منذ 4 ساعات',
  },
  {
    id: '3',
    title: 'ابرز توقعات نجوم كرة القدم لكأس العالم 2026',
    image: 'https://picsum.photos/seed/iraq3/400/300',
    time: 'منذ 6 ساعات',
  },
];

const MATCHES: Match[] = [
  {
    id: 'm1',
    title: 'بث مباراة العراق والنرويج',
    thumbnail: 'https://picsum.photos/seed/match1/800/450',
    isLive: true,
  },
];

// --- Components ---

const Logo = () => (
  <div className="flex items-center gap-2">
    {/* Replace the div below with an <img> tag for your logo */}
    {/* <img src="/logo.png" alt="Logo" className="h-8 w-auto" /> */}
    <span className="text-2xl font-black text-green-500 tracking-tighter">ركنية</span>
    <div className="w-8 h-1.5 bg-green-500 rounded-full mt-1.5" />
  </div>
);

const Sidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
        />
        <motion.div 
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          className="fixed top-0 right-0 bottom-0 w-64 bg-[#1a1a1a] z-[101] p-6 shadow-2xl border-l border-white/5"
        >
          <div className="flex justify-between items-center mb-12">
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full">
              <X className="w-6 h-6 text-green-500" />
            </button>
            <span className="text-xl font-bold text-green-500">القائمة</span>
          </div>
          
          <nav className="space-y-6">
            {['الرئيسية', 'البث المباشر', 'الأخبار', 'النتائج', 'الإعدادات'].map((item) => (
              <button key={item} className="w-full text-right text-lg font-medium text-gray-300 hover:text-green-500 transition-colors">
                {item}
              </button>
            ))}
          </nav>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

const Header = ({ onMenuClick }: { onMenuClick: () => void }) => (
  <header className="flex items-center justify-between px-4 py-4 bg-[#121212] sticky top-0 z-50">
    <button 
      onClick={onMenuClick}
      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
    >
      <Menu className="w-6 h-6 text-green-500" />
    </button>
    
    <Logo />
  </header>
);

const NewsCard = ({ item }: { item: NewsItem; key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex gap-4 p-4 bg-[#1e1e1e] rounded-xl mb-3 cursor-pointer hover:bg-[#2a2a2a] transition-colors border border-white/5"
  >
    <div className="flex-1 text-right">
      <h3 className="text-white font-medium leading-snug mb-2">{item.title}</h3>
      <span className="text-gray-500 text-xs">{item.time}</span>
    </div>
    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-800">
      <img 
        src={item.image} 
        alt={item.title} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
  </motion.div>
);

const LiveMatchCard = ({ match, onClick }: { match: Match; onClick: () => void; key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    onClick={onClick}
    className="relative aspect-video rounded-2xl overflow-hidden mb-6 cursor-pointer group shadow-xl"
  >
    <img 
      src={match.thumbnail} 
      alt={match.title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
    
    {match.isLive && (
      <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider animate-pulse">
        <div className="w-1.5 h-1.5 bg-white rounded-full" />
        مباشر
      </div>
    )}
    
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 transform scale-90 group-hover:scale-100 transition-transform">
        <Play className="w-8 h-8 text-black fill-black ml-1" />
      </div>
    </div>

    <div className="absolute bottom-4 right-4 left-4 text-right">
      <h2 className="text-xl font-bold text-white drop-shadow-md">{match.title}</h2>
    </div>
  </motion.div>
);

const MatchDetail = ({ match, onBack }: { match: Match; onBack: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, x: 100 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 100 }}
    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    className="fixed inset-0 bg-[#121212] z-[60] flex flex-col"
  >
    <div className="flex items-center justify-between p-4 border-b border-white/5">
      <div className="flex gap-4">
        <button className="p-2 text-gray-400 hover:text-white transition-colors"><Share2 className="w-5 h-5" /></button>
        <button className="p-2 text-gray-400 hover:text-white transition-colors"><Bell className="w-5 h-5" /></button>
      </div>
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold text-white">{match.title}</h1>
        <button 
          onClick={onBack}
          className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>

    <div className="p-4 flex-1 overflow-y-auto">
      <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden mb-6 relative group shadow-2xl">
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-2xl shadow-green-500/30">
            <Play className="w-10 h-10 text-black fill-black ml-1" />
          </div>
        </div>
        <img 
          src={match.thumbnail} 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="text-center py-20">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-8xl font-black text-white/5 select-none tracking-tighter"
        >
          slide1
        </motion.h2>
      </div>
    </div>
  </motion.div>
);

const BottomNav = () => (
  <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#1a1a1a]/80 backdrop-blur-lg border-t border-white/5 px-8 py-4 flex justify-between items-center z-40">
    <button className="text-green-500 flex flex-col items-center gap-1">
      <Home className="w-6 h-6" />
      <span className="text-[10px] font-bold">الرئيسية</span>
    </button>
    <button className="text-gray-500 flex flex-col items-center gap-1 hover:text-green-500 transition-colors">
      <Search className="w-6 h-6" />
      <span className="text-[10px] font-bold">بحث</span>
    </button>
    <button className="text-gray-500 flex flex-col items-center gap-1 hover:text-green-500 transition-colors">
      <Newspaper className="w-6 h-6" />
      <span className="text-[10px] font-bold">الأخبار</span>
    </button>
    <button className="text-gray-500 flex flex-col items-center gap-1 hover:text-green-500 transition-colors">
      <User className="w-6 h-6" />
      <span className="text-[10px] font-bold">حسابي</span>
    </button>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('live');
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-green-500/30" dir="rtl">
      {/* Mobile Container Mockup */}
      <div className="max-w-md mx-auto min-h-screen bg-[#121212] shadow-[0_0_100px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col">
        
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        {/* Tabs */}
        <div className="flex border-b border-white/5 px-4 bg-[#121212] sticky top-[72px] z-40">
          <button 
            onClick={() => setActiveTab('live')}
            className={`flex-1 py-4 text-center relative transition-colors ${activeTab === 'live' ? 'text-white' : 'text-gray-500'}`}
          >
            <span className="font-bold text-sm">البث المباشر</span>
            {activeTab === 'live' && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"
              />
            )}
          </button>
          <button 
            onClick={() => setActiveTab('news')}
            className={`flex-1 py-4 text-center relative transition-colors ${activeTab === 'news' ? 'text-white' : 'text-gray-500'}`}
          >
            <span className="font-bold text-sm">آخر الأخبار</span>
            {activeTab === 'news' && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"
              />
            )}
          </button>
        </div>

        {/* Content */}
        <main className="p-4 flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'live' ? (
              <motion.div 
                key="live"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {MATCHES.map(match => (
                  <LiveMatchCard 
                    key={match.id} 
                    match={match} 
                    onClick={() => setSelectedMatch(match)}
                  />
                ))}
                
                {/* Placeholder Slides from Screen 1 */}
                <div className="space-y-4">
                  {[1, 2].map(i => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 0.98 }}
                      className="aspect-[4/3] bg-[#fef9c3] rounded-[2.5rem] flex items-center justify-center overflow-hidden shadow-lg"
                    >
                      <h2 className="text-7xl font-black text-green-500 tracking-tighter select-none">slide 1</h2>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="news"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {/* Featured News Placeholder from Screen 2 */}
                <div className="aspect-video bg-gradient-to-br from-teal-400 to-emerald-600 rounded-2xl mb-6 shadow-2xl relative overflow-hidden group">
                   <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>
                
                <div className="space-y-1">
                  {NEWS_ITEMS.map(item => (
                    <NewsCard key={item.id} item={item} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <BottomNav />

        {/* Match Detail Overlay */}
        <AnimatePresence>
          {selectedMatch && (
            <MatchDetail 
              match={selectedMatch} 
              onBack={() => setSelectedMatch(null)} 
            />
          )}
        </AnimatePresence>

        {/* Extra padding for bottom nav */}
        <div className="h-24" />
      </div>
    </div>
  );
}
