import React from 'react';
import { Copy, Download, Share2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface FooterProps {
  t: any;
  lang: 'en' | 'es';
  result: any;
  bodyResult: any;
  copyToClipboard: () => void;
  downloadReport: () => void;
  handleShare: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  t,
  lang,
  result,
  bodyResult,
  copyToClipboard,
  downloadReport,
  handleShare
}) => {
  return (
    <footer className="border-t border-white/10 py-12 px-6 md:px-12 mt-12 bg-[#141416]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        <div className="flex space-x-8 font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
          <span className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-green-500/40" />
            {lang === 'en' ? 'Processing: Active' : 'Procesamiento: Activo'}
          </span>
          <span className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-accent/40" />
            {lang === 'en' ? 'Ethics Filter: Enabled' : 'Filtro de Ética: Habilitado'}
          </span>
          <span>{lang === 'en' ? 'Source: OEM Standards 2026' : 'Fuente: Estándares OEM 2026'}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="text-right print:hidden mr-4">
            <p className="font-mono text-[9px] uppercase text-white/40">{lang === 'en' ? 'GOLDEN COLLECTION DATABASE' : 'BASE DE DATOS GOLDEN COLLECTION'}</p>
            <p className="font-mono text-[10px] text-accent/60 italic font-bold">PREV_EST.X.0.GC</p>
          </div>
          
          <button 
            onClick={copyToClipboard}
            disabled={!result}
            title={t.copyReport}
            className={cn(
              "bg-white/5 hover:bg-white/10 border border-white/20 p-3 rounded transition-all flex items-center gap-2",
              !result && "opacity-30 cursor-not-allowed"
            )}
          >
            <Copy className="w-3.5 h-3.5 text-accent" />
          </button>

          <button 
            onClick={downloadReport}
            disabled={!result}
            title={t.downloadReport}
            className={cn(
              "bg-white/5 hover:bg-white/10 border border-white/20 p-3 rounded transition-all flex items-center gap-2",
              !result && "opacity-30 cursor-not-allowed"
            )}
          >
            <Download className="w-3.5 h-3.5 text-accent" />
          </button>

          <button 
            onClick={handleShare}
            disabled={!result && !bodyResult}
            className={cn(
              "bg-accent hover:bg-accent/90 text-black border border-accent px-8 py-3 rounded text-[10px] uppercase tracking-[0.2em] transition-all font-bold flex items-center gap-2",
              (!result && !bodyResult) && "opacity-30 cursor-not-allowed"
            )}
          >
            <Share2 className="w-3.5 h-3.5" />
            {t.shareBtn}
          </button>
        </div>
      </div>
    </footer>
  );
};
