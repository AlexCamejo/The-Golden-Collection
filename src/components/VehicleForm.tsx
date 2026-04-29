import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { VehicleInfo } from '../services/geminiService';

interface VehicleFormProps {
  t: any;
  vehicle: VehicleInfo;
  setVehicle: (v: VehicleInfo) => void;
  vin: string;
  handleVinChange: (v: string) => void;
  isDecoding: boolean;
  isValidVin: (v: string) => boolean;
}

export const VehicleForm: React.FC<VehicleFormProps> = ({ 
  t, 
  vehicle, 
  setVehicle, 
  vin, 
  handleVinChange, 
  isDecoding, 
  isValidVin 
}) => {
  return (
    <div className="space-y-4">
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{t.vehicleSpec}</label>
      <div className="grid grid-cols-3 gap-2">
        <div className="relative group">
          <input
            type="text"
            placeholder={t.year}
            value={vehicle.year}
            onChange={(e) => setVehicle({ ...vehicle, year: e.target.value })}
            className="w-full bg-white/[0.03] border border-white/10 p-3 rounded-lg text-xs placeholder:opacity-20 focus:border-accent/40"
          />
          {vehicle.year && vin.length === 17 && isValidVin(vin) && (
            <div className="absolute -top-2 -right-1 bg-accent text-bg px-1 rounded-[2px] pointer-events-none scale-75 origin-bottom-right">
              <CheckCircle2 className="w-3 h-3" />
            </div>
          )}
        </div>
        <div className="relative group">
          <input
            type="text"
            placeholder={t.make}
            value={vehicle.make}
            onChange={(e) => setVehicle({ ...vehicle, make: e.target.value })}
            className="w-full bg-white/[0.03] border border-white/10 p-3 rounded-lg text-xs placeholder:opacity-20 focus:border-accent/40"
          />
        </div>
        <div className="relative group">
          <input
            type="text"
            placeholder={t.model}
            value={vehicle.model}
            onChange={(e) => setVehicle({ ...vehicle, model: e.target.value })}
            className="w-full bg-white/[0.03] border border-white/10 p-3 rounded-lg text-xs placeholder:opacity-20 focus:border-accent/40"
          />
        </div>
      </div>
      <div className="relative">
        <input
          type="text"
          placeholder={t.vin}
          value={vin}
          maxLength={17}
          onChange={(e) => handleVinChange(e.target.value)}
          className={cn(
            "w-full bg-white/[0.03] border p-3 rounded-lg text-xs font-mono tracking-widest placeholder:opacity-20 focus:border-accent/40 uppercase",
            vin && !isValidVin(vin) && vin.length === 17 ? "border-red-500/50" : "border-white/10"
          )}
        />
        {isDecoding && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-accent animate-pulse font-mono">DECODING...</span>
        )}
        {vin && !isValidVin(vin) && vin.length === 17 && !isDecoding && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-red-400 uppercase font-mono">{t.invalidVin}</span>
        )}
      </div>
    </div>
  );
};
