"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { analyzeFeedbackAction, type AnalyzeFeedbackState } from "./_actions/analyze-feedback";
import { sampleFeedback } from "@/lib/data";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb, ThumbsDown, ThumbsUp, FileText, Bot } from "lucide-react";

const initialState: AnalyzeFeedbackState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
       {pending ? "Analyzing..." : "Analyze Feedback"}
       <Bot className="ml-2 h-4 w-4" />
    </Button>
  );
}

export default function FeedbackPage() {
  const [state, formAction] = useActionState(analyzeFeedbackAction, initialState);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Feedback Analysis Tool
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Submit Feedback</CardTitle>
            <CardDescription>
              Paste the collected feedback from a camp to analyze it with AI.
            </CardDescription>
          </CardHeader>
          <form action={formAction}>
            <CardContent>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="feedbackText">Camp Feedback Text</Label>
                <Textarea
                  placeholder="Enter feedback here..."
                  id="feedbackText"
                  name="feedbackText"
                  rows={15}
                  defaultValue={sampleFeedback}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <p className="text-sm text-muted-foreground">Powered by GenAI</p>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Analysis Result</CardTitle>
            <CardDescription>
              AI-generated summary and trends from the feedback.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {state.error && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
              </Alert>
            )}

            {!state.data && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                    <Bot className="h-12 w-12 mb-4" />
                    <p>Your analysis results will appear here.</p>
                </div>
            )}

            {state.data && (
              <div className="space-y-4">
                <Alert>
                  <FileText className="h-4 w-4" />
                  <AlertTitle>Summary</AlertTitle>
                  <AlertDescription>{state.data.summary}</AlertDescription>
                </Alert>
                <Alert>
                  <ThumbsUp className="h-4 w-4 text-green-500" />
                  <AlertTitle>Positive Trends</AlertTitle>
                  <AlertDescription>{state.data.positiveTrends}</AlertDescription>
                </Alert>
                <Alert>
                  <ThumbsDown className="h-4 w-4 text-red-500" />
                  <AlertTitle>Negative Trends</AlertTitle>
                  <AlertDescription>{state.data.negativeTrends}</AlertDescription>
                </Alert>
                <Alert>
                  <Lightbulb className="h-4 w-4 text-yellow-500" />
                  <AlertTitle>Areas for Improvement</AlertTitle>
                  <AlertDescription>{state.data.areasForImprovement}</AlertDescription>
                </Alert>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
