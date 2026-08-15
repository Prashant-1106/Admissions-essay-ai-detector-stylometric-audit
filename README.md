 AI Detector for Admissions Essays

## Overview

This project is an AI-writing detector designed specifically for college admissions essays.

The goal is **not** to produce a meaningless score such as `73% AI`. Instead, the application analyzes an essay at the sentence and passage level, highlights sections that appear machine-generated or machine-polished, and provides visible evidence explaining why each section was flagged.

The detector is intended as an analytical tool, **not as an authority on whether an applicant used AI**. AI-writing detection is an uncertain task, and the application makes that uncertainty visible.

## What the Application Does

A user can:

1. Paste an admissions essay into the application.
2. Run the detector.
3. See individual sentences or passages highlighted according to their estimated likelihood of containing machine-like writing.
4. Select a highlighted passage to see the signals that contributed to the flag.
5. Inspect the underlying evidence rather than receiving only a single overall percentage.

Example evidence may include:

* unusually low variation in sentence length
* unusually predictable token sequences
* repetitive syntactic structures
* narrow vocabulary or construction diversity
* unusually smooth transitions
* repeated stylistic patterns
* statistical similarity to machine-generated reference writing

The system combines these signals in its own analysis rather than asking a chat model to decide whether the essay is AI-generated.

## Design Principle

### The model is an instrument, not the judge.

A language model may be used to obtain measurements such as token probabilities or embeddings.

It is **not** prompted with:

> "Is this essay AI-generated?"

and its response is not treated as the detector's verdict.

Instead, the application extracts measurable features from the text and applies its own analysis to those features.

A simplified pipeline is:

```text
Essay
  ↓
Sentence / passage segmentation
  ↓
Feature extraction
  ├── token-level statistics
  ├── sentence-length statistics
  ├── lexical diversity
  ├── syntactic patterns
  ├── repetition
  └── model-derived probability features
  ↓
Detector / classifier
  ↓
Sentence- and passage-level evidence
  ↓
Highlighted essay + explanations
```

## Why Sentence-Level Detection?

A realistic admissions essay may not be entirely human-written or entirely machine-written.

For example:

```text
Human draft
    ↓
Student asks an AI system to polish one paragraph
    ↓
Mostly human essay with a machine-polished section
```

An essay-level classifier can easily miss this situation.

Therefore, this project performs analysis at the **sentence and passage level**. Individual sections can receive different evidence and confidence levels.

This also makes the output more useful to a reader: instead of saying that an entire essay is "73% AI," the application can show exactly which passages deserve scrutiny.

## Detection Signals

The detector uses multiple independent signals rather than relying on a single statistic.

### 1. Token predictability

Machine-generated text can exhibit unusually predictable sequences of words.

Where appropriate, a local language model can be used to obtain token-level probabilities. These probabilities become measurements for the detector rather than direct judgments.

Potential features include:

* average token surprisal
* variance of token surprisal
* percentile statistics
* changes in surprisal between sentences
* unusually predictable spans

### 2. Sentence rhythm

Human writing tends to have irregular sentence lengths and structures.

The detector measures:

* sentence length
* word-count variance
* punctuation patterns
* sentence-length transitions
* distribution of short, medium, and long sentences

The important feature is not simply "long sentences are AI." Instead, the detector looks for **patterns of regularity** that are unusual for the comparison data.

### 3. Lexical diversity

The system measures how broadly vocabulary is used within a passage.

Possible measurements include:

* type-token ratios
* moving-window lexical diversity
* repeated words
* repeated phrases
* frequency distributions
* vocabulary concentration

These features are interpreted relative to the project's training and validation data.

### 4. Syntactic repetition

The application examines whether sentences repeatedly use similar constructions.

Examples include repeated:

* dependency structures
* clause patterns
* introductory phrases
* grammatical templates
* transition structures

### 5. Phrase and construction repetition

Machine-generated prose can sometimes rely on a relatively narrow set of constructions.

The detector therefore looks for repeated:

* n-grams
* phrase templates
* discourse transitions
* sentence openings
* rhetorical structures

### 6. Cross-document comparison

Some signals become meaningful only when a passage is compared with a larger body of writing.

