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
  title: z.string().describe('The title of the URL content.'),
  summary: z.string().describe('The summary of the URL content.'),
});
export type SummarizeUrlOutput = z.infer<typeof SummarizeUrlOutputSchema>;

export async function summarizeUrl(input: SummarizeUrlInput): Promise<SummarizeUrlOutput> {
  return summarizeUrlFlow(input);
}

const fetchUrlContentTool = ai.defineTool(
  {
    name: 'fetchUrlContent',
    description: 'Fetches the content of a URL and returns its title and text content.',
    inputSchema: z.object({
      url: z.string().url(),
    }),
    outputSchema: z.object({
      title: z.string(),
      content: z.string(),
    }),
  },
  async input => {
    try {
      const response = await fetch(input.url);
      if (!response.ok) {
        throw new Error(`Failed to fetch URL: ${response.statusText}`);
      }
      const html = await response.text();
      
      const titleMatch = html.match(/<title>(.*?)<\/title>/i);
      const title = titleMatch ? titleMatch[1] : 'Untitled';

      const content = html
        .replace(/<style[^>]*>.*<\/style>/gs, ' ')
        .replace(/<script[^>]*>.*<\/script>/gs, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s\s+/g, ' ')
        .trim();

      return {
        title,
        content: content.slice(0, 5000), // Limit content to avoid overly large payloads
      };
    } catch (e) {
      console.error('Failed to fetch or parse URL content', e);
      return {title: 'Error', content: 'Could not fetch content from the URL.'};
    }
  }
);

const summarizeUrlPrompt = ai.definePrompt({
  name: 'summarizeUrlPrompt',
  input: {schema: SummarizeUrlInputSchema},
  output: {schema: SummarizeUrlOutputSchema},
  tools: [fetchUrlContentTool],
  prompt: `Please summarize the content of the following URL: {{{url}}}`,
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
        title: 'Error',
        summary: 'Failed to generate summary. Please try again later.',
      };
    }
  }
);
