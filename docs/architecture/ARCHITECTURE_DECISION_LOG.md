# Architecture Decision Log

## Decision 1: Tech Stack Selection
*   **Framework:** Next.js 14+ (App Router) for high performance and seamless Vercel deployment.
*   **Styling:** Tailwind CSS for rapid UI development and consistent aesthetics.
*   **AI Integration:** AI SDK (e.g., Vercel AI SDK) to support both OpenAI and Gemini with minimal code changes.
*   **State Management:** React Server Components (RSC) for initial data and standard `useState`/`useReducer` for the Wizard's interactive state.

## Decision 2: API Design (The Transformation Pipeline)
*   **POST `/api/transform/architect`**: Accepts `userDescription`, returns JSON with `structuredPrompt` and `refinementQuestions`.
*   **POST `/api/transform/refine`**: Accepts `structuredPrompt` and `userAnswers`, returns `improvedPrompt`.
*   **Streaming**: Use streaming for the markdown artifacts to provide a "live" feel while the Wizard logic is being computed.

## Decision 3: Multi-LLM Support
*   Environment variables will control the active provider (`AI_PROVIDER=openai` or `AI_PROVIDER=google`).
*   The backend will use a provider-agnostic interface to allow easy switching.
