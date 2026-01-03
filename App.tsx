
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  Code2, 
  ExternalLink, 
  Cpu, 
  Layout, 
  MousePointer2, 
  Terminal,
  ChevronRight,
  Info
} from 'lucide-react';
import Guide from './components/Guide';
import Generator from './components/Generator';
import Resources from './components/Resources';
import Header from './components/Header';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('guide');

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 md:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-indigo-400 mb-2">
            <Cpu size={18} />
            <span className="text-sm font-semibold uppercase tracking-wider">Empowering Women in Tech</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 leading-tight">
            IDHAYA ENGINEERING COLLEGE FOR WOMEN
          </h1>
          <p className="mt-4 text-slate-400 max-w-2xl text-lg">
            Harnessing the power of Google AI Studio to innovate, design, and build the future of technology.
          </p>
        </div>

        {activeTab === 'guide' && <Guide />}
        {activeTab === 'generator' && <Generator />}
        {activeTab === 'resources' && <Resources />}
      </main>

      <footer className="border-t border-slate-800 py-8 px-4 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg">IECW AI Hub</span>
          </div>
          <p className="text-slate-500 text-sm text-center md:text-right">
            © {new Date().getFullYear()} IDHAYA Engineering College for Women. Powered by Gemini API.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
