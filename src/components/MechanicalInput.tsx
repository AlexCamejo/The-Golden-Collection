import React from 'react';
import { motion } from 'motion/react';
import { Car, Loader2, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface MechanicalInputProps {
  t: any;
  description: string;
  setDescription: (d: string) => void;
  isAnalyzing: boolean;
  handleDiagnose: (e: React.FormEvent) => void;
  isFormValid: boolean;
}

export const MechanicalInput: React.FC<MechanicalInputProps> = ({
  t,
  description,
  setDescription,
  isAnalyzing,
  handleDiagnose,
  isFormValid
}) => {
  return (
    <motion.div 
      key="mechanical-input"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="space-y-4">
        <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{t.problemDescribeTitle}</label>
        <form onSubmit={handleDiagnose} className="space-y-6">
          <div className="relative group">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.problemPlaceholder}
              className="w-full h-80 p-8 bg-white/[0.03] border border-white/10 rounded-xl focus:outline-none focus:border-accent/40 transition-all resize-none text-xl leading-relaxed font-serif italic placeholder:opacity-20 placeholder:font-sans placeholder:not-italic"
              disabled={isAnalyzing}
            />
            <div className="absolute bottom-4 right-4 opacity-5 group-hover:opacity-20 transition-opacity pointer-events-none">
              <Car className="w-12 h-12" />
            </div>
          </div>

          <button
            type="submit"
            disabled={isAnalyzing || !isFormValid}
            className={cn(
              "w-full py-5 text-xs font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-3 transition-all rounded-lg",
              "bg-accent/10 text-accent hover:bg-accent hover:text-bg border border-accent/30",
              (isAnalyzing || !isFormValid) && "opacity-30 cursor-not-allowed"
            )}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t.analyzingAcoustic}
              </>
            ) : (
              <>
                {t.initDiagnosis}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
};
