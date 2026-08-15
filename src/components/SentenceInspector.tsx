import React from 'react';
import { 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  TrendingUp, 
  Activity, 
  Layers, 
  FileSearch, 
  ShieldAlert, 
  Tag 
} from 'lucide-react';
import { SentenceAnalysis, EvidenceItem } from '../types';

interface SentenceInspectorProps {
  sentence: SentenceAnalysis | null;
  totalSentences: number;
  onNextSentence: () => void;
  onPrevSentence: () => void;
}

export const SentenceInspector: React.FC<SentenceInspectorProps> = ({
  sentence,
  totalSentences,
  onNextSentence,
  onPrevSentence,
}) => {
  if (!sentence) {
    return (
      <div className="bg-white border border-[#D1D1CF] p-8 text-center flex flex-col items-center justify-center h-full min-h-[340px]">
        <div className="w-12 h-12 border border-[#D1D1CF] flex items-center justify-center mb-3">
          <FileSearch className="w-5 h-5 text-[#888]" />
        </div>
        <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-1">
          Select a Sentence
        </h3>
        <p className="text-xs font-serif italic text-[#666] max-w-xs">
          Click any sentence in the forensic heatmap to inspect its token surprisal, cadence deviations, and linguistic evidence.
        </p>
      </div>
    );
  }

  // Verdict style
  let verdictBorder = 'border-l-4 border-l-[#2E7D32] bg-[#F9FDF9]';
  let verdictTag = 'text-[#2E7D32]';
  let verdictTitle = 'Natural Human Characteristics';

  if (sentence.classification === 'ai_generated') {
    verdictBorder = 'border-l-4 border-l-[#F27D26] bg-[#FFF9F5]';
    verdictTag = 'text-[#F27D26]';
    verdictTitle = 'Strong Machine Signature';
  } else if (sentence.classification === 'heavy_polish') {
    verdictBorder = 'border-l-4 border-l-[#B45309] bg-[#FFFDF5]';
    verdictTag = 'text-[#B45309]';
    verdictTitle = 'Probable AI Polishing';
  } else if (sentence.classification === 'slight_polish') {
    verdictBorder = 'border-l-4 border-l-[#B45309] bg-[#FAF9F6]';
    verdictTag = 'text-[#B45309]';
    verdictTitle = 'Minor Academic Stiffening';
  }

  return (
    <div className="bg-white border border-[#D1D1CF] flex flex-col h-full shadow-xs">
      
      {/* Top Header with Navigation */}
      <div className="p-4 sm:p-5 border-b border-[#D1D1CF] flex items-center justify-between">
        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
            Sentence Forensics
          </h2>
          <span className="text-[10px] text-[#777] font-mono">
            § {sentence.index + 1} of {totalSentences}
          </span>
        </div>
        
        <div className="flex items-center space-x-1.5">
          <button
            onClick={onPrevSentence}
            disabled={sentence.index === 0}
            className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold border border-[#D1D1CF] hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white disabled:opacity-30 transition-colors cursor-pointer"
          >
            Prev
          </button>
          <button
            onClick={onNextSentence}
            disabled={sentence.index >= totalSentences - 1}
            className="px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold border border-[#D1D1CF] hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white disabled:opacity-30 transition-colors cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-4">
        
        {/* Selected Sentence Quote Box */}
        <div className="p-4 bg-[#FDFDFB] border border-[#D1D1CF]">
          <p className="text-base font-serif italic text-[#1A1A1A] leading-relaxed">
            "{sentence.text}"
          </p>
          <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#777] border-t border-[#E5E5E3] pt-2 font-mono">
            <span>{sentence.wordCount} words • {sentence.charCount} chars</span>
            <span className="text-[#1A1A1A] font-bold">
              TTR: {sentence.lexicalDiversityScore}%
            </span>
          </div>
        </div>

        {/* Overall Sentence Verdict */}
        <div className={`p-3.5 border border-[#E5E5E3] ${verdictBorder}`}>
          <div className="flex items-start justify-between">
            <div>
              <span className={`text-[10px] uppercase tracking-[0.2em] font-bold ${verdictTag}`}>
                {verdictTitle}
              </span>
              <p className="text-xs font-serif italic text-[#555] mt-0.5">
                {sentence.primaryReason}
              </p>
            </div>
            <div className="text-right pl-3">
              <span className="text-2xl font-serif font-normal text-[#1A1A1A]">
                {sentence.overallAiProbability}%
              </span>
              <span className="block text-[8px] uppercase tracking-widest text-[#777]">
                AI Score
              </span>
            </div>
          </div>
        </div>

        {/* 5 Core Signal Meters matching Design HTML */}
        <div className="space-y-4 pt-1">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A] border-b border-[#E5E5E3] pb-1">
            Statistical Metric Forensics
          </h4>

          {/* Signal 1: Surprisal / N-gram Predictability */}
          <EditorialSignalBar
            label="Token Surprisal / Perplexity"
            score={sentence.perplexitySurprisalScore}
            valueStr={`${sentence.perplexitySurprisalScore}%`}
            comment={
              sentence.perplexitySurprisalScore > 60
                ? "The engine identified predictable machine token collocations with low human surprisal."
                : "Dynamic, idiosyncratic phrasing showing authentic human linguistic surprisal."
            }
            accentColor="#F27D26"
          />

          {/* Signal 2: Cadence & Rhythm Uniformity */}
          <EditorialSignalBar
            label="Sentence Burstiness"
            score={sentence.burstinessDeviation}
            valueStr={sentence.burstinessDeviation > 55 ? "Low (Flat)" : "Dynamic"}
            comment={
              sentence.burstinessDeviation > 55
                ? "Overly consistent length matching adjacent sentence cadences, lacking human staccato variation."
                : "Natural organic variation in clause cadence and rhythm."
            }
            accentColor="#F27D26"
          />

          {/* Signal 3: Syntactic Symmetry */}
          <EditorialSignalBar
            label="Syntactic Symmetry"
            score={sentence.syntacticSymmetryScore}
            valueStr={`${sentence.syntacticSymmetryScore}%`}
            comment={
              sentence.syntacticSymmetryScore > 50
                ? "Formulaic parallel clauses or rule-of-three list typical of generative LLM structuring."
                : "Asymmetrical, organic human syntax."
            }
            accentColor="#1A1A1A"
          />

          {/* Signal 4: Known AI Tropes */}
          {sentence.aiTropeScore > 0 && (
            <EditorialSignalBar
              label="Stock Admissions Trope"
              score={sentence.aiTropeScore}
              valueStr={`${sentence.markers.length} Cliché(s)`}
              comment={`Detected stock admissions metaphor: "${sentence.markers.map(m => m.phrase).join(', ')}".`}
              accentColor="#F27D26"
            />
          )}

          {/* Signal 5: Sensory Specificity */}
          <EditorialSignalBar
            label="Sensory Micro-Detail Grounding"
            score={sentence.specificityScore}
            valueStr={`${sentence.specificityScore}%`}
            comment={
              sentence.specificityScore > 20
                ? "Contains concrete empirical anchors (dates, figures, tactile nouns, or quoted speech)."
                : "High abstract conceptual vocabulary without sensory anchoring."
            }
            accentColor="#2E7D32"
          />
        </div>

        {/* Itemized Evidence List */}
        <div className="space-y-2 pt-2">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A] border-b border-[#E5E5E3] pb-1 flex items-center justify-between">
            <span>Flagged Observations</span>
            <span className="text-[9px] text-[#777] font-mono font-normal">
              {sentence.evidence.length} points
            </span>
          </h4>

          <div className="space-y-2.5">
            {sentence.evidence.map((item, idx) => {
              let borderCol = 'border-[#2E7D32]';
              if (item.verdict === 'strongly_ai_like') borderCol = 'border-[#F27D26]';
              else if (item.verdict === 'ai_like') borderCol = 'border-[#B45309]';

              return (
                <div key={idx} className={`p-3 bg-[#F9F9F7] border-l-2 ${borderCol} border-y border-r border-[#E5E5E3]`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A]">
                      {item.signal}
                    </span>
                    <span className="text-[9px] font-mono text-[#666] uppercase">
                      {item.verdict.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-[11px] font-serif italic text-[#444] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};

interface EditorialSignalBarProps {
  label: string;
  score: number;
  valueStr: string;
  comment: string;
  accentColor?: string;
}

const EditorialSignalBar: React.FC<EditorialSignalBarProps> = ({
  label,
  score,
  valueStr,
  comment,
  accentColor = '#F27D26',
}) => {
  return (
    <div>
      <div className="flex justify-between text-[11px] uppercase tracking-widest mb-1.5 text-[#333]">
        <span className="font-medium">{label}</span>
        <span className="font-mono font-bold text-[#1A1A1A]">{valueStr}</span>
      </div>
      <div className="h-[2px] w-full bg-[#E5E5E3] relative">
        <div 
          className="absolute top-0 left-0 h-full transition-all duration-300"
          style={{ 
            width: `${Math.max(4, Math.min(100, score))}%`,
            backgroundColor: accentColor 
          }}
        />
      </div>
      <p className="text-[10px] mt-1.5 text-[#777] font-serif italic leading-normal">
        {comment}
      </p>
    </div>
  );
};
