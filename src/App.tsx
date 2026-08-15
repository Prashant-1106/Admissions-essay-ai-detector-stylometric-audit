import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { EssayEditor } from './components/EssayEditor';
import { HeatmapViewer } from './components/HeatmapViewer';
import { SentenceInspector } from './components/SentenceInspector';
import { EssayDiagnostics } from './components/EssayDiagnostics';
import { BenchmarkModal } from './components/BenchmarkModal';
import { ReportModal } from './components/ReportModal';
import { GuideModal } from './components/GuideModal';
import { SAMPLE_ESSAYS } from './data/sampleEssays';
import { analyzeEssay, tokenizeWords } from './engine/stylometrics';
import { EssayPreset, SentenceAnalysis, EssayMetrics } from './types';
import { Globe2 } from 'lucide-react';

export default function App() {
  // Active essay text state (initialize with the high-yield authentic sample)
  const [essayText, setEssayText] = useState<string>(SAMPLE_ESSAYS[0].text);
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(SAMPLE_ESSAYS[0].id);
  const [isESLMode, setIsESLMode] = useState<boolean>(false);
  const [selectedSentenceIndex, setSelectedSentenceIndex] = useState<number | null>(0);

  // Modals state
  const [isBenchmarkOpen, setIsBenchmarkOpen] = useState<boolean>(false);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  // Compute analysis via engine
  const { sentenceAnalyses, metrics } = useMemo(() => {
    return analyzeEssay(essayText, isESLMode);
  }, [essayText, isESLMode]);

  // Keep selected sentence in valid range
  useEffect(() => {
    if (sentenceAnalyses.length === 0) {
      setSelectedSentenceIndex(null);
    } else if (selectedSentenceIndex === null || selectedSentenceIndex >= sentenceAnalyses.length) {
      setSelectedSentenceIndex(0);
    }
  }, [sentenceAnalyses.length, selectedSentenceIndex]);

  // Handle Preset selection
  const handleSelectPreset = (preset: EssayPreset) => {
    setEssayText(preset.text);
    setSelectedPresetId(preset.id);
    setSelectedSentenceIndex(0);
  };

  // Handle text modification
  const handleTextChange = (text: string) => {
    setEssayText(text);
    setSelectedPresetId(null);
  };

  // Handle sentence navigation
  const handleNextSentence = () => {
    if (selectedSentenceIndex !== null && selectedSentenceIndex < sentenceAnalyses.length - 1) {
      setSelectedSentenceIndex(selectedSentenceIndex + 1);
    }
  };

  const handlePrevSentence = () => {
    if (selectedSentenceIndex !== null && selectedSentenceIndex > 0) {
      setSelectedSentenceIndex(selectedSentenceIndex - 1);
    }
  };

  const activeSentence: SentenceAnalysis | null = 
    selectedSentenceIndex !== null && sentenceAnalyses[selectedSentenceIndex] 
      ? sentenceAnalyses[selectedSentenceIndex] 
      : null;

  const wordCount = tokenizeWords(essayText).length;
  const sentenceCount = sentenceAnalyses.length;

  return (
    <div className="min-h-screen bg-[#FDFDFB] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#1A1A1A] selection:text-white">
      
      {/* Editorial Header */}
      <Header
        metrics={metrics}
        isESLMode={isESLMode}
        onToggleESL={() => setIsESLMode(!isESLMode)}
        onOpenBenchmark={() => setIsBenchmarkOpen(true)}
        onOpenReport={() => setIsReportOpen(true)}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* ESL Mode Notification Banner if active */}
        {isESLMode && (
          <div className="p-3.5 bg-[#FFFDF5] border-l-2 border-l-[#F27D26] border-y border-r border-[#D1D1CF] text-xs text-[#333] flex items-center justify-between shadow-xs">
            <div className="flex items-center space-x-2.5">
              <Globe2 className="w-4 h-4 text-[#F27D26] shrink-0" />
              <span className="font-serif">
                <strong className="font-sans font-bold uppercase tracking-wider text-[10px] text-[#1A1A1A]">ESL / Academic Safeguard Lens Active:</strong> Standard formal test-prep discourse markers (e.g. "Furthermore", "Moreover") are discounted to prevent false-positive penalization of non-native English writers.
              </span>
            </div>
            <button
              onClick={() => setIsESLMode(false)}
              className="text-[#F27D26] hover:text-[#1A1A1A] font-bold uppercase tracking-widest text-[9px] underline ml-3 shrink-0 cursor-pointer"
            >
              Disable
            </button>
          </div>
        )}

        {/* Primary 3-Column / 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Column 1: Essay Editor & Presets (4 cols on lg) */}
          <div className="lg:col-span-4 h-full">
            <EssayEditor
              essayText={essayText}
              onTextChange={handleTextChange}
              onSelectPreset={handleSelectPreset}
              selectedPresetId={selectedPresetId}
              onAnalyze={() => {}}
              wordCount={wordCount}
              sentenceCount={sentenceCount}
            />
          </div>

          {/* Column 2: Interactive Sentence Heatmap Viewer (5 cols on lg) */}
          <div className="lg:col-span-5 h-full">
            <HeatmapViewer
              sentences={sentenceAnalyses}
              metrics={metrics}
              selectedSentenceIndex={selectedSentenceIndex}
              onSelectSentence={setSelectedSentenceIndex}
            />
          </div>

          {/* Column 3: Deep Sentence Evidence Inspector (3 cols on lg) */}
          <div className="lg:col-span-3 h-full">
            <SentenceInspector
              sentence={activeSentence}
              totalSentences={sentenceAnalyses.length}
              onNextSentence={handleNextSentence}
              onPrevSentence={handlePrevSentence}
            />
          </div>

        </div>

        {/* Bottom Section: Holistic Diagnostics & Visualizers */}
        {sentenceAnalyses.length > 0 && (
          <div className="w-full">
            <EssayDiagnostics
              sentences={sentenceAnalyses}
              metrics={metrics}
              selectedSentenceIndex={selectedSentenceIndex}
              onSelectSentence={setSelectedSentenceIndex}
            />
          </div>
        )}

      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#D1D1CF] bg-white py-4 px-6 text-[10px] uppercase tracking-widest text-[#777]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            © 2024 Veritas Analytics Inc. • Grounded Stylometric & Linguistic Engine
          </span>
          <div className="flex items-center space-x-4 text-[#555]">
            <button
              onClick={() => setIsBenchmarkOpen(true)}
              className="hover:text-[#1A1A1A] transition-colors cursor-pointer font-bold"
            >
              540-Essay Corpus Benchmark
            </button>
            <span className="text-[#D1D1CF]">•</span>
            <button
              onClick={() => setIsGuideOpen(true)}
              className="hover:text-[#1A1A1A] transition-colors cursor-pointer font-bold"
            >
              Methodology
            </button>
          </div>
        </div>
      </footer>

      {/* Benchmark & Case Studies Modal */}
      <BenchmarkModal
        isOpen={isBenchmarkOpen}
        onClose={() => setIsBenchmarkOpen(false)}
        onSelectCaseExcerpt={(excerpt) => {
          setEssayText(excerpt);
          setSelectedPresetId(null);
          setSelectedSentenceIndex(0);
        }}
      />

      {/* Printable Report Modal */}
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        metrics={metrics}
        sentences={sentenceAnalyses}
        isESLMode={isESLMode}
      />

      {/* Guide Modal */}
      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

    </div>
  );
}
