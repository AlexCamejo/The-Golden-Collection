/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback, useMemo } from 'react';
import { AnimatePresence } from 'motion/react';
import { AlertTriangle } from 'lucide-react';
import { cn, isValidVin } from './lib/utils';
import { 
  diagnoseCarProblem, 
  decodeVin,
  type DiagnosisResult, 
  type VehicleInfo 
} from './services/geminiService';
import { translations } from './constants/translations';
import { calculateEstimatedTotal } from './lib/calculations';

// Components
import { Header } from './components/Header';
import { VehicleForm } from './components/VehicleForm';
import { MechanicalInput } from './components/MechanicalInput';
import { MechanicalResult } from './components/MechanicalResult';
import { AnalyzingState } from './components/AnalyzingState';
import { EmptyState } from './components/EmptyState';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const t = useMemo(() => translations[lang], [lang]);

  // Common State
  const [vehicle, setVehicle] = useState<VehicleInfo>({ year: '', make: '', model: '' });
  const [vin, setVin] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDecoding, setIsDecoding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mechanical State
  const [description, setDescription] = useState('');
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [selectedIssueIndex, setSelectedIssueIndex] = useState(0);

  const handleVinChange = useCallback(async (v: string) => {
    const upperVin = v.toUpperCase();
    setVin(upperVin);
    
    if (upperVin.length === 17 && isValidVin(upperVin)) {
      setIsDecoding(true);
      try {
        const decoded = await decodeVin(upperVin);
        if (decoded) setVehicle(decoded);
      } catch (err) {
        console.error("VIN decoding failed:", err);
      } finally {
        setIsDecoding(false);
      }
    }
  }, []);

  const handleDiagnose = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !vehicle.year || !vehicle.make || !vehicle.model) return;
    if (vin && !isValidVin(vin)) {
      setError(lang === 'en' ? 'Invalid VIN format.' : 'Formato de VIN inválido.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResult(null);
    setSelectedIssueIndex(0);
    try {
      const data = await diagnoseCarProblem(description, { ...vehicle, vin }, lang);
      setResult(data);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : String(err);
      setError(lang === 'en' 
        ? `System malfunction: ${errorMessage}. Please try again.` 
        : `Fallo del sistema: ${errorMessage}. Por favor, inténtelo de nuevo.`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleShare = async () => {
    if (!result) return;
    
    const issue = result.likelyIssues[selectedIssueIndex];
    const partsText = issue.partsNeeded.map(p => `• ${p.partName} (${p.estimatedCostRange})`).join('\n');
    const total = calculateEstimatedTotal(issue);
    const shareText = `
--- THE GOLDEN COLLECTION ---
VEHICLE: ${vehicle.year} ${vehicle.make} ${vehicle.model}
DIAGNOSIS: ${issue.issue}
SUMMARY: ${issue.explanation}

PARTS REQUIRED:
${partsText}

LABOR: ${issue.laborEstimate.hours}
ESTIMATED TOTAL: $${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}
---------------------------
    `.trim();

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Vehicle Diagnostic Estimate', text: shareText });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = async () => {
    if (!result) return;
    const issue = result.likelyIssues[selectedIssueIndex];
    const total = calculateEstimatedTotal(issue);
    const text = `THE GOLDEN COLLECTION - DIAGNOSTIC ESTIMATE\nVehicle: ${vehicle.year} ${vehicle.make} ${vehicle.model}\nIssue: ${issue.issue}\nEstimated Investment: $${total.toLocaleString()}`;
    
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const downloadReport = () => {
    if (!result) return;
    const issue = result.likelyIssues[selectedIssueIndex];
    const total = calculateEstimatedTotal(issue);
    const date = new Date().toLocaleDateString();
    
    const content = `
THE GOLDEN COLLECTION // MIAMI, FL
DIAGNOSTIC WORK ORDER
====================================
DATE: ${date}
VEHICLE: ${vehicle.year} ${vehicle.make} ${vehicle.model}
VIN: ${vin || 'N/A'}

DIAGNOSIS: ${issue.issue}
CONFIDENCE: ${issue.probability}
SUMMARY: ${issue.explanation}

CURATED PARTS LIST:
${issue.partsNeeded.map(p => `- ${p.partName} (${p.estimatedCostRange})`).join('\n')}

ESTIMATED TOTAL INVESTMENT: $${total.toLocaleString()}

------------------------------------
THE GOLDEN COLLECTION - PREV_EST.X.0.GC
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `GC_Report_${vehicle.make || 'Vehicle'}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const isFormValid = Boolean(vehicle.year && vehicle.make && vehicle.model && description.trim());

  return (
    <div className="min-h-screen bg-bg text-white font-sans selection:bg-accent selection:text-bg">
      <div className="h-1 bg-accent/20 w-full" />

      <Header t={t} lang={lang} setLang={setLang} isAnalyzing={isAnalyzing} />

      <main className="max-w-7xl mx-auto py-12 px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        <section className="lg:col-span-4 flex flex-col gap-8">
          <VehicleForm 
            t={t} 
            vehicle={vehicle} 
            setVehicle={setVehicle} 
            vin={vin} 
            handleVinChange={handleVinChange} 
            isDecoding={isDecoding} 
            isValidVin={isValidVin} 
          />

          <MechanicalInput 
            t={t}
            description={description}
            setDescription={setDescription}
            isAnalyzing={isAnalyzing}
            handleDiagnose={handleDiagnose}
            isFormValid={isFormValid}
          />

          <div className="bg-red-900/10 border border-red-500/10 p-6 rounded-lg space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-widest text-red-400 flex items-center gap-2">
              <AlertTriangle className="w-3 h-3" />
              {t.pricingGuard}
            </p>
            <p className="text-xs text-red-100/40 italic leading-relaxed">
              {t.pricingGuardPara}
            </p>
          </div>

          {error && (
            <div className="p-6 border border-red-500/20 bg-red-500/5 rounded-lg text-red-200/80 font-mono text-xs italic">
              {error}
            </div>
          )}
        </section>

        {/* Right Column: Results */}
        <section className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!isAnalyzing && !result && <EmptyState t={t} />}
            {isAnalyzing && <AnalyzingState t={t} />}
            {result && !isAnalyzing && (
              <MechanicalResult 
                t={t} 
                result={result} 
                selectedIssueIndex={selectedIssueIndex} 
                setSelectedIssueIndex={setSelectedIssueIndex} 
              />
            )}
          </AnimatePresence>
        </section>
      </main>

      <Footer 
        t={t} 
        lang={lang} 
        result={result} 
        bodyResult={null}
        copyToClipboard={copyToClipboard} 
        downloadReport={downloadReport} 
        handleShare={handleShare} 
      />
    </div>
  );
}
