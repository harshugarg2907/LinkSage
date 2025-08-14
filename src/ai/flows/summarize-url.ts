'use server';

/**
 * @fileOverview A URL summarization AI agent.
 * 
 * - summarizeUrl - A function that handles the URL summarization process.
 * - SummarizeUrlInput - The input type for the summarizeUrl function.
 * - SummarizeUrlOutput - The return type for the summarizeUrl function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeUrlInputSchema = z.object({
  url: z.string().url().describe('The URL to summarize.'),
});
export type SummarizeUrlInput = z.infer<typeof SummarizeUrlInputSchema>;

const SummarizeUrlOutputSchema = z.object({
  summary: z.string().describe('The summary of the URL content.'),
});
export type SummarizeUrlOutput = z.infer<typeof SummarizeUrlOutputSchema>;

export async function summarizeUrl(input: SummarizeUrlInput): Promise<SummarizeUrlOutput> {
  return summarizeUrlFlow(input);
}

const summarizeUrlPrompt = ai.definePrompt({
  name: 'summarizeUrlPrompt',
  input: {schema: SummarizeUrlInputSchema},
  output: {schema: SummarizeUrlOutputSchema},
  prompt: `You are an expert summarizer. Please summarize the content of the following URL:\n\nURL: {{{url}}}`,
});

const summarizeUrlFlow = ai.defineFlow(
  {
    name: 'summarizeUrlFlow',
    inputSchema: SummarizeUrlInputSchema,
    outputSchema: SummarizeUrlOutputSchema,
  },
  async input => {
    try {
      const {output} = await summarizeUrlPrompt(input);
      return output!;
    } catch (e) {
      console.error('Failed to summarize URL', e);
      return {
        summary: 'Failed to generate summary. Please try again later.',
      };
    }
  }
);
