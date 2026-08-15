import React from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  HelpCircle, 
  Database, 
  Download, 
  Globe2, 
  Info,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { EssayMetrics } from '../types';

interface HeaderProps {
  metrics: EssayMetrics | null;
  isESLMode: boolean;
  onToggleESL: () => void;
  onOpenBenchmark: () => void;
  onOpenReport: () => void;
  onOpenGuide: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  metrics,
  isESLMode,
  onToggleESL,
  onOpenBenchmark,
  onOpenReport,
  onOpenGuide,
}) => {
  return (
    <header className="bg-[#FDFDFB] border-b border-[#D1D1CF] text-[#1A1A1A] sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Title matching Editorial Aesthetic */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs tracking-[0.2em] font-bold uppercase text-[#1A1A1A]">
              Veritas Engine
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#1A1A1A] text-white font-semibold">
              v2.4
            </span>
          </div>
          <div className="h-4 w-[1px] bg-[#D1D1CF] hidden sm:block"></div>
          <span className="text-xs italic font-serif text-[#666] hidden sm:inline">
            Admissions Stylometric Forensic Analysis
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Dataset Coverage Metadata Tag */}
          <div className="hidden lg:flex flex-col items-end text-right pr-2">
            <span className="text-[9px] uppercase tracking-widest text-[#777]">Dataset Coverage</span>
            <span className="text-[11px] font-medium text-[#222]">Humanities / STEM / ESL-Calibrated</span>
          </div>

          <div className="h-6 w-[1px] bg-[#D1D1CF] hidden lg:block"></div>

          {/* ESL Bias Safeguard Toggle */}
          <button
            id="esl-toggle-btn"
            onClick={onToggleESL}
            title="Adjusts sensitivity for formulaic academic English and non-native TOEFL/IELTS test-prep structures"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-widest font-bold border transition-all cursor-pointer ${
              isESLMode
                ? 'bg-[#F27D26] border-[#F27D26] text-white'
                : 'border-[#D1D1CF] bg-white text-[#555] hover:border-[#1A1A1A] hover:text-[#1A1A1A]'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">ESL Safeguard:</span>
            <span>{isESLMode ? 'Active' : 'Off'}</span>
          </button>

          {/* Dataset & Benchmark Modal Button */}
          <button
            id="benchmark-modal-btn"
            onClick={onOpenBenchmark}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] bg-transparent hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
          >
            <Database className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">540-Essay Benchmark</span>
            <span className="sm:hidden">Benchmark</span>
          </button>

          {/* Guide / How it Works Button */}
          <button
            id="guide-btn"
            onClick={onOpenGuide}
            className="p-1.5 border border-[#D1D1CF] text-[#555] hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors cursor-pointer"
            title="How this detector works (Signals, Perplexity, Burstiness)"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Export Report Button */}
          {metrics && metrics.totalSentences > 0 && (
            <button
              id="export-report-btn"
              onClick={onOpenReport}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Generate Audit PDF</span>
              <span className="md:hidden">PDF</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
