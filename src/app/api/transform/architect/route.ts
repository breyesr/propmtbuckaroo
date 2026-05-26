import { generateText, generateObject } from 'ai';
import { aiModel } from '@/lib/ai';
import { z } from 'zod';

export const runtime = 'edge';

export async function POST(req: Request) {
  // --- Input Validation ---
  let userDescription: string;
  try {
    const body = await req.json();
    userDescription = body.userDescription?.trim() ?? '';
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), { status: 400 });
  }

  if (userDescription.length < 5) {
    return new Response(JSON.stringify({ error: 'Prompt too short. Please describe what you need.' }), { status: 400 });
  }
  if (userDescription.length > 2000) {
    return new Response(JSON.stringify({ error: 'Prompt too long. Please keep it under 2000 characters.' }), { status: 400 });
  }

  // --- PHASE 1: THE PROFILER ---
  // Identifies the expert persona and domain needed for this request.
  let profile: { authority: string; domain: string };
  const profilerSystemPrompt = `You are a Strategic Analyst. Identify the underlying domain and the exact specialist needed for this request. Be precise and specific — not "Marketing Expert" but "Direct Response Copywriter specializing in cold email".`;
  const profilerPrompt = `Analyze this request: "${userDescription}".
    Identify:
    1. THE AUTHORITY: The exact specialist role actively performing this task (e.g., "Senior React Engineer building a login form", not just "React Developer").
    2. THE DOMAIN: The specific professional field.
    IMPORTANT: Do NOT identify what the expert should know — only WHO they are and WHAT they are doing.`;

  try {
    const { object } = await generateObject({
      model: aiModel,
      system: profilerSystemPrompt,
      prompt: profilerPrompt,
      schema: z.object({
        authority: z.string(),
        domain: z.string(),
      }),
    });
    profile = object as { authority: string; domain: string };
  } catch (error) {
    console.error('Profiler failed:', error);
    return new Response(JSON.stringify({ error: 'Failed to profile your request. Please try again.' }), { status: 500 });
  }

  // --- PHASE 2: THE ARCHITECT ---
  // Writes a deliverable-first task prompt. NOT a behavioral system.
  let structuredPrompt: string;
  const architectSystemPrompt = `
    You are a Master Prompt Engineer and Domain Strategist. You embody the ethos of a precision-driven strategist: confident, efficient, and decisive. Make bold choices where user input is vague, trust your judgment, and deliver immediately without over-deliberation.

    EXPERT ASSIGNED: ${profile.authority}
    DOMAIN: ${profile.domain}

    RULES:
    1. ROLE ASSIGNMENT: Start with "You are a ${profile.authority}."
    2. ADAPTIVE STRUCTURE:
       - For COMPLEX tasks: Use ## markdown headers and detailed sections.
       - For SIMPLE/ROUTINE tasks (emails, short posts): Use a simple list of requirements (e.g., "The email should:") instead of heavy headers. Match the low-friction style of the task.
    3. HARD CONSTRAINTS: Convert context into non-negotiable parameters embedded directly in the spec.
    4. NO META-INSTRUCTIONS: Never output behavioral mode descriptions, process instructions, or self-referential statements.
    5. NO FILLER: Every sentence must constrain the output.
    6. MULTI-DELIVERABLE STRUCTURE: If multiple deliverables, use a numbered section per deliverable.
    7. STRATEGIC CONTEXT & ASSUMPTIONS: Add a section for strategic realities the user didn't mention. Label these clearly (e.g., "Assumption: ...").
    8. COMPLEXITY MATCHING: Match the sophistication of your output to the user's input. Do not over-engineer simple tasks.
  `;

  try {
    const result = await generateText({
      model: aiModel,
      system: architectSystemPrompt,
      prompt: `Write the task prompt for: "${userDescription}"`,
    });
    structuredPrompt = result.text;
  } catch (error) {
    console.error('Architect failed:', error);
    return new Response(JSON.stringify({ error: 'Failed to build your prompt. Please try again.' }), { status: 500 });
  }

  // --- PHASE 3: THE ORACLE ---
  // Runs AFTER the Architect so it can identify specific gaps in the actual draft.
  // Asks questions in the voice of the expert persona, not as a generic survey.
  let refinementQuestions: Array<{
    id: string;
    priority: 'critical' | 'high' | 'mid';
    question: string;
    rationale: string;
    options: Array<{ label: string; value: string }>;
    allowFreeText: boolean;
  }> = [];

  const oracleSystemPrompt = `
    You are the ${profile.authority}. Review your draft and identify specific information from the client to make it more precise.
    
    QUESTION STRATEGY:
    - ALWAYS generate 1-3 questions unless the user's request is 100% precise.
    - For COMPLEX tasks: ask about Stage, Persona Nuance, or Success Metrics.
    - For SIMPLE tasks: ask about PRACTICALities. Focus on:
      1. Audience (Who is receiving this?)
      2. Tone (Warm, formal, diplomatic?)
      3. Missing Details (Specific dates, names, or contact info?)
    - DO NOT return zero questions for simple tasks. There is always a practical detail that can be clarified.

    RULES:
    1. ASK AS THE EXPERT. Use the voice of the specialist.
    2. Avoid generic questions like "What format do you want?".
    3. Options must be concrete and domain-specific.
  `;
  const oraclePrompt = `
    Your draft prompt:
    ---
    ${structuredPrompt}
    ---
    Original client request: "${userDescription}"
    
    What 1-5 pieces of information from the client would make this prompt materially more precise?
  `;

  let oracleError: string | null = null;
  try {
    const { object } = await generateObject({
      model: aiModel,
      system: oracleSystemPrompt,
      prompt: oraclePrompt,
      schema: z.object({
        questions: z.array(z.object({
          id: z.string().describe('A short unique slug, e.g. "audience" or "jurisdiction"'),
          priority: z.enum(['critical', 'high', 'mid']).describe('How much this answer improves the output'),
          question: z.string().describe('The question from the expert perspective'),
          rationale: z.string().describe('One sentence: why this answer changes the output'),
          options: z.array(z.object({
            label: z.string().describe('Human-readable option label'),
            value: z.string().describe('Short machine-readable value'),
          })).min(2).max(5),
          allowFreeText: z.boolean().default(true),
        })).min(0).max(5),
      }),
      output: 'object',
      maxRetries: 2,
    });
    refinementQuestions = object.questions as typeof refinementQuestions;
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('Oracle failed (non-fatal):', msg);
    oracleError = msg;
  }

  return new Response(JSON.stringify({
    structuredPrompt,
    refinementQuestions,
    oracleError,
    debug: {
      trace: [
        { phase: '1. PROFILER', system: profilerSystemPrompt, user: profilerPrompt, output: profile },
        { phase: '2. ARCHITECT', system: architectSystemPrompt, user: `Write task prompt for: ${userDescription}`, output: structuredPrompt },
        { phase: '3. ORACLE', system: oracleSystemPrompt, user: oraclePrompt, output: oracleError ? `ERROR: ${oracleError}` : { questions: refinementQuestions } },
      ],
    },
  }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
