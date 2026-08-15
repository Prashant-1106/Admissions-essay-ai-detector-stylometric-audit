import React, { useState } from 'react';
import { 
  Eye, 
  Layers, 
  Flame, 
  Activity, 
  AlertCircle, 
  Sparkles, 
  CheckCircle2, 
  Tag 
} from 'lucide-react';
import { SentenceAnalysis, EssayMetrics } from '../types';

interface HeatmapViewerProps {
  sentences: SentenceAnalysis[];
  metrics: EssayMetrics;
  selectedSentenceIndex: number | null;
  onSelectSentence: (index: number) => void;
}

export const HeatmapViewer: React.FC<HeatmapViewerProps> = ({
  sentences,
  metrics,
  selectedSentenceIndex,
  onSelectSentence,
}) => {
  const [viewFilter, setViewFilter] = useState<'all' | 'flagged' | 'tropes'>('all');

  if (sentences.length === 0) {
    return (
      <div className="bg-white border border-[#D1D1CF] p-8 text-center flex flex-col items-center justify-center h-full min-h-[380px]">
        <div className="w-12 h-12 border border-[#D1D1CF] flex items-center justify-center mb-3">
          <Eye className="w-5 h-5 text-[#888]" />
        </div>
        <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1A1A1A] mb-1">
          No Essay Analyzed
        </h3>
        <p className="text-xs font-serif italic text-[#666] max-w-sm">
          Paste an admissions personal statement or select a benchmark sample to generate sentence-by-sentence forensic heatmaps and stylometric signals.
        </p>
      </div>
    );
  }

  // Verdict theme variables
  let verdictBadgeBorder = 'border-[#2E7D32] text-[#2E7D32]';
  let verdictTierLabel = 'LOW';
  let verdictStatus = 'Authentic Human Core';
  let verdictColor = 'text-[#2E7D32]';

  if (metrics.classification === 'fully_synthetic' || metrics.classification === 'predominantly_ai') {
    verdictBadgeBorder = 'border-[#F27D26] text-[#F27D26]';
    verdictTierLabel = 'HIGH';
    verdictStatus = 'Probable Machine Synthesis';
    verdictColor = 'text-[#F27D26]';
  } else if (metrics.classification === 'human_with_ai_polish') {
    verdictBadgeBorder = 'border-[#B45309] text-[#B45309]';
    verdictTierLabel = 'MED';
    verdictStatus = 'Probable AI Polish';
    verdictColor = 'text-[#B45309]';
  }

  return (
    <div className="bg-white border border-[#D1D1CF] flex flex-col h-full shadow-xs">
      
      {/* Top Banner: Structural Verdict matching Editorial Design */}
      <div className="p-4 sm:p-5 border-b border-[#D1D1CF]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#F27D26]">
              Structural Forensic Verdict
            </h3>
            <p className="text-4xl sm:text-5xl font-serif text-[#1A1A1A] mt-1 font-normal">
              {metrics.overallAiScore}%{' '}
              <span className="text-lg sm:text-xl font-serif italic opacity-50 text-[#1A1A1A]">
                {verdictStatus}
              </span>
            </p>
            <p className="text-xs text-[#666] mt-1 font-serif italic">
              {metrics.humanSentenceCount} organic human • {metrics.polishSentenceCount} polished • {metrics.aiSentenceCount} machine generated
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className={`w-14 h-14 rounded-full border-2 ${verdictBadgeBorder} flex flex-col items-center justify-center font-bold text-xs uppercase tracking-wider`}>
              <span className="text-[9px] opacity-70">RISK</span>
              <span className="text-xs">{verdictTierLabel}</span>
            </div>
          </div>
        </div>

        {/* View Filter Toggles & Burstiness Readout */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#E5E5E3]">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setViewFilter('all')}
              className={`px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                viewFilter === 'all'
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-[#F9F9F7] text-[#666] hover:text-[#1A1A1A] border border-[#D1D1CF]'
              }`}
            >
              All ({sentences.length})
            </button>
            <button
              onClick={() => setViewFilter('flagged')}
              className={`px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                viewFilter === 'flagged'
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-[#F9F9F7] text-[#666] hover:text-[#1A1A1A] border border-[#D1D1CF]'
              }`}
            >
              Flagged ({metrics.polishSentenceCount + metrics.aiSentenceCount})
            </button>
            <button
              onClick={() => setViewFilter('tropes')}
              className={`px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                viewFilter === 'tropes'
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-[#F9F9F7] text-[#666] hover:text-[#1A1A1A] border border-[#D1D1CF]'
              }`}
            >
              Tropes Catalog
            </button>
          </div>

          <div className="text-[11px] text-[#666] font-mono">
            Burstiness (CV): <strong className="text-[#1A1A1A]">{metrics.burstinessCV}</strong>{' '}
            <span className="text-[10px] text-[#888] font-sans">
              {metrics.burstinessCV > 0.45 ? '(Dynamic)' : '(Uniform AI)'}
            </span>
          </div>
        </div>

        {/* Legend Bar */}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-wider text-[#666] bg-[#FDFDFB] p-2 border border-[#E5E5E3]">
          <span className="font-bold text-[#1A1A1A]">Signals:</span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-[#F27D26]/20 border border-[#F27D26]" /> High AI Likelihood (≥72%)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-[#B45309]/15 border border-[#B45309]" /> AI Polish (35–71%)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 bg-[#2E7D32]/10 border border-[#2E7D32]" /> Organic Human (&lt;35%)
          </span>
        </div>
      </div>

      {/* Main Heatmap Sentence Stream */}
      <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-3 max-h-[500px] bg-[#FDFDFB]">
        {sentences.map((sentence, idx) => {
          const isSelected = selectedSentenceIndex === idx;
          const isFlagged = sentence.classification !== 'human';
          const hasTropes = sentence.markers.length > 0;

          // Filter check
          if (viewFilter === 'flagged' && !isFlagged) return null;
          if (viewFilter === 'tropes' && !hasTropes) return null;

          // Background & Border styling
          let containerStyle = 'bg-white border-[#D1D1CF] text-[#222]';
          let borderLeft = 'border-l-2 border-l-[#2E7D32]';
          let badgeStyle = 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/30';

          if (sentence.classification === 'ai_generated') {
            containerStyle = 'bg-[#FFF9F5] border-[#F27D26]/40 text-[#1A1A1A]';
            borderLeft = 'border-l-4 border-l-[#F27D26]';
            badgeStyle = 'bg-[#F27D26]/10 text-[#F27D26] border-[#F27D26]/40';
          } else if (sentence.classification === 'heavy_polish') {
            containerStyle = 'bg-[#FFFDF5] border-[#B45309]/40 text-[#1A1A1A]';
            borderLeft = 'border-l-4 border-l-[#B45309]';
            badgeStyle = 'bg-[#B45309]/10 text-[#B45309] border-[#B45309]/40';
          } else if (sentence.classification === 'slight_polish') {
            containerStyle = 'bg-[#FAF9F6] border-[#D1D1CF] text-[#333]';
            borderLeft = 'border-l-2 border-l-[#B45309]/70';
            badgeStyle = 'bg-[#B45309]/10 text-[#B45309] border-[#B45309]/30';
          }

          if (isSelected) {
            containerStyle += ' ring-2 ring-[#1A1A1A] shadow-xs';
          }

          return (
            <div
              key={idx}
              id={`sentence-${idx}`}
              onClick={() => onSelectSentence(idx)}
              className={`p-3.5 border transition-all cursor-pointer ${containerStyle} ${borderLeft}`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                
                {/* Sentence Number & Meta */}
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 bg-[#F9F9F7] text-[#1A1A1A] border border-[#D1D1CF] font-bold">
                    § {idx + 1}
                  </span>
                  <span className="text-[10px] text-[#777] font-mono">
                    {sentence.wordCount} words
                  </span>
                </div>

                {/* Score Pill & Reason Tag */}
                <div className="flex items-center gap-2">
                  {sentence.markers.length > 0 && (
                    <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 bg-[#F27D26]/10 border border-[#F27D26]/40 text-[#F27D26] font-mono font-bold flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5" />
                      {sentence.markers[0].phrase}
                    </span>
                  )}
                  <span className={`text-[10px] font-mono px-2 py-0.5 border font-bold ${badgeStyle}`}>
                    {sentence.overallAiProbability}% AI
                  </span>
                </div>
              </div>

              {/* Sentence Text rendered in elegant editorial serif */}
              <p className="font-serif text-base leading-relaxed text-[#1A1A1A]">
                {sentence.overallAiProbability >= 72 ? (
                  <span className="bg-[#F27D26]/10 border-b-2 border-[#F27D26] px-1 py-0.5">
                    {sentence.text}
                  </span>
                ) : sentence.overallAiProbability >= 35 ? (
                  <span className="bg-[#B45309]/10 border-b border-[#B45309] px-0.5">
                    {sentence.text}
                  </span>
                ) : (
                  <span>{sentence.text}</span>
                )}
              </p>

              {/* Quick Forensic Finding */}
              {sentence.overallAiProbability >= 35 && (
                <div className="mt-2 pt-2 border-t border-[#E5E5E3] flex items-center justify-between text-[11px]">
                  <span className="text-[#666] font-serif italic">
                    {sentence.primaryReason}
                  </span>
                  <span className="text-[#1A1A1A] font-bold uppercase tracking-wider text-[9px] shrink-0 hover:underline">
                    Inspect Signals →
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
