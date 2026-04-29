import React from 'react';
import { Wrench, Globe } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps {
  t: any;
  lang: 'en' | 'es';
  setLang: (lang: 'en' | 'es') => void;
  isAnalyzing: boolean;
}

export const Header: React.FC<HeaderProps> = ({ t, lang, setLang, isAnalyzing }) => {
  return (
    <header className="border-b border-white/10 py-8 px-6 md:px-12 flex flex-col md:flex-row justify-between items-end gap-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Wrench className="w-4 h-4 text-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{t.tagline}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-light tracking-tight font-serif italic cursor-default">
          The Golden <span className="text-accent italic font-light">Collection</span>
        </h1>
      </div>
      
      <div className="flex flex-col items-end gap-4">
        {/* Language Toggle */}
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
          <Globe className="w-3 h-3 text-white/40 ml-2" />
          <button 
            onClick={() => setLang('en')}
            className={cn("px-3 py-1 rounded text-[10px] uppercase tracking-widest transition-all", lang === 'en' ? "bg-accent text-bg font-bold" : "text-white/40 hover:text-white")}
          >EN</button>
          <button 
            onClick={() => setLang('es')}
            className={cn("px-3 py-1 rounded text-[10px] uppercase tracking-widest transition-all", lang === 'es' ? "bg-accent text-bg font-bold" : "text-white/40 hover:text-white")}
          >ES</button>
        </div>

        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">{t.status}:</span>
            <span className={cn(
              "font-mono text-[10px] px-2 py-0.5 border border-white/20 rounded uppercase tracking-widest",
              isAnalyzing ? "text-accent animate-pulse" : "text-white/20"
            )}>
              {isAnalyzing ? t.processing : t.idle}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
