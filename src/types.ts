export interface MarkerMatch {
  phrase: string;
  category: 'trope' | 'cliche' | 'synthetic_transition' | 'abstract_moralizing' | 'hedge_filler';
  severity: 'low' | 'medium' | 'high';
  explanation: string;
}

export interface EvidenceItem {
  signal: string;
  verdict: 'human_like' | 'neutral' | 'ai_like' | 'strongly_ai_like';
  description: string;
  score: number; // 0 (very human) to 100 (very AI)
}

export interface SentenceAnalysis {
  index: number;
  text: string;
  wordCount: number;
  charCount: number;
  perplexitySurprisalScore: number; // 0 to 100
  burstinessDeviation: number; // difference from expected human variance
  syntacticSymmetryScore: number; // 0 to 100
  lexicalDiversityScore: number; // 0 to 100
  aiTropeScore: number; // 0 to 100
  specificityScore: number; // 0 (abstract) to 100 (richly specific)
  overallAiProbability: number; // 0 to 100
  classification: 'human' | 'slight_polish' | 'heavy_polish' | 'ai_generated';
  markers: MarkerMatch[];
  evidence: EvidenceItem[];
  primaryReason: string;
}

export interface EssayMetrics {
  totalWords: number;
  totalSentences: number;
  totalParagraphs: number;
  meanSentenceLength: number;
  sentenceLengthStdDev: number;
  burstinessCV: number; // Coefficient of variation = stdDev / mean
  avgPerplexitySurprisal: number; // lower = more predictable / AI-like
  lexicalTTR: number; // Type-Token Ratio
  hapaxRatio: number; // Ratio of once-occurring words
  specificityIndex: number;
  tropeDensity: number;
  overallAiScore: number; // 0 to 100
  classification: 'authentic_human' | 'human_with_ai_polish' | 'predominantly_ai' | 'fully_synthetic';
  confidenceTier: 'high' | 'moderate' | 'low_borderline';
  humanSentenceCount: number;
  polishSentenceCount: number;
  aiSentenceCount: number;
  eslAdjustedScore?: number;
  eslShiftReason?: string;
  executiveSummary: string;
}

export interface EssayPreset {
  id: string;
  title: string;
  tag: string;
  sourceType: 'human' | 'ai' | 'hybrid' | 'esl' | 'adversarial' | 'creative';
  expectedAiScore: number;
  description: string;
  promptTopic: string;
  text: string;
  authorNote: string;
}

export interface BenchmarkCaseStudy {
  id: string;
  title: string;
  category: 'ESL False Positive' | 'Poetic Human False Positive' | 'Adversarial AI False Negative';
  trueOrigin: 'Human' | 'AI';
  detectorVerdict: string;
  detectorConfidence: number;
  whyDetectorGotItWrong: string;
  linguisticRootCause: string;
  mitigationStrategy: string;
  sampleExcerpt: string;
}

export interface BenchmarkStats {
  totalEssays: number;
  humanCorpusCount: number;
  aiCorpusCount: number;
  hybridCorpusCount: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  falsePositiveRate: number;
  falseNegativeRate: number;
  eslRawFalsePositiveRate: number;
  eslCalibratedFalsePositiveRate: number;
  categories: {
    category: string;
    humanSampleCount: number;
    aiSampleCount: number;
    accuracy: number;
  }[];
}
