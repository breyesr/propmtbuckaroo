# Backlog

Target features to deconstruct and rebuild, prioritized.

## Pending Features

### 1. Prompt Transformation Engine (Core Backend Logic) **[HIGHEST PRIORITY]**
- **Lazy-to-Structured Pipeline**: Reverse-engineer the LLM prompt chain or system prompts used to interpret a "lazy" user prompt (e.g., "I need to build a business case for a marketing SaaS in Mexico") and expand it into a fully structured markdown brief.
- **Categorization & Structuring**: Identify how the system categorizes research areas (Market Growth, Competitor Pricing, SMS Pain Points) and enforces specific output formats (Defendable Format, Specific numbers, Confidence assessment).
- **Refinement Extraction**: Determine how the backend extracts the refinement questions (the left column) from the initial generated output.

### 2. Main Prompt Creation Interface (The "Intelligence Factory")
- **Prompt Input Field**: Auto-expanding textarea for initial prompt input.
- **Generate/Enhance Button**: Primary action button to transform a basic prompt into a structured brief.
- **Loading State**: "Checking for live web..." / "Building..." visual indicators while the AI processes.

### 3. Output & Refinement Wizard (Split View)
- **Left Column (Wizard/Refinement)**:
  - Form state with progressive questions (e.g., "Why build this business case?", "Primary decision", "Timeline and depth").
  - Auto-select/checkbox logic based on generated content.
  - "Generate Proposal" or "Improve Prompt" action button.
- **Right Column (Generated Artifact)**:
  - Markdown-rendered output of the prompt (e.g., structured SaaS Business Case).
  - Floating action bar at the bottom (Copy, Edit, Export, etc.).

### 4. Layout & Navigation
- **Sidebar**: Standard navigation (New Prompt, Library, Memories, Spaces).
- **Header**: Log In button, Account profile (top right).
- **Responsive Grid**: Transition from centered input to a two-column split view after generation.
