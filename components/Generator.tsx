
import React, { useState } from 'react';
import { Send, Copy, Check, Terminal, Eye, Code, Wand2, Loader2 } from 'lucide-react';
import { generateWebsiteStructure } from '../services/geminiService';
import { GeneratedCode } from '../types';

const Generator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GeneratedCode | null>(null);
  const [activeView, setActiveView] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
      const data = await generateWebsiteStructure(prompt);
      setResult(data);
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="lg:col-span-4 space-y-6">
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
          <label className="block text-sm font-medium text-slate-400 mb-2">Your Website Idea</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A dark themed SaaS landing page for a coffee subscription service with a pricing table..."
            className="w-full h-40 bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none transition-all"
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/10"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Wand2 size={20} />}
            {isLoading ? 'Architecting...' : 'Generate Blueprints'}
          </button>
        </div>

        <div className="p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
          <h4 className="font-bold flex items-center gap-2 mb-2 text-indigo-300">
            <Terminal size={18} />
            Pro Tip
          </h4>
          <p className="text-sm text-indigo-200/70 leading-relaxed">
            AI Studio works best when you provide a "System Instruction". Try asking Gemini to act as a 
            <strong> "Senior UI/UX Engineer specialized in accessibility"</strong> for better results.
          </p>
        </div>
      </div>

      <div className="lg:col-span-8">
        {!result && !isLoading && (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-800 rounded-3xl text-slate-500">
            <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mb-4">
              <Code size={32} />
            </div>
            <p className="text-lg font-medium">Draft your ideas on the left</p>
            {/* Updated model name in UI to reflect the complex task model choice */}
            <p className="text-sm">Real-time code generation powered by Gemini 3 Pro</p>
          </div>
        )}

        {isLoading && (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 border border-slate-800 bg-slate-900/50 rounded-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent" />
            <Loader2 className="animate-spin text-indigo-500 mb-4" size={48} />
            <p className="text-xl font-bold animate-pulse">Analysing UI patterns...</p>
            <p className="text-slate-500 mt-2">Connecting to Google AI Studio...</p>
          </div>
        )}

        {result && !isLoading && (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden flex flex-col h-full shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveView('preview')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Eye size={16} /> Preview
                </button>
                <button
                  onClick={() => setActiveView('code')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'code' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Code size={16} /> Code
                </button>
              </div>
              <button
                onClick={() => handleCopy(activeView === 'preview' ? result.html : JSON.stringify(result, null, 2))}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition-colors border border-slate-700"
              >
                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-slate-950 p-6 min-h-[500px]">
              {activeView === 'preview' ? (
                <div className="bg-white rounded-xl overflow-hidden shadow-inner h-full">
                  <iframe
                    title="preview"
                    className="w-full h-full min-h-[450px]"
                    srcDoc={`
                      <html>
                        <head>
                          <script src="https://cdn.tailwindcss.com"></script>
                          <style>${result.css}</style>
                        </head>
                        <body>
                          ${result.html}
                          <script>${result.js}</script>
                        </body>
                      </html>
                    `}
                  />
                </div>
              ) : (
                <pre className="code-font text-sm text-indigo-300 leading-relaxed whitespace-pre-wrap">
                  {`<!-- HTML -->\n${result.html}\n\n/* CSS */\n${result.css}\n\n// JS\n${result.js}`}
                </pre>
              )}
            </div>
            
            <div className="p-4 bg-slate-950/50 border-t border-slate-800">
               <p className="text-xs text-slate-500 italic">
                 <strong>AI Reflection:</strong> {result.explanation}
               </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Generator;
