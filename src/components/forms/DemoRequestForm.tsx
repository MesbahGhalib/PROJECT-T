"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { submitDemoRequest } from "@/app/actions";
import { TurnstileField } from "@/components/forms/turnstile-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { publicCompanyProfile } from "@/config/company";
import { demoRequestSchema, type DemoRequestInput } from "@/lib/validations";

const isTurnstileRequired =
  process.env.NODE_ENV === "production" ||
  Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

function createDemoRequestMailtoHref(input: DemoRequestInput) {
  const subject = encodeURIComponent("[WebMayestro] Demo request");
  const body = encodeURIComponent(
    [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      input.company ? `Company: ${input.company}` : null,
      `Business type: ${input.business_type}`,
      input.preferred_time ? `Preferred time: ${input.preferred_time}` : null,
      "",
      "Workflow to automate:",
      input.use_case,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return `mailto:${publicCompanyProfile.businessEmail}?subject=${subject}&body=${body}`;
}

export function DemoRequestForm() {
  const [state, setState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [wasDuplicate, setWasDuplicate] = useState(false);
  const [fallbackMailtoHref, setFallbackMailtoHref] = useState<string | null>(
    null,
  );
  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm<DemoRequestInput>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      business_type: "clinic",
      use_case: "",
      preferred_time: "",
      consent: false,
      honeypot: "",
      turnstileToken: "",
    },
  });
  const turnstileToken = useWatch({ control, name: "turnstileToken" });
  const submitDisabled =
    state === "submitting" || (isTurnstileRequired && !turnstileToken);

  const handleTurnstileToken = useCallback(
    (token: string) =>
      setValue("turnstileToken", token, {
        shouldDirty: true,
        shouldValidate: true,
      }),
    [setValue],
  );

  const onSubmit = async (input: DemoRequestInput) => {
    setState("submitting");
    setServerMessage(null);
    setFallbackMailtoHref(null);
    if (isTurnstileRequired && !input.turnstileToken) {
      setState("error");
      setServerMessage("Complete the Cloudflare verification and try again.");
      setFallbackMailtoHref(createDemoRequestMailtoHref(input));
      return;
    }

    try {
      const result = await submitDemoRequest(input);
      if (!result.success) {
        setState("error");
        setServerMessage(result.error);
        setFallbackMailtoHref(createDemoRequestMailtoHref(input));
        return;
      }

      setWasDuplicate(result.data.duplicate);
      setState("success");
      reset();
    } catch {
      setState("error");
      setServerMessage("Something went wrong. Please try again.");
      setFallbackMailtoHref(createDemoRequestMailtoHref(input));
    }
  };

  return (
    <Card className="border-border/80 bg-card/95 rounded-[2rem] border shadow-sm">
      <CardHeader>
        <CardTitle>Request a founder-led demo</CardTitle>
        <CardDescription>
          Share the workflow you want to improve. Do not include sensitive
          customer, medical, payment, or account information.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {state === "success" ? (
          <div className="space-y-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
            <h3 className="text-lg font-semibold">Demo request received</h3>
            <p className="text-sm leading-7">
              {wasDuplicate
                ? "This request was already received; no duplicate record was created."
                : "Your request was stored. The founder can follow up using the email you provided."}
            </p>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setState("idle")}
            >
              Submit another request
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
            noValidate
          >
            <div className="sr-only">
              <Label htmlFor="demo-request-honeypot">
                Leave this field empty
              </Label>
              <Input
                id="demo-request-honeypot"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                {...register("honeypot")}
              />
            </div>
            <input type="hidden" {...register("turnstileToken")} />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="demo-request-name">Name *</Label>
                <Input
                  id="demo-request-name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  {...register("name")}
                />
                {errors.name ? (
                  <p className="text-destructive text-sm">
                    {errors.name.message}
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="demo-request-email">Email *</Label>
                <Input
                  id="demo-request-email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="text-destructive text-sm">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="demo-request-company">Company (optional)</Label>
                <Input
                  id="demo-request-company"
                  autoComplete="organization"
                  {...register("company")}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="demo-request-business-type">
                  Business type *
                </Label>
                <select
                  id="demo-request-business-type"
                  className="border-input bg-background focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                  {...register("business_type")}
                >
                  <option value="clinic">Clinic</option>
                  <option value="salon">Salon</option>
                  <option value="coaching-center">Coaching center</option>
                  <option value="repair-shop">Repair shop</option>
                  <option value="real-estate">Real estate</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="demo-request-use-case">
                Workflow to automate *
              </Label>
              <Textarea
                id="demo-request-use-case"
                rows={5}
                aria-invalid={Boolean(errors.use_case)}
                placeholder="Describe the lead, appointment, or follow-up workflow."
                {...register("use_case")}
              />
              {errors.use_case ? (
                <p className="text-destructive text-sm">
                  {errors.use_case.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="demo-request-time">
                Preferred contact time (optional)
              </Label>
              <Input
                id="demo-request-time"
                placeholder="For example: weekday afternoons, Asia/Dhaka"
                autoComplete="off"
                {...register("preferred_time")}
              />
            </div>

            <div className="border-border/70 flex items-start gap-3 rounded-2xl border p-4">
              <input
                id="demo-request-consent"
                type="checkbox"
                className="border-input mt-1 h-4 w-4 rounded border"
                {...register("consent")}
              />
              <div className="space-y-1">
                <Label htmlFor="demo-request-consent" className="font-medium">
                  I agree to be contacted about this demo request. *
                </Label>
                {errors.consent ? (
                  <p className="text-destructive text-sm">
                    {errors.consent.message}
                  </p>
                ) : null}
              </div>
            </div>

            <TurnstileField
              action="demo-request"
              onTokenChange={handleTurnstileToken}
            />
            {isTurnstileRequired && !turnstileToken ? (
              <p className="text-muted-foreground text-sm" role="status">
                Complete the Cloudflare verification before submitting.
              </p>
            ) : null}

            {state === "error" ? (
              <div
                className="text-destructive space-y-3 rounded-2xl border border-current/20 px-4 py-3 text-sm"
                role="alert"
              >
                <p>
                  {serverMessage ?? "Something went wrong. Please try again."}
                </p>
                {fallbackMailtoHref ? (
                  <div className="space-y-2">
                    <p>
                      You can still request a demo directly at{" "}
                      {publicCompanyProfile.businessEmail}.
                    </p>
                    <Button asChild type="button" variant="secondary" size="sm">
                      <a href={fallbackMailtoHref}>Open email draft</a>
                    </Button>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="flex justify-end">
              <Button type="submit" disabled={submitDisabled}>
                {state === "submitting" ? "Submitting..." : "Request demo"}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
