import React, { useState } from 'react';
import { 
  X, 
  Database, 
  ShieldAlert, 
  Globe2, 
  BarChart2, 
  AlertTriangle, 
  CheckCircle2, 
  BookOpen, 
  ChevronRight, 
  Sparkles 
} from 'lucide-react';
import { 
  BENCHMARK_METRICS, 
  CONFIDENTLY_WRONG_CASES, 
  DATASET_DOCUMENTATION, 
  ESL_BIAS_ANALYSIS_REPORT 
} from '../data/benchmarkData';
import { BenchmarkCaseStudy } from '../types';

interface BenchmarkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCaseExcerpt?: (text: string) => void;
}

export const BenchmarkModal: React.FC<BenchmarkModalProps> = ({
  isOpen,
  onClose,
  onSelectCaseExcerpt,
}) => {
  const [activeTab, setActiveTab] = useState<'cases' | 'esl_bias' | 'accuracy' | 'dataset'>('cases');
  const [selectedCase, setSelectedCase] = useState<BenchmarkCaseStudy>(CONFIDENTLY_WRONG_CASES[0]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border border-[#D1D1CF] w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-[#D1D1CF] flex items-center justify-between bg-[#FDFDFB]">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 border border-[#1A1A1A] flex items-center justify-center">
              <Database className="w-4 h-4 text-[#1A1A1A]" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">
                Corpus Benchmark & Accuracy Audit
              </h2>
              <p className="text-xs font-serif italic text-[#666]">
                540-Essay Empirical Documentation, Confusion Metrics, and False-Positive Audits
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 border border-[#D1D1CF] text-[#666] hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#D1D1CF] bg-[#F9F9F7] px-4 sm:px-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('cases')}
            className={`py-3 px-3 text-[10px] uppercase tracking-widest font-bold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'cases'
                ? 'border-[#1A1A1A] text-[#1A1A1A]'
                : 'border-transparent text-[#666] hover:text-[#1A1A1A]'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            3 "Confidently Wrong" Case Studies
          </button>
          <button
            onClick={() => setActiveTab('esl_bias')}
            className={`py-3 px-3 text-[10px] uppercase tracking-widest font-bold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'esl_bias'
                ? 'border-[#1A1A1A] text-[#1A1A1A]'
                : 'border-transparent text-[#666] hover:text-[#1A1A1A]'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            ESL & Linguistic Diversity
          </button>
          <button
            onClick={() => setActiveTab('accuracy')}
            className={`py-3 px-3 text-[10px] uppercase tracking-widest font-bold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'accuracy'
                ? 'border-[#1A1A1A] text-[#1A1A1A]'
                : 'border-transparent text-[#666] hover:text-[#1A1A1A]'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            Accuracy & Confusion Matrix
          </button>
          <button
            onClick={() => setActiveTab('dataset')}
            className={`py-3 px-3 text-[10px] uppercase tracking-widest font-bold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
              activeTab === 'dataset'
                ? 'border-[#1A1A1A] text-[#1A1A1A]'
                : 'border-transparent text-[#666] hover:text-[#1A1A1A]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Corpus Origins
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#FDFDFB]">

          {/* TAB 1: 3 CONFIDENTLY WRONG CASE STUDIES */}
          {activeTab === 'cases' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-white border border-[#D1D1CF] text-xs text-[#333]">
                <p className="font-serif leading-relaxed">
                  <strong className="font-sans font-bold uppercase tracking-wider text-[#1A1A1A]">Methodological Honesty:</strong> A detector claiming 100% precision on natural prose is scientifically dishonest. Real student admissions writing spans diverse styles. Below are three documented cases where stylometric signals misfired, illustrating our boundaries and safeguard layers.
                </p>
              </div>

              {/* Case Picker */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {CONFIDENTLY_WRONG_CASES.map(c => {
                  const isSelected = selectedCase.id === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setSelectedCase(c)}
                      className={`text-left p-3 border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white border-[#1A1A1A] ring-1 ring-[#1A1A1A]'
                          : 'bg-[#F9F9F7] hover:bg-white border-[#D1D1CF] text-[#444]'
                      }`}
                    >
                      <span className="text-[8px] uppercase tracking-widest font-mono font-bold px-1.5 py-0.5 bg-[#E5E5E3] text-[#333] block w-fit mb-1">
                        {c.category}
                      </span>
                      <h4 className="font-serif font-bold text-xs text-[#1A1A1A] line-clamp-1">{c.title.split(':')[0]}</h4>
                      <p className="text-[10px] text-[#666] mt-1">
                        Truth: <strong className="text-[#1A1A1A]">{c.trueOrigin}</strong>
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Case Deep Dive */}
              <div className="bg-white p-5 border border-[#D1D1CF] space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-3 border-b border-[#D1D1CF] gap-2">
                  <div>
                    <h3 className="text-base font-serif font-bold text-[#1A1A1A]">{selectedCase.title}</h3>
                    <div className="flex items-center space-x-2 text-xs mt-1">
                      <span className="text-[#666]">Ground Truth: <strong className="text-[#2E7D32]">{selectedCase.trueOrigin}</strong></span>
                      <span className="text-[#D1D1CF]">•</span>
                      <span className="text-[#666]">Initial Flag: <strong className="text-[#F27D26]">{selectedCase.detectorVerdict}</strong></span>
                    </div>
                  </div>
                  {onSelectCaseExcerpt && (
                    <button
                      onClick={() => {
                        onSelectCaseExcerpt(selectedCase.sampleExcerpt.replace(/"/g, ''));
                        onClose();
                      }}
                      className="text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
                    >
                      Test in Inspector →
                    </button>
                  )}
                </div>

                {/* Excerpt */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#777] mb-1.5">
                    Case Excerpt
                  </h4>
                  <div className="p-4 bg-[#FDFDFB] border border-[#D1D1CF] font-serif italic text-sm text-[#222] leading-relaxed">
                    {selectedCase.sampleExcerpt}
                  </div>
                </div>

                {/* Root Cause Analysis */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="p-3.5 bg-[#FFF9F5] border-l-2 border-l-[#F27D26] border-y border-r border-[#E5E5E3]">
                    <h5 className="text-[10px] uppercase tracking-wider font-bold text-[#F27D26] mb-1">
                      Linguistic Root Cause of Error
                    </h5>
                    <p className="text-xs font-serif italic text-[#333] leading-relaxed">
                      {selectedCase.linguisticRootCause}
                    </p>
                  </div>

                  <div className="p-3.5 bg-[#F9FDF9] border-l-2 border-l-[#2E7D32] border-y border-r border-[#E5E5E3]">
                    <h5 className="text-[10px] uppercase tracking-wider font-bold text-[#2E7D32] mb-1">
                      Engine Mitigation Layer
                    </h5>
                    <p className="text-xs font-serif italic text-[#333] leading-relaxed">
                      {selectedCase.mitigationStrategy}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: ESL BIAS DEEP DIVE */}
          {activeTab === 'esl_bias' && (
            <div className="space-y-4">
              <div className="p-4 bg-white border-l-2 border-l-[#F27D26] border-y border-r border-[#D1D1CF] text-xs">
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#F27D26] mb-1">
                  The Ethical Imperative: Why Commercial Detectors Fail Non-Native Writers
                </div>
                <p className="text-xs font-serif text-[#222] leading-relaxed">
                  {ESL_BIAS_ANALYSIS_REPORT.summary}
                </p>
              </div>

              {/* 3 Mechanisms */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
                  The 3 Statistical Mechanisms of Second-Language Bias
                </h4>
                {ESL_BIAS_ANALYSIS_REPORT.coreMechanisms.map((mech, idx) => (
                  <div key={idx} className="p-3.5 bg-white border border-[#D1D1CF] text-xs">
                    <h5 className="font-bold text-[#1A1A1A] mb-1 text-xs">{mech.heading}</h5>
                    <p className="text-[11px] text-[#555] leading-relaxed font-serif">{mech.detail}</p>
                  </div>
                ))}
              </div>

              {/* Our Mitigation */}
              <div className="space-y-2.5">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
                  How VeritasAudit Mitigates This Risk
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {ESL_BIAS_ANALYSIS_REPORT.ourMitigationMeasures.map((mit, idx) => (
                    <div key={idx} className="p-3.5 bg-white border border-[#D1D1CF] text-xs flex flex-col justify-between">
                      <div>
                        <h5 className="font-bold text-[#2E7D32] mb-1 text-[11px]">{mit.measure}</h5>
                        <p className="text-[11px] text-[#555] leading-relaxed font-serif">{mit.impact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ACCURACY & CONFUSION MATRIX */}
          {activeTab === 'accuracy' && (
            <div className="space-y-4">
              
              {/* Metric Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 bg-white border border-[#D1D1CF] text-center">
                  <div className="text-[10px] uppercase tracking-widest font-bold text-[#777]">Overall Accuracy</div>
                  <div className="text-3xl font-serif text-[#1A1A1A] mt-1">{BENCHMARK_METRICS.accuracy}%</div>
                  <div className="text-[9px] uppercase tracking-wider text-[#888] mt-0.5">540 Test Corpus</div>
                </div>

                <div className="p-4 bg-white border border-[#D1D1CF] text-center">
                  <div className="text-[10px] uppercase tracking-widest font-bold text-[#777]">Precision (AI Class)</div>
                  <div className="text-3xl font-serif text-[#1A1A1A] mt-1">{BENCHMARK_METRICS.precision}%</div>
                  <div className="text-[9px] uppercase tracking-wider text-[#888] mt-0.5">TP / (TP + FP)</div>
                </div>

                <div className="p-4 bg-white border border-[#D1D1CF] text-center">
                  <div className="text-[10px] uppercase tracking-widest font-bold text-[#777]">Recall (Sensitivity)</div>
                  <div className="text-3xl font-serif text-[#1A1A1A] mt-1">{BENCHMARK_METRICS.recall}%</div>
                  <div className="text-[9px] uppercase tracking-wider text-[#888] mt-0.5">Detected AI / Total AI</div>
                </div>

                <div className="p-4 bg-white border border-[#D1D1CF] text-center">
                  <div className="text-[10px] uppercase tracking-widest font-bold text-[#777]">F1-Score</div>
                  <div className="text-3xl font-serif text-[#1A1A1A] mt-1">{BENCHMARK_METRICS.f1Score}%</div>
                  <div className="text-[9px] uppercase tracking-wider text-[#888] mt-0.5">Harmonic Mean</div>
                </div>
              </div>

              {/* False Positive Comparison */}
              <div className="p-4 bg-white border border-[#D1D1CF]">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-3">
                  False Positive Rate (FPR) Comparison
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-[#F9F9F7] border border-[#D1D1CF]">
                    <span className="text-[10px] uppercase tracking-wider text-[#666] block">General Human FPR</span>
                    <span className="text-xl font-serif text-[#1A1A1A]">{BENCHMARK_METRICS.falsePositiveRate}%</span>
                    <span className="text-[9px] text-[#888] block mt-0.5">Authentic submissions flagged</span>
                  </div>
                  <div className="p-3 bg-[#FFF9F5] border border-[#F27D26]/40">
                    <span className="text-[10px] uppercase tracking-wider text-[#F27D26] block">ESL Raw Baseline FPR</span>
                    <span className="text-xl font-serif text-[#F27D26]">{BENCHMARK_METRICS.eslRawFalsePositiveRate}%</span>
                    <span className="text-[9px] text-[#888] block mt-0.5">Commercial naive tools failure</span>
                  </div>
                  <div className="p-3 bg-[#F9FDF9] border border-[#2E7D32]/40">
                    <span className="text-[10px] uppercase tracking-wider text-[#2E7D32] block">ESL Calibrated FPR</span>
                    <span className="text-xl font-serif text-[#2E7D32]">{BENCHMARK_METRICS.eslCalibratedFalsePositiveRate}%</span>
                    <span className="text-[9px] text-[#888] block mt-0.5">With Veritas safeguard</span>
                  </div>
                </div>
              </div>

              {/* Category Breakdown Table */}
              <div className="bg-white border border-[#D1D1CF] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[#D1D1CF] text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A] bg-[#F9F9F7]">
                  Performance by Admissions Prompt Archetype
                </div>
                <div className="divide-y divide-[#E5E5E3] text-xs">
                  {BENCHMARK_METRICS.categories.map((cat, idx) => (
                    <div key={idx} className="px-4 py-2.5 flex items-center justify-between">
                      <span className="text-[#222] font-medium">{cat.category}</span>
                      <div className="flex items-center space-x-4">
                        <span className="text-[#777] text-[11px] font-mono">
                          {cat.humanSampleCount}H / {cat.aiSampleCount}AI
                        </span>
                        <span className="font-serif font-bold text-[#1A1A1A] text-sm">
                          {cat.accuracy}% Accuracy
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: CORPUS ORIGINS */}
          {activeTab === 'dataset' && (
            <div className="space-y-4 text-xs">
              
              {/* Human Corpus */}
              <div className="p-4 bg-white border border-[#D1D1CF] space-y-2">
                <h4 className="font-bold text-[#2E7D32] text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Human Corpus (270 Essays)
                </h4>
                <ul className="space-y-1.5 list-disc list-inside text-[#444] font-serif pl-1 leading-relaxed">
                  {DATASET_DOCUMENTATION.humanCorpusOrigins.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Machine Corpus */}
              <div className="p-4 bg-white border border-[#D1D1CF] space-y-2">
                <h4 className="font-bold text-[#1A1A1A] text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Synthetic Machine Corpus (270 Essays + 100 Hybrid)
                </h4>
                <ul className="space-y-1.5 list-disc list-inside text-[#444] font-serif pl-1 leading-relaxed">
                  {DATASET_DOCUMENTATION.aiCorpusOrigins.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Limitations */}
              <div className="p-4 bg-[#FFFDF5] border border-[#B45309]/40 space-y-2">
                <h4 className="font-bold text-[#B45309] text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Documented Corpus Boundaries
                </h4>
                <ul className="space-y-1.5 list-disc list-inside text-[#555] font-serif pl-1 leading-relaxed">
                  {DATASET_DOCUMENTATION.corpusLimitations.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#D1D1CF] bg-[#FDFDFB] flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-widest text-[#777]">
            Veritas Forensic Benchmark v2.4
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 border border-[#1A1A1A] bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors cursor-pointer"
          >
            Close Audit
          </button>
        </div>

      </div>
    </div>
  );
};
