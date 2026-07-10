"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { evaluateLumiAction } from "./actions";
import { defaultLumiEvaluationState } from "./state";

export function LumiEvaluationForm() {
  const [state, formAction, pending] = useActionState(
    evaluateLumiAction,
    defaultLumiEvaluationState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="lumi-message" className="text-sm font-medium">
          Evaluation question
        </label>
        <Input
          id="lumi-message"
          name="message"
          defaultValue="What does WebMayestro do?"
        />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Evaluating..." : "Run Preview evaluation"}
      </Button>
      {state.message ? (
        <p
          role="status"
          className={
            state.success
              ? "text-sm text-emerald-700 dark:text-emerald-300"
              : "text-destructive text-sm"
          }
        >
          {state.message}
        </p>
      ) : null}
      {state.answer ? (
        <div className="border-border/70 bg-card/60 rounded-lg border p-4">
          <p className="text-sm leading-6">{state.answer}</p>
          <p className="text-muted-foreground mt-3 text-xs">
            {state.modelId} · {state.baseUrl}
          </p>
        </div>
      ) : null}
    </form>
  );
}
