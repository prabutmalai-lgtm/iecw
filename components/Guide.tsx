
import React from 'react';
import { 
  Key, 
  MousePointer2, 
  MessageSquare, 
  Code2, 
  Rocket, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

const steps = [
  {
    title: "Get your API Key",
    desc: "Visit the Google AI Studio dashboard and create a new project to generate your secure Gemini API key.",
    icon: Key,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "Select the Model",
    desc: "Choose 'Gemini 3 Flash' for fast development cycles or 'Gemini 3 Pro' for complex logical reasoning.",
    icon: MousePointer2,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "Draft your Prompt",
    desc: "Describe your website's layout, features, and tech stack (e.g., 'A minimalist portfolio using React and Tailwind').",
    icon: MessageSquare,
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    title: "Iterate & Refine",
    desc: "Use the System Instructions in AI Studio to define the AI's persona as an 'Expert Web Architect'.",
    icon: Code2,
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
  {
    title: "Export & Deploy",
    desc: "Click 'Get Code' in AI Studio to receive ready-to-use snippets in Python, JavaScript, or cURL.",
    icon: Rocket,
    color: "text-pink-400",
    bg: "bg-pink-400/10"
  }
];

const Guide: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className="group p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-slate-700 transition-all hover:shadow-xl hover:shadow-indigo-500/5">
            <div className={`w-12 h-12 ${step.bg} ${step.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <step.icon size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
              <span className="text-slate-500 font-mono text-sm">0{idx + 1}</span>
              {step.title}
            </h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              {step.desc}
            </p>
          </div>
        ))}
      </section>

      <section className="bg-slate-900 border border-slate-800 rounded-3xl p-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[100px] -z-10" />
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold">Why use AI Studio?</h2>
            <ul className="space-y-4">
              {[
                "Native multi-modal support (Images to UI)",
                "Zero-cost tier for development & testing",
                "Advanced System Instruction tuning",
                "Direct export to multiple languages"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={18} className="text-indigo-400" />
                  {item}
                </li>
              ))}
            </ul>
            <a 
              href="https://aistudio.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-950 font-bold rounded-xl hover:bg-slate-200 transition-colors"
            >
              Open AI Studio Dashboard <ExternalLink size={18} />
            </a>
          </div>
          <div className="flex-1 w-full max-w-md aspect-video bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-4">
               <span className="text-xs font-mono text-indigo-300">Preview: AI Studio Prompt Editor</span>
            </div>
            <div className="space-y-2 w-3/4">
               <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                 <div className="h-full bg-indigo-500 w-1/2 animate-pulse" />
               </div>
               <div className="h-2 w-2/3 bg-slate-700 rounded-full" />
               <div className="h-2 w-5/6 bg-slate-700 rounded-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Guide;
