import React from 'react';
import { motion } from 'motion/react';
import { BrainCircuit } from 'lucide-react';

interface EmptyStateProps {
  t: any;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ t }) => {
  return (
    <motion.div
      key="empty"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full border border-white/10 bg-white/[0.01] rounded-2xl flex flex-col items-center justify-center text-center p-12 space-y-4"
    >
      <div className="w-20 h-20 rounded-full bg-accent/5 flex items-center justify-center border border-accent/10">
        <BrainCircuit className="w-8 h-8 text-accent opacity-40" />
      </div>
      <div className="space-y-1">
        <p className="text-white/20 font-serif italic text-xl">
          {t.waitingInput}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-white/20">{t.systemStandby}</p>
      </div>
    </motion.div>
  );
};
