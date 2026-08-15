import React, { useState } from 'react';
import { 
  Activity, 
  BarChart3, 
  TrendingUp, 
  Tag, 
  Layers, 
  Sparkles, 
  AlertTriangle,
  Info,
  CheckCircle2
} from 'lucide-react';
import { SentenceAnalysis, EssayMetrics } from '../types';

interface EssayDiagnosticsProps {
  sentences: SentenceAnalysis[];
  metrics: EssayMetrics;
  selectedSentenceIndex: number | null;
  onSelectSentence: (index: number) => void;
}

export const EssayDiagnostics: React.FC<EssayDiagnosticsProps> = ({
  sentences,
  metrics,
  selectedSentenceIndex,
  onSelectSentence,
}) => {
  const [activeTab, setActiveTab] = useState<'rhythm' | 'surprisal' | 'tropes' | 'vocabulary'>('rhythm');

  if (sentences.length === 0) return null;

  // Find all tropes across all sentences
  const allTropes = sentences.flatMap((s, idx) => 
    s.markers.map(m => ({ ...m, sentenceIndex: idx, sentenceText: s.text }))
  );

  // Maximum sentence word count for chart scaling
  const maxWords = Math.max(...sentences.map(s => s.wordCount), 35);

  return (
    <div className="bg-white border border-[#D1D1CF] p-4 sm:p-6 shadow-xs">
      
      {/* Top Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#D1D1CF]">
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
            Holistic Stylometric Diagnostics
          </h3>
          <p className="text-xs font-serif italic text-[#666] mt-0.5">
            Statistical corpus distributions across cadence, token surprisal, and lexical richness
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center gap-1">
          <button
            onClick={() => setActiveTab('rhythm')}
            className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
              activeTab === 'rhythm'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F9F9F7] text-[#666] hover:text-[#1A1A1A] border border-[#D1D1CF]'
            }`}
          >
            Cadence & Burstiness
          </button>
          <button
            onClick={() => setActiveTab('surprisal')}
            className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
              activeTab === 'surprisal'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F9F9F7] text-[#666] hover:text-[#1A1A1A] border border-[#D1D1CF]'
            }`}
          >
            Surprisal Curve
          </button>
          <button
            onClick={() => setActiveTab('tropes')}
            className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
              activeTab === 'tropes'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F9F9F7] text-[#666] hover:text-[#1A1A1A] border border-[#D1D1CF]'
            }`}
          >
            Trope Catalog ({allTropes.length})
          </button>
          <button
            onClick={() => setActiveTab('vocabulary')}
            className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition-colors cursor-pointer ${
              activeTab === 'vocabulary'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-[#F9F9F7] text-[#666] hover:text-[#1A1A1A] border border-[#D1D1CF]'
            }`}
          >
            Lexical Richness
          </button>
        </div>
      </div>

      {/* Tab 1: Sentence Rhythm & Burstiness Bar Chart */}
      {activeTab === 'rhythm' && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between text-xs text-[#666] mb-3 gap-2">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-bold text-[#1A1A1A]">
                Sentence Word-Count Distribution (§1 to §{sentences.length})
              </span>
              <p className="text-xs font-serif italic text-[#666]">
                Human writing exhibits high burstiness ($CV &gt; 0.45$) alternating short punchy clauses with long compound sentences.
              </p>
            </div>
            <div className="flex items-center space-x-4 text-[11px] font-mono text-[#333]">
              <span>Mean: <strong className="text-[#1A1A1A]">{metrics.meanSentenceLength}w</strong></span>
              <span>CV: <strong className="text-[#1A1A1A]">{metrics.burstinessCV}</strong></span>
            </div>
          </div>

          {/* Interactive Bar Visualizer */}
          <div className="bg-[#FDFDFB] p-4 border border-[#D1D1CF] flex items-end gap-1.5 h-44 overflow-x-auto relative">
            
            {/* Mean length reference line */}
            <div 
              className="absolute left-0 right-0 border-b border-[#1A1A1A] border-dashed pointer-events-none z-10 flex items-center justify-end pr-2 text-[9px] uppercase tracking-widest text-[#1A1A1A] font-mono"
              style={{ bottom: `${(metrics.meanSentenceLength / maxWords) * 100}%` }}
            >
              Mean ({metrics.meanSentenceLength} words)
            </div>

            {sentences.map((s, idx) => {
              const heightPercent = Math.max(8, (s.wordCount / maxWords) * 100);
              const isSelected = selectedSentenceIndex === idx;

              let barColor = 'bg-[#888]';
              if (s.classification === 'ai_generated') barColor = 'bg-[#F27D26]';
              else if (s.classification === 'heavy_polish') barColor = 'bg-[#B45309]';
              else if (s.classification === 'slight_polish') barColor = 'bg-[#D97706]';
              else barColor = 'bg-[#2E7D32]';

              return (
                <div
                  key={idx}
                  onClick={() => onSelectSentence(idx)}
                  className="flex-1 min-w-[20px] max-w-[40px] flex flex-col items-center justify-end h-full group cursor-pointer relative"
                  title={`Sentence #${idx + 1}: ${s.wordCount} words (${s.classification})`}
                >
                  <span className="text-[9px] font-mono text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5 font-bold">
                    {s.wordCount}w
                  </span>
                  <div
                    className={`w-full transition-all ${barColor} ${isSelected ? 'ring-2 ring-[#1A1A1A]' : ''}`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-[9px] font-mono text-[#888] mt-1">
                    {idx + 1}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-3 p-3 bg-[#F9F9F7] border border-[#E5E5E3] text-xs font-serif italic text-[#555] flex items-center gap-2">
            <Info className="w-4 h-4 text-[#1A1A1A] shrink-0" />
            <span>
              {metrics.burstinessCV >= 0.45 
                ? 'Dynamic rhythmic variance detected: sentence lengths oscillate naturally between concise assertions and expressive complex periods.' 
                : 'Warning: Low rhythmic burstiness detected. Sentence lengths cluster uniformly within the standard generative AI band (18–24 words).'}
            </span>
          </div>
        </div>
      )}

      {/* Tab 2: Surprisal & Perplexity Flow */}
      {activeTab === 'surprisal' && (
        <div>
          <div className="text-xs text-[#666] mb-3">
            <span className="text-[11px] uppercase tracking-wider font-bold text-[#1A1A1A]">
              Sentence-by-Sentence Predictability Curve
            </span>
            <p className="text-xs font-serif italic text-[#666]">
              Calculates n-gram token transition predictability against human vs machine distribution corpora.
            </p>
          </div>

          <div className="bg-[#FDFDFB] p-4 border border-[#D1D1CF] h-44 flex items-end gap-1.5 overflow-x-auto">
            {sentences.map((s, idx) => {
              const heightPercent = Math.max(6, s.perplexitySurprisalScore);
              const isSelected = selectedSentenceIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => onSelectSentence(idx)}
                  className="flex-1 min-w-[20px] max-w-[40px] flex flex-col items-center justify-end h-full group cursor-pointer relative"
                  title={`Sentence #${idx + 1}: ${s.perplexitySurprisalScore}% Predictable`}
                >
                  <span className="text-[9px] font-mono text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5 font-bold">
                    {s.perplexitySurprisalScore}%
                  </span>
                  <div
                    className={`w-full transition-all ${
                      s.perplexitySurprisalScore >= 70
                        ? 'bg-[#F27D26]'
                        : s.perplexitySurprisalScore >= 40
                        ? 'bg-[#B45309]'
                        : 'bg-[#2E7D32]'
                    } ${isSelected ? 'ring-2 ring-[#1A1A1A]' : ''}`}
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-[9px] font-mono text-[#888] mt-1">
                    {idx + 1}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-3 text-xs text-[#666] flex items-center justify-between border-t border-[#E5E5E3] pt-2">
            <span>Average Predictability: <strong className="text-[#1A1A1A] font-mono">{metrics.avgPerplexitySurprisal}%</strong></span>
            <span className="text-[10px] uppercase tracking-wider text-[#888]">Higher value = more predictable / AI collocations</span>
          </div>
        </div>
      )}

      {/* Tab 3: Detected Trope Catalog */}
      {activeTab === 'tropes' && (
        <div>
          {allTropes.length === 0 ? (
            <div className="p-8 text-center bg-[#FDFDFB] border border-[#D1D1CF]">
              <CheckCircle2 className="w-6 h-6 text-[#2E7D32] mx-auto mb-2" />
              <p className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A]">
                No Synthetic Admissions Tropes Detected
              </p>
              <p className="text-xs font-serif italic text-[#666] mt-1">
                The essay avoids generative stock metaphors like "tapestry of experiences", "crucible of adversity", or "beacon of hope".
              </p>
            </div>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {allTropes.map((trope, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectSentence(trope.sentenceIndex)}
                  className="p-3 bg-[#F9F9F7] border-l-2 border-[#F27D26] border-y border-r border-[#D1D1CF] hover:border-[#1A1A1A] transition-all cursor-pointer text-xs"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-[#F27D26] flex items-center gap-1.5 font-mono">
                      <Tag className="w-3 h-3" />
                      "{trope.phrase}"
                    </span>
                    <span className="text-[9px] px-1.5 py-0.5 bg-white border border-[#D1D1CF] text-[#666] font-mono font-bold">
                      § {trope.sentenceIndex + 1}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#444] leading-relaxed mb-1">
                    {trope.explanation}
                  </p>
                  <p className="text-[10px] text-[#777] font-serif italic truncate">
                    "{trope.sentenceText}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Lexical Richness & Vocabulary Distribution */}
      {activeTab === 'vocabulary' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#FDFDFB] p-4 border border-[#D1D1CF]">
            <div className="text-[10px] uppercase tracking-widest font-bold text-[#777] mb-1">
              Type-Token Ratio (TTR)
            </div>
            <div className="text-3xl font-serif text-[#1A1A1A]">{metrics.lexicalTTR}</div>
            <p className="text-[11px] font-serif italic text-[#666] mt-2">
              Ratio of unique word types to total running tokens. Typical human admissions essays range between 0.48 – 0.65.
            </p>
          </div>

          <div className="bg-[#FDFDFB] p-4 border border-[#D1D1CF]">
            <div className="text-[10px] uppercase tracking-widest font-bold text-[#777] mb-1">
              Hapax Legomena Ratio
            </div>
            <div className="text-3xl font-serif text-[#1A1A1A]">{metrics.hapaxRatio}</div>
            <p className="text-[11px] font-serif italic text-[#666] mt-2">
              Proportion of vocabulary appearing only once in the piece, reflecting rich, non-repetitive word choices.
            </p>
          </div>

          <div className="bg-[#FDFDFB] p-4 border border-[#D1D1CF]">
            <div className="text-[10px] uppercase tracking-widest font-bold text-[#777] mb-1">
              Sensory Specificity Score
            </div>
            <div className="text-3xl font-serif text-[#1A1A1A]">{metrics.specificityIndex}%</div>
            <p className="text-[11px] font-serif italic text-[#666] mt-2">
              Frequency of real-world dates, exact numbers, tactile physical nouns, and quoted personal dialogue.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
