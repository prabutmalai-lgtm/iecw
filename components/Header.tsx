
import React from 'react';
import { BookOpen, Sparkles, Terminal, Layout } from 'lucide-react';
import { Tab } from '../types';

interface HeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'guide' as Tab, label: 'How it Works', icon: BookOpen },
    { id: 'generator' as Tab, label: 'Prompt Generator', icon: Sparkles },
    { id: 'resources' as Tab, label: 'Pro Resources', icon: Layout },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20">
            <Terminal className="text-white" size={20} />
          </div>
          <span className="font-bold text-xl hidden sm:block">IECW</span>
        </div>

        <nav className="flex items-center bg-slate-900 rounded-full p-1 border border-slate-800">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === item.id 
                  ? 'bg-slate-100 text-slate-900 shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <item.icon size={16} />
              <span className="hidden md:inline">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a 
            href="https://aistudio.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Go to AI Studio
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
