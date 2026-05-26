import { streamText } from 'ai';
import { aiModel } from '@/lib/ai';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { structuredPrompt, userAnswers } = await req.json();

  // Format the answers into a readable list for the LLM
  const formattedAnswers = Object.entries(userAnswers as Record<string, {
    question: string;
    selected: string[];
    freeText: string;
  }>)
    .map(([, answer]) => {
      const parts: string[] = [];
      if (answer.selected?.length > 0) {
        parts.push(answer.selected.join(', '));
      }
      if (answer.freeText?.trim()) {
        parts.push(`[custom: ${answer.freeText.trim()}]`);
      }
      return `Q: ${answer.question}\nA: ${parts.length > 0 ? parts.join(' + ') : '(no answer)'}`;
    })
    .join('\n\n');

  const systemPrompt = `
    You are a senior prompt editor. You will receive a structured task prompt and user answers to clarification questions.

    Your job: produce an IMPROVED VERSION of the prompt where every answer is deeply integrated.

    INTEGRATION DOCTRINE:
    1. REWRITE, DON'T APPEND. For each answer, find the section it belongs to and rewrite that
       section's language with the answer baked in. The improved prompt must read as if the answer
       was always part of the original — no visible injection seams, no trailing lines.
    
    2. NO SEAMS. Strictly avoid parenthetical insertions like "(Target: Students)" or 
       marginal notes like "[Note: Use Python]". Instead, incorporate the information 
       directly into the narrative or technical spec.

    3. EXAMPLE OF RE-AUTHORING:
       - User Answer: "Target audience is busy CFOs."
       - BAD (Appending): "**Target Audience:** Busy CFOs" (orphaned line)
       - BAD (Parenthetical): "Write in a professional tone (tailored for busy CFOs)."
       - GOOD (Re-authoring): "Write in a high-impact, bottom-line focused tone that respects 
         the limited time of a busy CFO."

    4. CREATE NEW SECTIONS when needed. If an answer introduces a major new constraint
       (audience, stage, specific tech stack), create a new ## section for it if it 
       doesn't fit elsewhere.

    5. MULTI-VALUE ANSWERS become specific lists or compound constraints within the rewritten
       section.

    6. FREE TEXT takes highest precedence. If a user typed custom text, treat it as their
       most precise intent and let it override conflicting selected options.

    7. UPGRADE THE PROMPT. If an answer reveals the prompt should be restructured 
       (e.g., a "pre-launch" stage means the focus should be on "Foundational Setup"), 
       make that change throughout.

    OUTPUT: Return ONLY the complete improved prompt as markdown. No preamble, no commentary.
  `;

  const result = await streamText({
    model: aiModel,
    system: systemPrompt,
    prompt: `
ORIGINAL PROMPT:
${structuredPrompt}

USER ANSWERS:
${formattedAnswers}

Rewrite the prompt with all answers deeply integrated using the Re-Authoring Doctrine. No seams, no brackets, no trailing lines. Return the complete improved prompt.
    `,
    temperature: 0.4,
  });

  return result.toDataStreamResponse();
}
