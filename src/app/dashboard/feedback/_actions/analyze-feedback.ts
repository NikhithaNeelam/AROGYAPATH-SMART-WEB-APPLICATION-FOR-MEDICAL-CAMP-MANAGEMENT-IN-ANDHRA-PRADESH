"use server";

import { analyzeFeedback, type AnalyzeFeedbackOutput } from "@/ai/flows/feedback-analysis-tool";
import { z } from "zod";

export interface AnalyzeFeedbackState {
  data: AnalyzeFeedbackOutput | null;
  error: string | null;
}

const schema = z.object({
  feedbackText: z.string().min(1, "Feedback text cannot be empty."),
});

export async function analyzeFeedbackAction(
  prevState: AnalyzeFeedbackState,
  formData: FormData
): Promise<AnalyzeFeedbackState> {
  const validatedFields = schema.safeParse({
    feedbackText: formData.get("feedbackText"),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: validatedFields.error.flatten().fieldErrors.feedbackText?.[0] ?? "Validation failed.",
    };
  }

  try {
    const result = await analyzeFeedback({
      feedbackText: validatedFields.data.feedbackText,
    });
    return { data: result, error: null };
  } catch (error) {
    console.error("Feedback analysis failed:", error);
    return { data: null, error: "An unexpected error occurred during analysis." };
  }
}
