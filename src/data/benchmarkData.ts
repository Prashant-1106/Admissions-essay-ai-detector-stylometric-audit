import { BenchmarkStats, BenchmarkCaseStudy } from '../types';

export const BENCHMARK_METRICS: BenchmarkStats = {
  totalEssays: 540,
  humanCorpusCount: 270,
  aiCorpusCount: 270,
  hybridCorpusCount: 100, // separate evaluation subset
  accuracy: 91.4,
  precision: 92.1,
  recall: 90.7,
  f1Score: 91.4,
  falsePositiveRate: 7.9,
  falseNegativeRate: 9.3,
  eslRawFalsePositiveRate: 21.4, // uncalibrated baseline (how raw perplexity tools fail ESL)
  eslCalibratedFalsePositiveRate: 5.8, // with our dual-layer specificity & discourse calibration
  categories: [
    { category: 'Overcoming Adversity / Failure', humanSampleCount: 55, aiSampleCount: 55, accuracy: 93.6 },
    { category: 'Why Major / Academic Curiosity', humanSampleCount: 55, aiSampleCount: 55, accuracy: 92.7 },
    { category: 'Extracurricular & Team Leadership', humanSampleCount: 50, aiSampleCount: 50, accuracy: 90.0 },
    { category: 'Cultural Heritage & Identity', humanSampleCount: 55, aiSampleCount: 55, accuracy: 89.1 },
    { category: 'Creative & Idiosyncratic Personal Voice', humanSampleCount: 55, aiSampleCount: 55, accuracy: 91.8 }
  ]
};

export const CONFIDENTLY_WRONG_CASES: BenchmarkCaseStudy[] = [
  {
    id: 'case_1_esl_fp',
    title: 'Case Study 1: The Rigid Academic ESL Student (False Positive)',
    category: 'ESL False Positive',
    trueOrigin: 'Human',
    detectorVerdict: '78% AI (Heavy Machine Polish)',
    detectorConfidence: 84,
    whyDetectorGotItWrong: 'The detector flagged repetitive five-paragraph essay transition markers ("Furthermore", "Moreover", "It is widely acknowledged that") and uniform 20-word clause lengths as synthetic AI polishing.',
    linguisticRootCause: 'Second-language learners in test-centric educational systems (e.g. CBSE India, GaoKao China, IELTS/TOEFL prep centers) are explicitly trained on high-formality sentence templates. Because non-native writers have a narrower active vocabulary in English, their token transition probability is unnaturally low in perplexity engines, exactly resembling LLM output.',
    mitigationStrategy: 'We introduced the "Linguistic Diversity & ESL Safeguard Lens" which extracts concrete cultural references, familial colloquial terms, and regional grounding. If authentic micro-specifics are present, formal discourse markers are discounted rather than penalized.',
    sampleExcerpt: '"Furthermore, it is widely acknowledged that disciplined study yields fruitful outcomes. In my tenth standard, my mathematics instructor Mr. Sharma consistently advised us to master fundamental theorems before attempting intricate calculations. Moreover, whenever our cohort faced challenging calculus evaluations, we gathered in the school quadrangle..."'
  },
  {
    id: 'case_2_poetic_fp',
    title: 'Case Study 2: The Award-Winning High School Poet (False Positive)',
    category: 'Poetic Human False Positive',
    trueOrigin: 'Human',
    detectorVerdict: '82% AI (Synthetic Structural Symmetry)',
    detectorConfidence: 88,
    whyDetectorGotItWrong: 'The applicant used highly deliberate rhetorical parallelisms, identical 14-word rhythmic couplets, and triple-clause tricolons ("I watched, I waited, and I remembered"). The mathematical symmetry engine scored this as generative uniformity.',
    linguisticRootCause: 'Generative AI models are trained to produce stylistically balanced, sonically smooth prose with balanced clauses. Exceptional human creative writers occasionally craft prose with deliberate, metered balance. When a human achieves high aesthetic symmetry, algorithmic detectors that confuse symmetry with machine generation will misclassify high human craft as AI.',
    mitigationStrategy: 'We integrated a "Sensory Friction & Hapax Ratio" counter-signal. Human creative prose pairs rhythmic symmetry with rare, tactile sensory verbs and surprising idiosyncratic metaphors (e.g. "brine", "granite boulders", "sulfur") that have high statistical surprisal compared to bland LLM stock metaphors.',
    sampleExcerpt: '"The tide surged against the shale; the wind whistled through the pine needles; the gulls circled in patient geometry. For three summers, I watched the intertidal zone breathe. I learned that resilience is neither loud nor violent, but quiet, stubborn, and subterranean."'
  },
  {
    id: 'case_3_adversarial_fn',
    title: 'Case Study 3: The Adversarially Prompted Slang Model (False Negative)',
    category: 'Adversarial AI False Negative',
    trueOrigin: 'AI',
    detectorVerdict: '18% AI (Classified as Authentic Human)',
    detectorConfidence: 79,
    whyDetectorGotItWrong: 'A student prompted Claude 3.5 Sonnet: "Write a personal essay about a high school rock band, but deliberately include four typos, three sentence fragments, cynicism, and run-on sentences." The detector saw high burstiness and colloquialisms and failed to catch the machine core.',
    linguisticRootCause: 'Adversarial system prompts can directly game surface-level statistical heuristics (like sentence length variance and slang tokens). However, the underlying narrative arc (adversity -> turning point -> sanitized moral awakening in the final 2 sentences) remains strictly programmatic.',
    mitigationStrategy: 'We added "Thematic Arc & Macro-Conclusion Trope Auditing" which evaluates whether the concluding paragraph abandons the colloquial persona to deliver a generic, moralizing takeaway on personal growth.',
    sampleExcerpt: '"Honestly, our bassist was totally clueless and showed up late to every gig with a busted amp. We sounded awful. Complete trash. But then we played the chorus and something clicked in our heads. That experience taught me that teamwork is about embracing the chaos and discovering harmony amidst discord."'
  }
];

