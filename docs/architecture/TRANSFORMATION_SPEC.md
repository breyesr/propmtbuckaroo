# Inferred Prompt Transformation Specification

This document details the reverse-engineered logic used by Prompt Cowboy to transform "lazy" user inputs into highly structured, professional prompts through a two-stage interactive "Wizard" process.

## 1. High-Level Logic: The Two-Stage Pipeline

The system does not just perform a single transformation. It uses an iterative loop:

1.  **Stage 1: Expansion & Wizard Generation**
    *   **Input:** `userDescription` (The "Lazy" Prompt).
    *   **Logic:** Categorize domain -> Assign Persona -> Generate `structuredPrompt` -> Generate 3 context-aware `refinementQuestions`.
    *   **Output:** A JSON object containing the initial structured prompt and an array of questions with multiple-choice options.

2.  **Stage 2: Refinement & Merging**
    *   **Input:** `structuredPrompt` + `userAnswers` (Selected options and/or free text).
    *   **Logic:** Inject answers into the context -> Adjust constraints based on selections -> Generate `improvedPrompt`.
    *   **Output:** The final, production-ready prompt.

## 2. Data Structures

### Refinement Question Schema
Each question generated in Stage 1 follows this structure:
```json
{
  "id": "uuid",
  "question": "The question text explaining the rationale (e.g., 'What's your current stage?')",
  "options": [
    {"label": "Option Label", "value": "shorthand_value", "selected": false},
    {"label": "Another Option", "value": "value", "selected": false}
  ],
  "allow_free_text": true
}
```

## 3. Transformation Logic (Meta-Prompts)

### Stage 1: The "Architect" Prompt
**System Role:** Expert Prompt Engineer & UX Designer.
**Task:** 
1. Expand the user's lazy input into a `structuredPrompt` using the [Cowboy Template].
2. Identify 3 critical "missing variables" that would make the prompt 10x better.
3. For each variable, create a multiple-choice question that helps the user provide that missing context effortlessly.

### Stage 2: The "Refiner" Prompt
**System Role:** Senior Editor.
**Task:**
1. Take the `structuredPrompt` from Stage 1.
2. Review the `userAnswers`.
3. Re-write the prompt as the `improvedPrompt`, ensuring all user choices are integrated (e.g., if they chose "Beginners", the persona must now explicitly target beginners).
4. **Constraint Overriding:** If an answer contradicts the initial expansion (e.g., user wants it "Brief" but expansion was "Detailed"), the user answer takes precedence.

## 4. Domain-Specific "Expansion" Rules (Updated)

| Domain | Persona | Typical Expansion Sections | Refinement Targets |
| :--- | :--- | :--- | :--- |
| **Strategy** | Strategy Consultant | Product, Pricing, Unit Economics | Current Stage, Constraints, Target Audience |
| **Sales** | Copywriter | Relatable Problem, Benefits, CTA | Tone, Length, Reference Materials |
| **Coding** | React Developer | Component, Validation, State | Completeness Level, Strictness, Style Patterns |
