'use server';
/**
 * @fileOverview A flow to generate a draft reply to a contact message.
 * 
 * - generateDraftReply - A function that generates a draft reply.
 * - GenerateDraftReplyInput - The input type for the generateDraftReply function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateDraftReplyInputSchema = z.object({
  name: z.string().describe('The name of the person who sent the message.'),
  message: z.string().describe('The content of the message.'),
});
export type GenerateDraftReplyInput = z.infer<typeof GenerateDraftReplyInputSchema>;

const prompt = ai.definePrompt({
  name: 'generateDraftReplyPrompt',
  input: { schema: GenerateDraftReplyInputSchema },
  prompt: `You are a helpful assistant for a developer named Alex Doe.
Your task is to draft a friendly and professional reply to an incoming message.

The message is from: {{{name}}}
The message content is:
"{{{message}}}"

Draft a short reply that acknowledges their message, thanks them for reaching out, and says that Alex will get back to them soon.
Keep the reply concise and personable. Do not use placeholders like "[Your Name]". Address the person by their name.
`,
});

const generateDraftReplyFlow = ai.defineFlow(
  {
    name: 'generateDraftReplyFlow',
    inputSchema: GenerateDraftReplyInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const { text } = await ai.generate({
      prompt: await prompt(input),
      model: 'googleai/gemini-2.0-flash'
    });
    return text;
  }
);

export async function generateDraftReply(input: GenerateDraftReplyInput): Promise<string> {
  return generateDraftReplyFlow(input);
}
