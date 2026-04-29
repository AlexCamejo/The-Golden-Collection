import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, PlusCircle, Info } from 'lucide-react';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';
import { DiagnosisResult } from '../services/geminiService';
import { calculateLaborTotal, calculatePartsTotal, calculateEstimatedTotal } from '../lib/calculations';

interface MechanicalResultProps {
  t: any;
  result: DiagnosisResult;
  selectedIssueIndex: number;
  setSelectedIssueIndex: (i: number) => void;
}

export const MechanicalResult: React.FC<MechanicalResultProps> = ({
  t,
  result,
  selectedIssueIndex,
  setSelectedIssueIndex
}) => {
  const issue = result.likelyIssues[selectedIssueIndex];

  return (
    <motion.div
      key="result-mechanical"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent tracking-[0.3em] font-bold">{t.diagnosticReport}</span>
        </div>
        <h3 className="text-4xl font-serif italic text-white/90 leading-tight border-l border-accent/20 pl-6">{result.summary}</h3>
      </div>

      <div className="space-y-4">
        <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{t.selectScenario}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {result.likelyIssues.map((issue, i) => (
            <button 
              key={i} 
              onClick={() => setSelectedIssueIndex(i)}
              className={cn(
                "text-left bg-white/[0.03] border p-8 rounded-xl space-y-4 hover:border-accent/20 transition-all group",
                selectedIssueIndex === i ? "border-accent/60 bg-accent/5 ring-1 ring-accent/20" : "border-white/10"
              )}
            >
              <div className="flex justify-between items-center">
                <span className="font-mono text-[10px] uppercase text-white/40">{t.probabilityIndex}: {issue.probability}</span>
                {selectedIssueIndex === i ? (
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                ) : (
                  <PlusCircle className="w-4 h-4 text-white/10 group-hover:text-accent/40" />
                )}
              </div>
              <h4 className="text-xl font-serif italic text-accent font-semibold">{issue.issue}</h4>
              <p className="text-sm text-white/60 leading-relaxed font-light line-clamp-2 group-hover:line-clamp-none transition-all">{issue.explanation}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{t.componentBreakdown}</h4>
          <span className="font-serif italic text-accent text-sm underline decoration-accent/20">{issue.issue}</span>
        </div>
        <div className="bg-white/[0.03] border border-white/10 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-white/[0.05] border-b border-white/10">
              <tr className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                <th className="p-4 md:p-6 font-normal underline decoration-accent/20">Component</th>
                <th className="p-4 md:p-6 font-normal">Urgency</th>
                <th className="p-4 md:p-6 font-normal text-right">Est. Cost</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-white/5">
              {issue.partsNeeded.map((part, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-4 md:p-6 font-serif italic text-lg text-white/90">{part.partName}</td>
                  <td className="p-4 md:p-6">
                    <span className={cn(
                      "font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border",
                      part.urgency === 'Immediate' ? 'text-red-400 border-red-500/20 bg-red-500/5 font-bold' : 
                      part.urgency === 'High' ? 'text-orange-400 border-orange-500/20' :
                      'text-white/40 border-white/10'
                    )}>
                      {part.urgency}
                    </span>
                  </td>
                  <td className="p-4 md:p-6 text-right font-mono text-accent text-lg">{part.estimatedCostRange}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end p-8 bg-white/[0.03] border border-white/10 rounded-xl gap-8">
        <div className="flex flex-wrap gap-12">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">{t.laborEstimation}</p>
              <p className="text-3xl font-serif italic text-white/90">
                {issue.laborEstimate.hours} <span className="text-lg opacity-40">Hours</span>
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/40 italic outline outline-1 outline-white/5 outline-offset-4 rounded">
              <Info className="w-3 h-3" />
              {t.complexity}: {issue.laborEstimate.typicalComplexity}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">{t.laborSubtotal} ($145/hr)</p>
              <p className="text-2xl font-serif italic text-white/70">
                ${calculateLaborTotal(issue.laborEstimate.hours).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">{t.partsSubtotal}</p>
              <p className="text-2xl font-serif italic text-white/70">
                ${calculatePartsTotal(issue.partsNeeded).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        <div className="text-right space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">{t.aggregatedQuote}</p>
          <p className="text-5xl font-serif text-accent font-light italic">
            ${calculateEstimatedTotal(issue).toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* AI Thinking Perspective */}
      <div className="pt-12 border-t border-white/10 space-y-8">
         <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">{t.systemTransparency}</span>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <div className="space-y-4">
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-accent border-b border-accent/20 pb-2">{t.technicalTransducer}</h5>
              <div className="text-sm text-white/50 italic leading-relaxed font-serif markdown-body">
                <Markdown>{result.aiThinking.interpretation}</Markdown>
              </div>
           </div>
           <div className="space-y-4">
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-accent border-b border-accent/20 pb-2">{t.ethicalHeuristic}</h5>
              <div className="text-sm text-white/50 italic leading-relaxed font-serif markdown-body">
                <Markdown>{result.aiThinking.ethicalReflection}</Markdown>
              </div>
           </div>
         </div>
      </div>
    </motion.div>
  );
};
