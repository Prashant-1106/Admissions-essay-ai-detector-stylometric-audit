import React, { useState } from 'react';
import { 
  FileText, 
  RotateCcw, 
  Play, 
  Sparkles, 
  BookOpen, 
  CheckCircle2, 
  AlertCircle, 
  Layers 
} from 'lucide-react';
import { EssayPreset } from '../types';
import { SAMPLE_ESSAYS } from '../data/sampleEssays';

interface EssayEditorProps {
  essayText: string;
  onTextChange: (text: string) => void;
  onSelectPreset: (preset: EssayPreset) => void;
  selectedPresetId: string | null;
  onAnalyze: () => void;
  wordCount: number;
  sentenceCount: number;
}

export const EssayEditor: React.FC<EssayEditorProps> = ({
  essayText,
  onTextChange,
  onSelectPreset,
  selectedPresetId,
  onAnalyze,
  wordCount,
  sentenceCount,
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'human' | 'ai' | 'hybrid' | 'edge'>('all');

  const filteredPresets = SAMPLE_ESSAYS.filter(preset => {
    if (activeCategoryFilter === 'all') return true;
    if (activeCategoryFilter === 'human') return preset.sourceType === 'human' || preset.sourceType === 'creative';
    if (activeCategoryFilter === 'ai') return preset.sourceType === 'ai' || preset.sourceType === 'adversarial';
    if (activeCategoryFilter === 'hybrid') return preset.sourceType === 'hybrid';
    if (activeCategoryFilter === 'edge') return preset.sourceType === 'esl' || preset.sourceType === 'adversarial' || preset.sourceType === 'creative';
    return true;
  });

  return (
    <div className="bg-white border border-[#D1D1CF] flex flex-col h-full shadow-xs">
      
      {/* Top Header & Presets Picker */}
      <div className="p-4 sm:p-5 border-b border-[#D1D1CF]">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
          <div className="flex items-center gap-2">
            <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
              Admissions Essay Input
            </h2>
          </div>
          <span className="text-[10px] uppercase tracking-wider text-[#777]">
            Paste student text or select test corpus
          </span>
        </div>

        {/* Sample Essays Selector */}
        <div className="bg-[#F9F9F7] p-3 border border-[#E5E5E3]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[#555] flex items-center gap-1.5">
              Reference Corpora:
            </span>
            <div className="flex gap-1">
              {(['all', 'human', 'ai', 'hybrid', 'edge'] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`text-[9px] uppercase tracking-wider px-2 py-0.5 font-bold transition-colors cursor-pointer ${
                    activeCategoryFilter === cat
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#666] hover:text-[#1A1A1A] bg-white border border-[#D1D1CF]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-36 overflow-y-auto pr-1">
            {filteredPresets.map(preset => {
              const isSelected = selectedPresetId === preset.id;
              
              let tagStyle = 'bg-emerald-50 text-emerald-800 border-emerald-300';
              if (preset.sourceType === 'ai') tagStyle = 'bg-rose-50 text-rose-800 border-rose-300';
              if (preset.sourceType === 'hybrid') tagStyle = 'bg-amber-50 text-amber-800 border-amber-300';
              if (preset.sourceType === 'esl') tagStyle = 'bg-sky-50 text-sky-800 border-sky-300';
              if (preset.sourceType === 'creative') tagStyle = 'bg-purple-50 text-purple-800 border-purple-300';
              if (preset.sourceType === 'adversarial') tagStyle = 'bg-orange-50 text-orange-800 border-orange-300';

              return (
                <button
                  key={preset.id}
                  id={`preset-${preset.id}`}
                  onClick={() => onSelectPreset(preset)}
                  className={`text-left p-2.5 border transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#FDFDFB] border-[#1A1A1A] ring-1 ring-[#1A1A1A]'
                      : 'bg-white hover:bg-[#F9F9F7] border-[#D1D1CF]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="font-serif italic font-medium truncate text-xs text-[#1A1A1A]">
                      {preset.title.split(':')[0]}
                    </span>
                    <span className={`text-[8px] uppercase tracking-wider px-1.5 py-0.5 border font-mono font-bold ${tagStyle}`}>
                      {preset.tag}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#666] line-clamp-1">
                    {preset.promptTopic.split(':')[0]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Textarea */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col min-h-[280px]">
        <textarea
          id="essay-input-textarea"
          value={essayText}
          onChange={e => onTextChange(e.target.value)}
          placeholder="Paste admissions essay draft here (minimum 2-3 sentences for statistically significant stylometric calculation)..."
          className="w-full flex-1 p-3.5 bg-[#FDFDFB] border border-[#D1D1CF] text-[#222] placeholder-[#888] focus:outline-none focus:border-[#1A1A1A] font-serif text-base leading-relaxed resize-none"
        />

        {/* Selected Preset Details Pill if active */}
        {selectedPresetId && (
          <div className="mt-3 p-2.5 bg-[#F9F9F7] border-l-2 border-[#1A1A1A] border-y border-r border-[#E5E5E3] text-xs text-[#444] flex items-start gap-2">
            <BookOpen className="w-3.5 h-3.5 text-[#1A1A1A] mt-0.5 shrink-0" />
            <div>
              <span className="font-bold text-[#1A1A1A]">
                {SAMPLE_ESSAYS.find(p => p.id === selectedPresetId)?.title}:
              </span>{' '}
              <span className="text-[#555] font-serif italic text-xs">
                {SAMPLE_ESSAYS.find(p => p.id === selectedPresetId)?.authorNote}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bar: Stats and Action Buttons */}
      <div className="p-4 sm:p-5 border-t border-[#D1D1CF] bg-[#F9F9F7] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-3 text-xs text-[#666]">
          <span className="text-[11px] uppercase tracking-wider">
            Words: <strong className="font-serif text-sm text-[#1A1A1A]">{wordCount}</strong>
          </span>
          <span className="text-[#D1D1CF]">•</span>
          <span className="text-[11px] uppercase tracking-wider">
            Sentences: <strong className="font-serif text-sm text-[#1A1A1A]">{sentenceCount}</strong>
          </span>
          {wordCount > 0 && wordCount < 60 && (
            <span className="text-[#F27D26] text-[10px] uppercase tracking-widest font-bold flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> Short draft
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <button
            id="clear-essay-btn"
            onClick={() => onTextChange('')}
            disabled={!essayText}
            className="px-3 py-1.5 text-[10px] uppercase tracking-widest font-bold text-[#666] hover:text-[#1A1A1A] hover:bg-white border border-transparent hover:border-[#D1D1CF] transition-colors disabled:opacity-40 cursor-pointer"
          >
            Clear Text
          </button>
          <button
            id="run-analysis-btn"
            onClick={onAnalyze}
            disabled={!essayText.trim()}
            className="px-4 py-2 border border-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Audit Forensics</span>
          </button>
        </div>
      </div>

    </div>
  );
};
