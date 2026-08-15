import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  FileText, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Globe2 
} from 'lucide-react';
import { SentenceAnalysis, EssayMetrics } from '../types';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  metrics: EssayMetrics | null;
  sentences: SentenceAnalysis[];
  isESLMode: boolean;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  metrics,
  sentences,
  isESLMode,
}) => {
  if (!isOpen || !metrics) return null;

  const handlePrint = () => {
    window.print();
  };

  const flaggedSentences = sentences.filter(s => s.overallAiProbability >= 35);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto print:p-0 print:bg-white">
      <div className="bg-[#FDFDFB] print:bg-white text-[#1A1A1A] border border-[#D1D1CF] print:border-none w-full max-w-4xl max-h-[90vh] print:max-h-none flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header Bar */}
        <div className="p-4 sm:p-6 border-b border-[#D1D1CF] flex items-center justify-between bg-white print:bg-white">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 border border-[#1A1A1A] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">
                Admissions Stylometric Forensic Audit
              </h2>
              <p className="text-xs font-serif italic text-[#666]">
                Official Committee Report • Grounded Multi-Signal Linguistic Evidence
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 print:hidden">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 border border-[#D1D1CF] text-[#666] hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Report Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 print:overflow-visible">
          
          {/* Executive Summary Card */}
          <div className="p-5 bg-white border border-[#D1D1CF]">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4 pb-4 border-b border-[#E5E5E3]">
              <div>
                <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#F27D26]">
                  Executive Finding
                </span>
                <h3 className="text-2xl font-serif text-[#1A1A1A] capitalize mt-0.5">
                  {metrics.classification.replace(/_/g, ' ')}
                </h3>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-4xl font-serif text-[#1A1A1A]">
                    {metrics.overallAiScore}%
                  </div>
                  <div className="text-[8px] uppercase tracking-widest text-[#777]">
                    Machine Index
                  </div>
                </div>
                <div className="text-right pl-4 border-l border-[#D1D1CF]">
                  <div className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">
                    {metrics.confidenceTier}
                  </div>
                  <div className="text-[8px] uppercase tracking-widest text-[#777]">
                    Confidence
                  </div>
                </div>
              </div>
            </div>

            <p className="text-sm font-serif italic text-[#333] leading-relaxed">
              {metrics.executiveSummary}
            </p>

            {isESLMode && (
              <div className="mt-3 pt-3 border-t border-[#E5E5E3] flex items-center gap-2 text-xs text-[#B45309]">
                <Globe2 className="w-3.5 h-3.5 shrink-0" />
                <span className="font-serif">
                  ESL / Academic Safeguard Lens was active during this audit: formal connector markers were decoupled from penalty models.
                </span>
              </div>
            )}
          </div>

          {/* Quantitative Corpus Metrics Table */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-2.5">
              Empirical Corpus Stylometrics
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 bg-white border border-[#D1D1CF]">
                <span className="text-[9px] uppercase tracking-wider text-[#777] block">Length Metrics</span>
                <span className="font-serif font-bold text-base text-[#1A1A1A]">{metrics.totalWords} words / {metrics.totalSentences} sentences</span>
              </div>
              <div className="p-3.5 bg-white border border-[#D1D1CF]">
                <span className="text-[9px] uppercase tracking-wider text-[#777] block">Burstiness (CV)</span>
                <span className="font-serif font-bold text-base text-[#1A1A1A]">{metrics.burstinessCV} (Norm: &gt;0.45)</span>
              </div>
              <div className="p-3.5 bg-white border border-[#D1D1CF]">
                <span className="text-[9px] uppercase tracking-wider text-[#777] block">Lexical Richness</span>
                <span className="font-serif font-bold text-base text-[#1A1A1A]">TTR {metrics.lexicalTTR} / Hapax {metrics.hapaxRatio}</span>
              </div>
              <div className="p-3.5 bg-white border border-[#D1D1CF]">
                <span className="text-[9px] uppercase tracking-wider text-[#777] block">Sensory Grounding</span>
                <span className="font-serif font-bold text-base text-[#1A1A1A]">{metrics.specificityIndex}% Specificity</span>
              </div>
            </div>
          </div>

          {/* Sentence-by-Sentence Evidence Audit */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-2.5">
              Itemized Forensic Evidence Log ({flaggedSentences.length} flagged of {sentences.length} total)
            </h4>

            {flaggedSentences.length === 0 ? (
              <div className="p-4 bg-white border border-[#D1D1CF] text-xs font-serif italic text-[#444]">
                All passages in this submission reflect authentic organic human cadence, dynamic lexical surprisal, and an absence of stock machine admissions tropes.
              </div>
            ) : (
              <div className="space-y-3">
                {flaggedSentences.map((s) => (
                  <div 
                    key={s.index} 
                    className="p-4 bg-white border-l-2 border-l-[#F27D26] border-y border-r border-[#D1D1CF] text-xs"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono font-bold text-xs text-[#1A1A1A]">
                        Sentence § {s.index + 1} ({s.wordCount} words)
                      </span>
                      <span className="font-mono font-bold text-[#F27D26] text-xs">
                        {s.overallAiProbability}% Machine Likelihood
                      </span>
                    </div>
                    <p className="font-serif italic text-sm text-[#1A1A1A] mb-2 leading-relaxed bg-[#FDFDFB] p-2 border border-[#E5E5E3]">
                      "{s.text}"
                    </p>
                    <div className="text-[11px] text-[#555] font-serif">
                      <strong className="font-sans font-bold uppercase tracking-wider text-[9px] text-[#1A1A1A]">Forensic Reason:</strong> {s.primaryReason}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actionable Admissions Guidance */}
          <div className="p-4 bg-[#F9F9F7] border border-[#D1D1CF] text-xs text-[#333] space-y-2">
            <h5 className="font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">
              Admissions Committee Interpretation Protocol
            </h5>
            <p className="font-serif text-xs leading-relaxed">
              • Do not disqualify applicants based on high-level percentage indices alone. Cross-examine flagged sentences to determine whether they indicate innocent grammar polishing vs complete generative narrative substitution.
            </p>
            <p className="font-serif text-xs leading-relaxed">
              • Look for verifiable sensory grounding (specific mentors, dates, obstacles, or original dialogue) that preserves authentic applicant identity beneath polished prose.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#D1D1CF] bg-white flex items-center justify-between text-[9px] uppercase tracking-widest text-[#777]">
          <span>Veritas Forensic Admissions Audit</span>
          <span>Confidential Academic Documentation</span>
        </div>

      </div>
    </div>
  );
};
