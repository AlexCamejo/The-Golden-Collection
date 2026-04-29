import React from 'react';
import { motion } from 'motion/react';

interface AnalyzingStateProps {
  t: any;
}

export const AnalyzingState: React.FC<AnalyzingStateProps> = ({ t }) => {
  return (
    <motion.div
      key="analyzing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full border border-white/10 bg-white/[0.02] rounded-2xl p-12 flex flex-col justify-center space-y-12"
    >
      <div className="space-y-4">
        <div className="flex justify-between items-center font-mono text-[10px] uppercase tracking-widest text-white/40">
          <span>{t.processing}</span>
          <span className="text-accent animate-pulse">9.2 GFLOPs / s</span>
        </div>
        <div className="h-[2px] bg-bg w-full overflow-hidden rounded-full font-mono">
          <motion.div 
            className="h-full bg-accent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          t.analyzingAcoustic,
          'Chassis vibration modeling...', 
          'Cross-referencing labor matrices...', 
          'Ethical heuristic audit...'
        ].map((text, i) => (
          <motion.div 
            key={text}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flex items-center gap-3"
          >
            <div className="w-1 h-1 rounded-full bg-accent" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">{text}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
