import React from 'react';
import { 
  X, 
  HelpCircle, 
  Sparkles, 
  Activity, 
  Layers, 
  Flame, 
  ShieldCheck, 
  Globe2 
} from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border border-[#D1D1CF] w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#D1D1CF] flex items-center justify-between bg-[#FDFDFB]">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 border border-[#1A1A1A] flex items-center justify-center">
              <HelpCircle className="w-4 h-4 text-[#1A1A1A]" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">
                Forensic Stylometric Methodology
              </h2>
              <p className="text-xs font-serif italic text-[#666]">
                Mathematical mechanics and linguistic signal extraction vs naive prompt wrappers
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs bg-[#FDFDFB]">
          
          <div className="p-4 bg-white border border-[#D1D1CF] text-[#333] leading-relaxed">
            <p className="font-serif italic text-sm text-[#1A1A1A] mb-2">
              "73% AI" is an unhelpful verdict. Admissions officers require WHERE and WHY.
            </p>
            <p className="font-serif text-xs text-[#555]">
              Commercial detectors that act as raw prompt wrappers hallucinate explanations and cannot justify their statistical weights. VeritasAudit decomposes personal statements across five empirical stylometric axes:
            </p>
          </div>

          {/* 5 Core Dimensions */}
          <div className="space-y-3">
            
            <div className="p-4 bg-white border border-[#D1D1CF]">
              <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#1A1A1A] mb-1.5 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[#F27D26]" />
                1. Cadence & Burstiness Distribution (CV = σ / μ)
              </h4>
              <p className="text-xs font-serif text-[#555] leading-relaxed">
                Organic human prose is rhythmic and bursty: punchy 4-word clauses are interwoven with 35-word periodic structures. Generative language models default to flat, narrow distributions (18–24 words per sentence). We calculate the Coefficient of Variation ($CV$). Human norms exceed 0.45; synthetic models cluster below 0.28.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#D1D1CF]">
              <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#1A1A1A] mb-1.5 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#1A1A1A]" />
                2. N-Gram Token Surprisal & Perplexity
              </h4>
              <p className="text-xs font-serif text-[#555] leading-relaxed">
                Generative models choose tokens that maximize likelihood over high-dimensional corpora. We evaluate word collocations against known machine transition patterns ("played a pivotal role", "catalyst for transformative growth") vs idiosyncratic, authentic student phrasing.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#D1D1CF]">
              <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#1A1A1A] mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
                3. Syntactic Symmetry & Rhetorical Tricolons
              </h4>
              <p className="text-xs font-serif text-[#555] leading-relaxed">
                LLMs consistently produce formulaic rule-of-three structures ("resilience, passion, and empathy"), participial openers ("Having overcome..."), and parallel antitheses ("not only... but also..."). We parse clause geometries to detect unnatural rhetorical symmetry.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#D1D1CF]">
              <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#1A1A1A] mb-1.5 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#F27D26]" />
                4. High-Precision Admissions Trope Catalog
              </h4>
              <p className="text-xs font-serif text-[#555] leading-relaxed">
                Frontier LLMs rely on predictable admissions tropes: "tapestry of experiences", "crucible of adversity", "beacon of hope", "fostered a deep-seated passion", "indelible mark". Our engine isolates and tags these specific rhetorical signatures.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#D1D1CF]">
              <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#1A1A1A] mb-1.5 flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-[#2E7D32]" />
                5. Second-Language (ESL) Diversity Safeguard
              </h4>
              <p className="text-xs font-serif text-[#555] leading-relaxed">
                Non-native English writers taught under TOEFL/IELTS rubrics frequently employ structured transitions ("Furthermore", "Moreover", "In conclusion") and uniform sentence lengths, triggering false positives on naive detectors. Our safeguard layer decouples formal connectors from penalty algorithms and elevates concrete personal specifics.
              </p>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#D1D1CF] bg-white flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-widest text-[#777]">
            VeritasAudit Technical Documentation
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 border border-[#1A1A1A] bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#333] transition-colors cursor-pointer"
          >
            Return to Audit
          </button>
        </div>

      </div>
    </div>
  );
};
