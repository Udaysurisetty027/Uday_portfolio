'use server';

/**
 * @fileOverview AI-powered message generator for the contact section.
 *
 * - generateContactMessage - A function that generates a draft contact message.
 * - GenerateContactMessageInput - The input type for the generateContactMessage function.
 * - GenerateContactMessageOutput - The return type for the generateContactMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContactMessageInputSchema = z.object({
  name: z.string().describe('Your name.'),
  email: z.string().email().describe('Your email address.'),
  company: z.string().optional().describe('Your company name.'),
  messagePurpose: z.string().describe('The purpose of your message (e.g., job opportunity, collaboration, etc.).'),
  additionalDetails: z.string().optional().describe('Any additional details you want to include.'),
});
export type GenerateContactMessageInput = z.infer<typeof GenerateContactMessageInputSchema>;

const GenerateContactMessageOutputSchema = z.object({
  draftMessage: z.string().describe('The generated draft contact message.'),
});
export type GenerateContactMessageOutput = z.infer<typeof GenerateContactMessageOutputSchema>;

export async function generateContactMessage(input: GenerateContactMessageInput): Promise<GenerateContactMessageOutput> {
  return generateContactMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateContactMessagePrompt',
  input: {schema: GenerateContactMessageInputSchema},
  output: {schema: GenerateContactMessageOutputSchema},
  prompt: `You are an AI assistant that helps users draft professional contact messages.

  Based on the information provided, generate a draft contact message that the user can then review and send.

  Name: {{{name}}}
  Email: {{{email}}}
  Company: {{{company}}}
  Purpose: {{{messagePurpose}}}
  Additional Details: {{{additionalDetails}}}

  Draft Message:`,
});

const generateContactMessageFlow = ai.defineFlow(
  {
    name: 'generateContactMessageFlow',
    inputSchema: GenerateContactMessageInputSchema,
    outputSchema: GenerateContactMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
