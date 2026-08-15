import { MarkerMatch, EvidenceItem, SentenceAnalysis, EssayMetrics } from '../types';

// Curated dictionary of high-confidence AI admissions tropes & synthetically polished phrases
const AI_TROPES: { pattern: RegExp; phrase: string; category: MarkerMatch['category']; severity: MarkerMatch['severity']; explanation: string }[] = [
  {
    pattern: /\b(tapestry of (?:experiences|life|challenges|diversity|culture|moments))\b/i,
    phrase: 'tapestry of [experiences/life]',
    category: 'trope',
    severity: 'high',
    explanation: 'A classic LLM admissions cliché rarely used by high school applicants in natural voice.'
  },
  {
    pattern: /\b(testament to (?:my|the|our|human|unwavering|resilience|growth))\b/i,
    phrase: 'testament to [resilience/growth]',
    category: 'trope',
    severity: 'high',
    explanation: 'High-frequency LLM conclusion marker used to artificially elevate everyday experiences.'
  },
  {
    pattern: /\b(crucible of (?:adversity|challenge|learning|competition|growth|life))\b/i,
    phrase: 'crucible of [adversity/growth]',
    category: 'trope',
    severity: 'high',
    explanation: 'Archaic dramatic metaphor characteristic of generative AI essays.'
  },
  {
    pattern: /\b(beacon of (?:hope|light|inspiration|knowledge|resilience))\b/i,
    phrase: 'beacon of [hope/knowledge]',
    category: 'trope',
    severity: 'medium',
    explanation: 'Overused synthetic metaphor common in AI moralizing summaries.'
  },
  {
    pattern: /\b(fostered (?:a|my|an)?\s*(?:deep-seated|profound|unwavering|insatiable|lifelong)?\s*(?:passion|curiosity|love|commitment))\b/i,
    phrase: 'fostered [a profound passion/curiosity]',
    category: 'trope',
    severity: 'high',
    explanation: 'Polished LLM formulation replacing direct authentic storytelling ("I got obsessed with...").'
  },
  {
    pattern: /\b(indelible mark (?:on|upon|in))\b/i,
    phrase: 'indelible mark on',
    category: 'cliche',
    severity: 'medium',
    explanation: 'Heavy AI stock phrase in reflection paragraphs.'
  },
  {
    pattern: /\b(not only\b[^\.\,\;]{3,50}\bbut also)\b/i,
    phrase: 'not only ... but also',
    category: 'synthetic_transition',
    severity: 'low',
    explanation: 'Classic balanced parallel rhetorical structure heavily favored by ChatGPT/Claude polishes.'
  },
  {
    pattern: /\b(navigating the (?:complexities|intricacies|nuances|challenges|landscape))\b/i,
    phrase: 'navigating the complexities/intricacies',
    category: 'cliche',
    severity: 'high',
    explanation: 'Signature LLM corporate-academic transition phrase.'
  },
  {
    pattern: /\b(catalyst for (?:my|personal|academic|transformative)?\s*(?:change|growth|transformation|discovery))\b/i,
    phrase: 'catalyst for growth/change',
    category: 'trope',
    severity: 'high',
    explanation: 'Standard generative model pivot from difficulty to self-improvement.'
  },
  {
    pattern: /\b(delve(?:s|d|ing)? into (?:the|my|these|this))\b/i,
    phrase: 'delve into',
    category: 'trope',
    severity: 'medium',
    explanation: 'Statistically disproportionate verb choice in LLM output.'
  },
  {
    pattern: /\b(pivotal role in shaping (?:my|who|the))\b/i,
    phrase: 'pivotal role in shaping',
    category: 'cliche',
    severity: 'medium',
    explanation: 'Formulaic AI self-reflection transition.'
  },
  {
    pattern: /\b(seamlessly (?:blend(?:s|ed|ing)?|integrat(?:e|es|ed|ing)|merg(?:e|es|ed|ing)))\b/i,
    phrase: 'seamlessly blend/integrate',
    category: 'cliche',
    severity: 'medium',
    explanation: 'Generic polishing adverb-verb pair.'
  },
  {
    pattern: /\b(embark (?:on|upon) (?:this|a|my|the) (?:journey|transformative|academic|next chapter))\b/i,
    phrase: 'embark on this journey/chapter',
    category: 'abstract_moralizing',
    severity: 'high',
    explanation: 'Synthetic essay conclusion trope.'
  },
  {
    pattern: /\b(in an increasingly (?:interconnected|complex|digital|globalized) world)\b/i,
    phrase: 'in an increasingly interconnected world',
    category: 'cliche',
    severity: 'high',
    explanation: 'Generic AI macro-filler opener.'
  },
  {
    pattern: /\b(quintessential (?:example|embodiment|experience))\b/i,
    phrase: 'quintessential example/experience',
    category: 'cliche',
    severity: 'medium',
    explanation: 'Vocabulary over-elevation typical of AI text enhancement.'
  },
  {
    pattern: /\b(unwavering commitment|insatiable curiosity|boundless enthusiasm)\b/i,
    phrase: 'unwavering commitment / insatiable curiosity',
    category: 'abstract_moralizing',
    severity: 'medium',
    explanation: 'Stock adjective-noun collocations over-indexed in GPT-4.'
  },
  {
    pattern: /\b(in the realm of|in this sphere of)\b/i,
    phrase: 'in the realm of',
    category: 'synthetic_transition',
    severity: 'low',
    explanation: 'Formal filler transition common in machine-polished prose.'
  },
  {
    pattern: /\b(underscores the importance of|serves as a poignant reminder)\b/i,
    phrase: 'underscores the importance / poignant reminder',
    category: 'abstract_moralizing',
    severity: 'high',
    explanation: 'Formulaic takeaway framing used by LLMs to conclude personal vignettes.'
  }
];

