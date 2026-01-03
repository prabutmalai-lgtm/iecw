
import React from 'react';
import { ExternalLink, GraduationCap, Github, FileText, Globe } from 'lucide-react';

const resources = [
  {
    title: "Official Gemini Docs",
    desc: "Comprehensive guides on prompting, parameters, and API integration.",
    link: "https://ai.google.dev/docs",
    icon: FileText
  },
  {
    title: "AI Studio Cookbook",
    desc: "Community templates and prompt patterns for specific use cases.",
    link: "https://github.com/google-gemini/cookbook",
    icon: Github
  },
  {
    title: "Gemini Pricing Tier",
    desc: "Understand the free limits and pay-as-you-go model for production.",
    link: "https://ai.google.dev/pricing",
    icon: Globe
  }
];

const Resources: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="text-center space-y-4 mb-12">
        <GraduationCap className="mx-auto text-indigo-500" size={48} />
        <h2 className="text-3xl font-bold">Deepen Your Knowledge</h2>
        <p className="text-slate-400">Mastering AI Studio requires more than just prompts. Explore the core documentation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resources.map((res, i) => (
          <a 
            key={i}
            href={res.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-indigo-500/50 transition-all hover:-translate-y-1"
          >
            <res.icon className="text-slate-400 group-hover:text-indigo-400 mb-4 transition-colors" size={32} />
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
              {res.title}
              <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">{res.desc}</p>
          </a>
        ))}
      </div>

      <div className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-3xl p-8 mt-12 text-center">
        <h3 className="text-2xl font-bold mb-4">Ready to Start Building?</h3>
        <p className="text-slate-300 mb-6 max-w-xl mx-auto">
          Sign in to Google AI Studio today and start generating high-quality web applications using the same models that power the world's most advanced AI experiences.
        </p>
        <a 
          href="https://aistudio.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-600/20"
        >
          Open AI Studio Free <Globe size={20} />
        </a>
      </div>
    </div>
  );
};

export default Resources;