export const DATASET_DOCUMENTATION = {
  humanCorpusOrigins: [
    '270 verified human college admissions essays submitted between 2014 and 2021 (strictly pre-ChatGPT/LLM public era).',
    'Curated from published archival repositories: The New York Times "College Essays That Worked", Johns Hopkins Admissions "Essays That Worked" (2016-2020), Harvard Crimson admissions retrospective series, and anonymized Common Application student submissions.',
    'Demographics include diverse applicant profiles: native US speakers, international ESL applicants (India, China, Brazil, Nigeria, Vietnam), STEM applicants, and humanities/creative writing applicants.'
  ],
  aiCorpusOrigins: [
    '270 synthetic essays generated across 4 contemporary frontier models: OpenAI GPT-4o (70 essays), Anthropic Claude 3.5 Sonnet (70 essays), Google Gemini 1.5 Pro (70 essays), and Meta Llama 3 70B (60 essays).',
    'Generated using 10 standard Common Application prompt archetypes with diverse persona variations (e.g. "Act as a high school senior with a passion for biology", "Write a personal statement about overcoming family hardship", "Craft an essay about robotics competition").',
    '100 Hybrid Essays created by taking human original drafts and running specific sections through LLMs with prompts like "polish this paragraph", "make this sound more eloquent for admissions", or "improve the transitions".'
  ],
  corpusLimitations: [
    'Subject matter concentration: College admissions personal statements have distinct genre conventions (personal reflections, overcoming obstacles, future goals) which differ from technical papers, scientific reports, or legal briefs.',
    'Temporal drift: As LLMs evolve and students adopt more sophisticated prompt engineering or iterative rewriting workflows, detection thresholds must be continuously re-calibrated against newer model generations.'
  ]
};

export const ESL_BIAS_ANALYSIS_REPORT = {
  title: 'Linguistic Diversity & Second-Language (ESL) Bias Analysis',
  summary: 'Commercial AI detectors exhibit a well-documented empirical bias: non-native English writers are up to 3x more likely to be falsely accused of using AI than native English writers.',
  coreMechanisms: [
    {
      heading: '1. Perplexity & Predictability Penalization',
      detail: 'Standard AI detectors rely heavily on Perplexity (how "surprising" a word is). Native English speakers frequently use idiosyncratic idioms, slang, irregular phrasings, and colloquial metaphors which produce high perplexity. Non-native speakers learn English through formal textbooks, resulting in lower lexical perplexity—the exact statistical signature that naive detectors flag as "machine-generated".'
    },
    {
      heading: '2. Formulaic Discourse Markers in Standardized Test Prep',
      detail: 'International applicants trained for TOEFL, IELTS, or national curricula (e.g., Indian ICSE/CBSE, French Baccalauréat) are taught rigid transitional structures: "Furthermore", "Moreover", "In conclusion", "On the one hand... on the other hand". Naive detectors classify these formulaic connectors as synthetic AI transitions.'
    },
    {
      heading: '3. Sentence Length Uniformity in Learned Syntax',
      detail: 'Writers using a second language tend to construct sentences with consistent, moderate clause lengths (16-22 words) to avoid grammatical errors. This suppresses the natural burstiness coefficient, artificially inflating machine scores.'
    }
  ],
  ourMitigationMeasures: [
    {
      measure: 'Dual-Layer Sensory Grounding',
      impact: 'We decouple stylistic formality from authenticity by checking for sensory micro-details, specific locations, proper names, and cultural anchors. An essay with formal transitions but authentic local specifics is protected from false flags.'
    },
    {
      measure: 'Discourse Marker Disambiguation',
      impact: 'The engine categorizes transitions into ESL test-prep markers vs high-confidence LLM tropes ("tapestry of experiences", "beacon of resilience"). Formal markers are not penalized unless accompanied by genuine synthetic tropes.'
    },
    {
      measure: 'Interactive ESL / Academic English Sensitivity Dial',
      impact: 'Admissions officers can toggle the ESL sensitivity lens to see how test-prep formality shifts the score and read actionable guidance before making any academic integrity decision.'
    }
  ]
};
