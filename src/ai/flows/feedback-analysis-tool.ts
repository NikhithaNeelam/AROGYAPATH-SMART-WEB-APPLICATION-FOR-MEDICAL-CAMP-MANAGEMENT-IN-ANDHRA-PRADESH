'use server';

/**
 * @fileOverview An AI tool that analyzes user feedback to summarize positive/negative trends and identify key areas for improvement.
 *
 * - analyzeFeedback - A function that handles the feedback analysis process.
 * - AnalyzeFeedbackInput - The input type for the analyzeFeedback function.
 * - AnalyzeFeedbackOutput - The return type for the analyzeFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFeedbackInputSchema = z.object({
  feedbackText: z
    .string()
    .describe(
      'A collection of feedback text from users regarding a medical camp.'
    ),
});
export type AnalyzeFeedbackInput = z.infer<typeof AnalyzeFeedbackInputSchema>;

const AnalyzeFeedbackOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the feedback provided.'),
  positiveTrends: z
    .string()
    .describe('Key positive trends identified in the feedback.'),
  negativeTrends: z
    .string()
    .describe('Key negative trends identified in the feedback.'),
  areasForImprovement: z
    .string()
    .describe('Specific areas for improvement based on the feedback.'),
});
export type AnalyzeFeedbackOutput = z.infer<typeof AnalyzeFeedbackOutputSchema>;

export async function analyzeFeedback(
  input: AnalyzeFeedbackInput
): Promise<AnalyzeFeedbackOutput> {
  return analyzeFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeFeedbackPrompt',
  input: {schema: AnalyzeFeedbackInputSchema},
  output: {schema: AnalyzeFeedbackOutputSchema},
  prompt: `You are an AI assistant designed to analyze user feedback from medical camps.

  Your goal is to identify positive and negative trends, and suggest areas for improvement.
  You must summarize the feedback and be concise.

  Analyze the following feedback:
  {{feedbackText}}

  Provide a summary, identify positive trends, negative trends, and areas for improvement.
  Follow this format strictly:

  Summary: <summary of feedback>
  Positive Trends: <list of positive trends>
  Negative Trends: <list of negative trends>
  Areas for Improvement: <list of areas for improvement>`,
});

const analyzeFeedbackFlow = ai.defineFlow(
  {
    name: 'analyzeFeedbackFlow',
    inputSchema: AnalyzeFeedbackInputSchema,
    outputSchema: AnalyzeFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