// ESL / Formulaic test-prep transition markers (IELTS / TOEFL / Stiff academic templates)
const ESL_DISCOURSE_MARKERS = [
  /\b(furthermore|moreover|in addition to this|on the other hand|henceforth|to conclude|in a nutshell|as a matter of fact|it is undeniable that|from my perspective|in my school days)\b/gi
];

// High-confidence concrete specificity signals (authenticity indicators)
const SPECIFICITY_INDICATORS = {
  numbersAndDates: /\b(19\d\d|20\d\d|\d+:\d+|\d+(?:\.\d+)?%|\$\d+(?:\.\d+)?|\d+\s*(?:am|pm|miles|meters|hours|minutes|seconds|degrees|pounds|kg|km))\b/gi,
  directDialogue: /["'“][^"'”]{3,120}["'”]/g,
  sensoryPhysicalTerms: /\b(rust|solder|grease|carburetor|sweat|bruise|stitching|whistle|screech|scratched|smell|drizzle|knees|muddy|blisters|chalk|burnt|flour|woodchip|screws|wrench|static)\b/gi,
  rawColloquialisms: /\b(kinda|gonna|screwed up|honestly|messed up|freaked out|clueless|stumbled|dumped|crammed|bogus|nerded out|sucked)\b/gi
};

// Sentence splitting logic that handles initials, quotes, and common abbreviations
export function splitIntoSentences(text: string): string[] {
  if (!text || text.trim().length === 0) return [];
  
  // Clean carriage returns
  const normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  
  // Protect common abbreviations from premature splitting
  const protectedText = normalized
    .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|vs|etc|e\.g|i\.e|U\.S|Jan|Feb|Mar|Apr|Aug|Sept|Oct|Nov|Dec)\.\s+/gi, '$1___DOT___ ')
    .replace(/(\d+)\.(\d+)/g, '$1___DEC___$2');

  // Split on sentence-ending punctuation followed by whitespace or line breaks
  const rawSentences = protectedText.match(/[^.!?\n]+[.!?]+(?:\s+|\n+|$)|[^.!?\n]+$/g) || [protectedText];

  return rawSentences
    .map(s => s.replace(/___DOT___/g, '.').replace(/___DEC___/g, '.').trim())
    .filter(s => s.length > 0);
}