The system can compare passages against human and machine reference corpora to identify unusual similarity or stylistic concentration.

## Evidence, Not Just Scores

Every flag should have an explanation.

For example:

```text
FLAGGED PASSAGE

"The experience taught me the importance of resilience,
adaptability, and perseverance."

Why this passage was flagged:

• Low sentence-rhythm variation
• High predictability relative to human reference essays
• Construction overlaps with patterns common in the
  machine-generated comparison corpus

Confidence: Moderate

Important:
These signals do not prove that this passage was written
by AI.
```

The explanation is generated from the detector's measured features. A language model does not independently decide what the explanation should conclude.

## Interface

The application is a real web application rather than a command-line script or notebook.

The interface contains:

### Essay Input

A large text editor where the user can paste an admissions essay.

### Analysis View

The submitted essay is displayed with sentence-level highlighting.

Suggested colors:

* **Green** — little evidence of machine-like characteristics
* **Yellow** — ambiguous / mixed evidence
* **Red** — stronger machine-like characteristics

Colors are not presented as proof of authorship.

### Evidence Panel

Selecting a highlighted passage opens a panel showing:

* detected signals
* measured values
* comparison to reference data
* confidence
* limitations

### Overall Summary

The application may provide aggregate statistics, but these are secondary to the evidence.

For example:

```text
12 passages analyzed

3 passages require review
7 passages show mixed evidence
2 passages show little machine-like evidence

Overall assessment:
Mixed / uncertain
```

The interface deliberately avoids presenting a single "AI percentage" as the primary result.

## Architecture

The project can be implemented using a stack such as:

```text
Frontend
    React / Next.js

Backend
    Python + FastAPI

NLP
    Python
    PyTorch
    Hugging Face Transformers
    spaCy / equivalent NLP tooling

Storage
    PostgreSQL or SQLite

Model
    Small local language model for probability features

Analysis
    Custom feature extraction + classifier
```

The exact stack is not important. The important architectural constraint is that the detector's decision logic belongs to the application.

## Dataset

Dataset construction is a core part of the project.

The dataset should contain at least two broad categories:

```text
Human essays
Machine-generated / machine-assisted essays
```

### Human Data

Human admissions essays should be sourced from legitimate, appropriately licensed or publicly available sources.

Each source should record:

* source
* collection date
* approximate number of essays
* subject/topic distribution
* word-count distribution
* relevant demographic or linguistic information when legitimately available
* licensing / usage restrictions

### Machine Data

Machine-written essays should be generated using documented models and prompts.

The dataset should record:

* model used
* model version
* generation date
* prompt
* temperature / generation parameters where applicable
* topic
* number of generated samples

### Machine-Polished Data

Because real-world use includes AI-assisted editing, the dataset should also contain examples where human writing is subsequently modified by a model.

This category is particularly important because it is closer to the practical detection problem than a simple:

```text
100% human vs 100% AI
```

classification task.

## Dataset Limitations

The detector should explicitly document what its dataset does **not** represent.

For example:

* essays from only one school or country
* narrow topic distributions
* limited writing proficiency ranges
* limited linguistic backgrounds
* insufficient examples of AI-assisted editing
* limited model families
* older model generations
* short essays
* unusually formal or informal writing

A detector trained primarily on essays about sports, for example, should not be assumed to generalize reliably to essays about family, immigration, science, art, or other topics.

## Evaluation

Accuracy should be reported on a held-out test set that was not used to train or tune the detector.

Useful metrics include:

* accuracy
* precision
* recall
* F1
* false-positive rate
* false-negative rate
* calibration
* sentence-level performance
* passage-level performance

Where possible, results should also be reported separately for:

```text
Human essays
AI-generated essays
AI-polished human essays
```

## Confidently Wrong Examples

The final evaluation should include **three essays that the detector gets confidently wrong**.

For each example, document:

1. What the detector predicted.
2. What the actual source was.
3. Which signals caused the mistake.
4. Why those signals were misleading.
5. What could be changed to reduce the error.

This is an intentional part of the project rather than something to hide.

A good detector is not one that claims to be perfect. A good detector makes its failure modes measurable and understandable.

## Second-Language Writers

