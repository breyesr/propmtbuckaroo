import { createOpenAI } from '@ai-sdk/openai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

const provider = process.env.AI_PROVIDER || 'openai';

export const aiModel = provider === 'google' 
  ? createGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    })('gemini-1.5-pro')
  : createOpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })('gpt-4o-mini');