// Tokenize words
export function tokenizeWords(text: string): string[] {
  return (text.toLowerCase().match(/\b[a-z0-9'-]+\b/g) || []);
}

// Calculate standard deviation
function calculateStdDev(values: number[], mean: number): number {
  if (values.length <= 1) return 0;
  const squareDiffs = values.map(val => Math.pow(val - mean, 2));
  const avgSquareDiff = squareDiffs.reduce((sum, d) => sum + d, 0) / values.length;
  return Math.sqrt(avgSquareDiff);
}

// Detect Tricolons ("A, B, and C" parallel triples)
function detectTricolons(sentence: string): boolean {
  // Regex for "X, Y, and Z" where each item is 1-4 words
  const tricolonRegex = /\b([a-z\s-]{2,20}),\s+([a-z\s-]{2,20}),\s+(?:and|or)\s+([a-z\s-]{2,20})\b/i;
  return tricolonRegex.test(sentence);
}

// Detect Participial Openers ("Having ...", "Standing ...", "Reflecting ...")
function hasParticipialOpener(sentence: string): boolean {
  return /^(?:Having|Standing|Reflecting|Stepping|Growing up|Navigating|Driven by|Fascinated by|Inspired by|Gazing)\b/i.test(sentence.trim());
}

// Estimate N-gram / Token Surprisal & Perplexity proxy
// Lower score means text is extremely predictable (AI-like); higher means idiosyncratic/surprising (Human-like)
function calculateSurprisalProxy(words: string[]): { surprisalScore: number; predictableCount: number } {
  if (words.length === 0) return { surprisalScore: 50, predictableCount: 0 };
  
  // Frequent LLM bigrams / trigrams commonly appearing in synthetic prose
  const predictableSequences = [
    'in order to', 'played a pivotal', 'a testament to', 'navigating the',
    'fostered a', 'passion for', 'deep-seated', 'resilience and',
    'catalyst for', 'tapestry of', 'crucible of', 'not only',
    'but also', 'in conclusion', 'valuable lesson', 'seamlessly',
    'indelible mark', 'unwavering commitment', 'profound realization',
    'transformative journey', 'embark upon', 'beacon of', 'integral part',
    'delve into', 'invaluable experience', 'broaden my horizons',
    'sparked my curiosity', 'solidified my desire', 'shaped who i am'
  ];

  const fullText = words.join(' ');
  let matches = 0;
  for (const seq of predictableSequences) {
    if (fullText.includes(seq)) {
      matches += 1;
    }
  }

  // Common high-frequency stopwords vs unique vocabulary
  const uniqueCount = new Set(words).size;
  const ttr = uniqueCount / words.length;

  // Predictability index from 0 (very surprising/human) to 100 (very predictable/smooth)
  let predictability = 35; // baseline
  predictability += matches * 18;
  
  // Very smooth, moderate length sentences with high standard academic stopwords are typical of LLMs
  if (words.length >= 18 && words.length <= 26) {
    predictability += 10;
  }
  
  if (ttr > 0.85 && words.length > 15) {
    // Artificial vocabulary dispersion without repeated simple conjunctions
    predictability += 8;
  }

  return {
    surprisalScore: Math.min(100, Math.max(5, predictability)),
    predictableCount: matches
  };
}

// Analyze single sentence in depth
export function analyzeSentence(
  text: string,
  index: number,
  prevLength: number | null,
  essayMeanLength: number,
  isESLMode: boolean = false
): SentenceAnalysis {
  const words = tokenizeWords(text);
  const wordCount = words.length;
  const charCount = text.length;

  // 1. Check AI Tropes & Marker matches
  const matchedMarkers: MarkerMatch[] = [];
  let tropePenalty = 0;

  for (const trope of AI_TROPES) {
    if (trope.pattern.test(text)) {
      matchedMarkers.push({
        phrase: trope.phrase,
        category: trope.category,
        severity: trope.severity,
        explanation: trope.explanation
      });
      tropePenalty += trope.severity === 'high' ? 30 : trope.severity === 'medium' ? 18 : 8;
    }
  }

  // 2. Syntactic Symmetry & Rhetorical Patterns
  let syntacticSymmetry = 25; // baseline
  const isTricolon = detectTricolons(text);
  const isParticipial = hasParticipialOpener(text);
  const hasSemicolon = text.includes(';');
  const hasEmDash = text.includes('—') || text.includes('--');
  const hasNotOnly = /\bnot only\b.*\bbut also\b/i.test(text);

  if (isTricolon) syntacticSymmetry += 25;
  if (isParticipial) syntacticSymmetry += 20;
  if (hasNotOnly) syntacticSymmetry += 25;
  if (hasSemicolon) {
    const parts = text.split(';');
    if (parts.length === 2) {
      const w1 = tokenizeWords(parts[0]).length;
      const w2 = tokenizeWords(parts[1]).length;
      if (Math.abs(w1 - w2) <= 3) {
        syntacticSymmetry += 20; // Symmetrical balanced semicolon clause
      }
    }
  }
  syntacticSymmetry = Math.min(100, syntacticSymmetry);

  // 3. Rhythm / Burstiness Deviation
  // AI sentences cluster tightly around 18-24 words. Human sentences vary wildly.
  let burstinessDeviation = 0;
  if (prevLength !== null) {
    const delta = Math.abs(wordCount - prevLength);
    // If delta is very small (< 4 words) across medium length sentences, rhythm is artificially uniform
    if (delta <= 3 && wordCount >= 16 && wordCount <= 26) {
      burstinessDeviation = 70; // highly uniform cadence
    } else if (delta > 10) {
      burstinessDeviation = 15; // natural dynamic human rhythm shift
    } else {
      burstinessDeviation = 40;
    }
  } else {
    // First sentence check against typical LLM length
    burstinessDeviation = (wordCount >= 18 && wordCount <= 26) ? 60 : 30;
  }

  // 4. Perplexity / Surprisal Proxy
  const { surprisalScore, predictableCount } = calculateSurprisalProxy(words);

  // 5. Specificity & Micro-Detail Entropy (Authenticity score)
  let specificityPoints = 0;
  const numbersMatch = text.match(SPECIFICITY_INDICATORS.numbersAndDates);
  if (numbersMatch) specificityPoints += numbersMatch.length * 20;

  const dialogueMatch = text.match(SPECIFICITY_INDICATORS.directDialogue);
  if (dialogueMatch) specificityPoints += 30;

  const sensoryMatch = text.match(SPECIFICITY_INDICATORS.sensoryPhysicalTerms);
  if (sensoryMatch) specificityPoints += sensoryMatch.length * 25;

  const colloquialMatch = text.match(SPECIFICITY_INDICATORS.rawColloquialisms);
  if (colloquialMatch) specificityPoints += colloquialMatch.length * 20;

  const specificityScore = Math.min(100, specificityPoints);

  // 6. Lexical Diversity
  const uniqueWords = new Set(words).size;
  const lexicalDiversityScore = words.length > 0 ? Math.round((uniqueWords / words.length) * 100) : 100;

  // 7. Multi-factorial Composite AI Probability Scoring
  // Weighted signals:
  // - Trope penalty (35%)
  // - Surprisal/Perplexity predictability (25%)
  // - Syntactic symmetry (20%)
  // - Rhythm uniformity (15%)
  // - Negative weight from Specificity (-25%)
  let compositeAi = (
    (tropePenalty * 0.35) +
    (surprisalScore * 0.25) +
    (syntacticSymmetry * 0.20) +
    (burstinessDeviation * 0.15)
  );

  // Specificity discount: raw sensory memories/numbers drastically lower AI probability
  compositeAi -= (specificityScore * 0.30);

  // ESL Calibration Adjustment
  let eslFlag = false;
  for (const marker of ESL_DISCOURSE_MARKERS) {
    if (marker.test(text)) {
      eslFlag = true;
      break;
    }
  }

  if (isESLMode && eslFlag) {
    // In ESL mode, standard formal transition markers shouldn't be penalized as synthetic polish
    // if there's no high-severity AI trope present
    if (tropePenalty < 20) {
      compositeAi = Math.max(10, compositeAi * 0.70);
    }
  }

  const overallAiProbability = Math.min(99, Math.max(2, Math.round(compositeAi)));

  // Determine classification
  let classification: SentenceAnalysis['classification'] = 'human';
  if (overallAiProbability >= 72) {
    classification = 'ai_generated';
  } else if (overallAiProbability >= 52) {
    classification = 'heavy_polish';
  } else if (overallAiProbability >= 35) {
    classification = 'slight_polish';
  }

  // Evidence list building
  const evidence: EvidenceItem[] = [];

  if (matchedMarkers.length > 0) {
    evidence.push({
      signal: 'Rhetorical Admissions Trope',
      verdict: 'strongly_ai_like',
      description: `Contains known generative trope: "${matchedMarkers.map(m => m.phrase).join(', ')}"`,
      score: Math.min(100, tropePenalty)
    });
  }

  if (surprisalScore >= 60 || predictableCount > 0) {
    evidence.push({
      signal: 'Statistical Surprisal / N-gram Predictability',
      verdict: surprisalScore >= 75 ? 'strongly_ai_like' : 'ai_like',
      description: `Phrase sequencing matches high-probability generative token distributions (${predictableCount} stock collocations).`,
      score: surprisalScore
    });
  } else {
    evidence.push({
      signal: 'Statistical Surprisal / N-gram Predictability',
      verdict: 'human_like',
      description: 'Idiosyncratic phrasing with high surprisal and natural lexical friction.',
      score: surprisalScore
    });
  }

  if (syntacticSymmetry >= 60) {
    const reasons = [];
    if (isTricolon) reasons.push('rule-of-three tricolon');
    if (isParticipial) reasons.push('participial opener');
    if (hasNotOnly) reasons.push('parallel contrast structure');
    evidence.push({
      signal: 'Syntactic Symmetry & Balance',
      verdict: 'ai_like',
      description: `Sentence displays formulaic rhetorical balance (${reasons.join(', ')}).`,
      score: syntacticSymmetry
    });
  }

  if (burstinessDeviation >= 60) {
    evidence.push({
      signal: 'Cadence & Burstiness',
      verdict: 'ai_like',
      description: `Uniform sentence length (${wordCount} words) closely mirrors adjacent pacing without organic rhythm shift.`,
      score: burstinessDeviation
    });
  } else if (burstinessDeviation <= 20) {
    evidence.push({
      signal: 'Cadence & Burstiness',
      verdict: 'human_like',
      description: `Organic rhythmic shift (${wordCount} words vs prior ${prevLength ?? 0} words) typical of human cadence.`,
      score: burstinessDeviation
    });
  }

  if (specificityScore >= 30) {
    evidence.push({
      signal: 'Empirical Sensory Details',
      verdict: 'human_like',
      description: 'Contains concrete real-world anchors (dialogue, physical nouns, or measurements) rarely synthesized unprompted.',
      score: 100 - specificityScore
    });
  }

  // Primary plain-English reason
  let primaryReason = 'Natural sentence flow with authentic word selection and irregular rhythm.';
  if (matchedMarkers.length > 0) {
    primaryReason = `Flagged for synthetic admissions trope "${matchedMarkers[0].phrase}" (${matchedMarkers[0].explanation})`;
  } else if (overallAiProbability >= 65) {
    primaryReason = `Unnaturally smooth sequence of ${wordCount} words with high n-gram predictability and formulaic structural balance.`;
  } else if (overallAiProbability >= 40) {
    primaryReason = 'Shows characteristics of minor AI polishing or elevated corporate-academic phrasing.';
  }

  return {
    index,
    text,
    wordCount,
    charCount,
    perplexitySurprisalScore: surprisalScore,
    burstinessDeviation,
    syntacticSymmetryScore: syntacticSymmetry,
    lexicalDiversityScore,
    aiTropeScore: Math.min(100, tropePenalty),
    specificityScore,
    overallAiProbability,
    classification,
    markers: matchedMarkers,
    evidence,
    primaryReason
  };
}

// Analyze entire essay
export function analyzeEssay(
  rawText: string,
  isESLMode: boolean = false
): { sentenceAnalyses: SentenceAnalysis[]; metrics: EssayMetrics } {
  const cleanText = rawText.trim();
  const sentences = splitIntoSentences(cleanText);
  const words = tokenizeWords(cleanText);
  const paragraphs = cleanText.split(/\n\s*\n/).filter(p => p.trim().length > 0);

  if (sentences.length === 0 || words.length === 0) {
    return {
      sentenceAnalyses: [],
      metrics: {
        totalWords: 0,
        totalSentences: 0,
        totalParagraphs: 0,
        meanSentenceLength: 0,
        sentenceLengthStdDev: 0,
        burstinessCV: 0,
        avgPerplexitySurprisal: 0,
        lexicalTTR: 0,
        hapaxRatio: 0,
        specificityIndex: 0,
        tropeDensity: 0,
        overallAiScore: 0,
        classification: 'authentic_human',
        confidenceTier: 'low_borderline',
        humanSentenceCount: 0,
        polishSentenceCount: 0,
        aiSentenceCount: 0,
        executiveSummary: 'Please provide text to begin analysis.'
      }
    };
  }

  // Sentence lengths
  const sentenceLengths = sentences.map(s => tokenizeWords(s).length);
  const meanLength = sentenceLengths.reduce((a, b) => a + b, 0) / sentenceLengths.length;
  const stdDev = calculateStdDev(sentenceLengths, meanLength);
  
  // Burstiness Coefficient of Variation: CV = stdDev / mean
  // Human writing CV > 0.45; AI writing CV < 0.28
  const burstinessCV = meanLength > 0 ? Number((stdDev / meanLength).toFixed(3)) : 0;

  // Process each sentence
  const sentenceAnalyses: SentenceAnalysis[] = [];
  let prevLen: number | null = null;

  for (let i = 0; i < sentences.length; i++) {
    const analysis = analyzeSentence(sentences[i], i, prevLen, meanLength, isESLMode);
    sentenceAnalyses.push(analysis);
    prevLen = analysis.wordCount;
  }

  // Aggregate stats
  let totalAiSum = 0;
  let totalSurprisalSum = 0;
  let totalTropeCount = 0;
  let totalSpecificity = 0;
  let humanCount = 0;
  let polishCount = 0;
  let aiCount = 0;

  for (const s of sentenceAnalyses) {
    totalAiSum += s.overallAiProbability;
    totalSurprisalSum += s.perplexitySurprisalScore;
    totalTropeCount += s.markers.length;
    totalSpecificity += s.specificityScore;

    if (s.classification === 'human') humanCount++;
    else if (s.classification === 'slight_polish' || s.classification === 'heavy_polish') polishCount++;
    else aiCount++;
  }

  const avgSurprisal = Math.round(totalSurprisalSum / sentenceAnalyses.length);
  const avgSpecificity = Math.round(totalSpecificity / sentenceAnalyses.length);

  // Vocabulary richness (Type-Token Ratio & Hapax Legomena)
  const wordFreqMap = new Map<string, number>();
  for (const w of words) {
    wordFreqMap.set(w, (wordFreqMap.get(w) || 0) + 1);
  }
  const uniqueCount = wordFreqMap.size;
  const lexicalTTR = Number((uniqueCount / words.length).toFixed(3));

  let hapaxCount = 0;
  for (const count of wordFreqMap.values()) {
    if (count === 1) hapaxCount++;
  }
  const hapaxRatio = Number((hapaxCount / uniqueCount).toFixed(3));

  // Global Essay AI Score Calculation
  // Combine sentence mean probability with macro burstiness CV and global trope density
  let macroAiScore = totalAiSum / sentenceAnalyses.length;

  // Burstiness modifier:
  // If CV < 0.30 -> heavy AI indicator (+12 to +20 points)
  // If CV > 0.55 -> strong human indicator (-15 points)
  if (burstinessCV < 0.25) {
    macroAiScore += 18;
  } else if (burstinessCV < 0.35) {
    macroAiScore += 8;
  } else if (burstinessCV > 0.50) {
    macroAiScore -= 14;
  }

  // Hapax & Specificity modifier:
  if (hapaxRatio > 0.65 && avgSpecificity > 25) {
    macroAiScore -= 10;
  }

  // Clamp 0-100
  const finalAiScore = Math.min(99, Math.max(1, Math.round(macroAiScore)));

  // Determine overall classification
  let essayClass: EssayMetrics['classification'] = 'authentic_human';
  if (finalAiScore >= 75) {
    essayClass = 'fully_synthetic';
  } else if (finalAiScore >= 55) {
    essayClass = 'predominantly_ai';
  } else if (finalAiScore >= 30) {
    essayClass = 'human_with_ai_polish';
  }

  // Confidence tier
  let confidence: EssayMetrics['confidenceTier'] = 'moderate';
  if (finalAiScore > 85 || finalAiScore < 20) {
    confidence = 'high';
  } else if (finalAiScore >= 40 && finalAiScore <= 60) {
    confidence = 'low_borderline';
  }

  // Executive summary generation
  let summary = '';
  if (essayClass === 'fully_synthetic') {
    summary = `High probability of synthetic generation (${finalAiScore}% AI score). The prose exhibits unnaturally flat rhythm variance (CV: ${burstinessCV}), ${totalTropeCount} standard generative admissions tropes, and high predictability across sentence transitions.`;
  } else if (essayClass === 'predominantly_ai') {
    summary = `Significant machine-generated structures detected (${finalAiScore}% AI score). While some personal framing exists, ${aiCount + polishCount} of ${sentences.length} sentences rely on formulaic LLM synthesis and abstract takeaways.`;
  } else if (essayClass === 'human_with_ai_polish') {
    summary = `Hybrid signature detected (${finalAiScore}% AI score). The core narrative appears human-authored, but several sentences exhibit the elevated vocabulary, smoothed transitions, and symmetric clause structures typical of LLM polishing (e.g. ChatGPT / Claude enhancement).`;
  } else {
    summary = `Authentic human writing signature (${finalAiScore}% AI score). Features dynamic rhythmic burstiness (CV: ${burstinessCV}), organic lexical surprises, and concrete sensory anchors with absence of synthetic admissions tropes.`;
  }

  return {
    sentenceAnalyses,
    metrics: {
      totalWords: words.length,
      totalSentences: sentences.length,
      totalParagraphs: paragraphs.length,
      meanSentenceLength: Number(meanLength.toFixed(1)),
      sentenceLengthStdDev: Number(stdDev.toFixed(1)),
      burstinessCV,
      avgPerplexitySurprisal: avgSurprisal,
      lexicalTTR,
      hapaxRatio,
      specificityIndex: avgSpecificity,
      tropeDensity: Number(((totalTropeCount / words.length) * 100).toFixed(2)),
      overallAiScore: finalAiScore,
      classification: essayClass,
      confidenceTier: confidence,
      humanSentenceCount: humanCount,
      polishSentenceCount: polishCount,
      aiSentenceCount: aiCount,
      executiveSummary: summary
    }
  };
}