False positives against writers who learned English as a second language are a serious concern.

The evaluation should therefore investigate whether linguistic background correlates with false-positive rates.

If the detector disproportionately flags second-language writing, the README and evaluation should explicitly report that finding.

Possible mitigation strategies include:

* evaluating separate linguistic groups
* avoiding features that primarily measure conformity to a narrow "native English" style
* recalibrating thresholds
* testing on diverse writing samples
* reporting subgroup false-positive rates

The detector should never imply that unusual English proficiency is evidence of AI authorship.

## Avoiding Data Leakage

Train, validation, and test data must be separated carefully.

In particular, related essays or transformations of the same original essay should not appear across multiple splits.

Otherwise, the detector may learn the identity or topic of particular documents rather than general characteristics of machine-written prose.

A recommended split is:

```text
Training:   70%
Validation: 15%
Test:       15%
```

The exact split can change depending on dataset size, but the test set should remain isolated until final evaluation.

## Reproducibility

Experiments should record:

* dataset version
* random seed
* model versions
* feature configuration
* classifier configuration
* training parameters
* evaluation script version

A future researcher should be able to reproduce the reported test results from the documented dataset and configuration.

## What This Detector Does Not Claim

This project does **not** claim that statistical detection can prove authorship.

A passage can have machine-like characteristics while being completely human-written.

Likewise, AI-generated text can be edited until it looks more human-like.

Therefore:

> A detector result is evidence for review, not proof of misconduct.

The application should never present its output as definitive evidence that an applicant cheated, lied, or violated an admissions policy.

## Example Output

Input:

```text
I learned that leadership is not about having all the answers.
It is about listening carefully and creating an environment
where other people can contribute.
```

Possible output:

```text
Sentence 1
──────────
Moderate machine-like evidence

Signals:
• unusually low token surprisal
• common rhetorical construction
• low local syntactic variation

Sentence 2
──────────
Low machine-like evidence

Signals:
• greater lexical variation
• less predictable sentence structure
• consistent with human reference distribution

Assessment
──────────
Mixed evidence

This result does not establish whether AI was used.
```

## Project Structure

A possible repository structure is:

```text
ai-essay-detector/
├── frontend/
│   ├── components/
│   ├── pages/
│   └── styles/
│
├── backend/
│   ├── api/
│   ├── analysis/
│   ├── features/
│   ├── models/
│   └── evaluation/
│
├── data/
│   ├── raw/
│   ├── processed/
│   └── README.md
│
├── experiments/
│   ├── notebooks/
│   └── configs/
│
├── tests/
│
├── scripts/
│
├── requirements.txt
├── package.json
└── README.md
```

Raw copyrighted or restricted essays should not be committed to the repository. Dataset documentation should explain how authorized users can obtain or reproduce the data.

## Running Locally

### Backend

```bash
cd backend

python -m venv .venv
source .venv/bin/activate

pip install -r requirements.txt

uvicorn api.main:app --reload
```

### Frontend

```bash
cd frontend

npm install
npm run dev
```

Then open the local development URL shown by the frontend.

The exact commands may differ depending on the final implementation.

## Testing

Run unit tests for:

* sentence segmentation
* feature extraction
* token statistics
* classifier inference
* explanation generation
* API endpoints
* frontend highlighting

Run the evaluation pipeline separately from the application tests so that development experiments cannot accidentally alter the final test results.

## Responsible Use

This tool should be used as a **decision-support system**.

It should not be used as the sole basis for:

* rejecting an applicant
* accusing an applicant of academic misconduct
* assigning disciplinary consequences
* making claims about an applicant's honesty

Human review and additional evidence are necessary for consequential decisions.

## Success Criteria

The project is successful if a reader can take an essay, run the application, and answer:

1. **Which passages look unusual?**
2. **What measurable properties caused them to be flagged?**
3. **How confident is the detector?**
4. **What kinds of writing does the detector struggle with?**
5. **How well did it perform on genuinely unseen data?**

The central objective is therefore not:

```text
"Build a model that says AI or human."
```

It is:

```text
"Build a measurable, inspectable system that helps a reader
investigate machine-like writing while being honest about
uncertainty and failure."
```
