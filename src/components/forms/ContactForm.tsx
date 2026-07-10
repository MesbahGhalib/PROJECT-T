"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { submitContactMessage } from "@/app/actions";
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
import {
  contactMessageSchema,
  type ContactMessageInput,
} from "@/lib/validations";

const isTurnstileRequired =
  process.env.NODE_ENV === "production" ||
  Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

function createContactMailtoHref(input: ContactMessageInput) {
  const subject = encodeURIComponent(`[WebMayestro] ${input.subject}`);
  const body = encodeURIComponent(
    [`Name: ${input.name}`, `Email: ${input.email}`, "", input.message].join(
      "\n",
    ),
  );

  return `mailto:${publicCompanyProfile.publicEmail}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  const [state, setState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string | null>(null);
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
  } = useForm<ContactMessageInput>({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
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

  const onSubmit = async (data: ContactMessageInput) => {
    setState("submitting");
    setServerError(null);
    setFallbackMailtoHref(null);
    if (isTurnstileRequired && !data.turnstileToken) {
      setState("error");
      setServerError("Complete the Cloudflare verification and try again.");
      setFallbackMailtoHref(createContactMailtoHref(data));
      return;
    }

    try {
      const result = await submitContactMessage(data);

      if (result.success) {
        setWasDuplicate(result.data.duplicate);
        setState("success");
        reset();
        return;
      }

      setState("error");
      setServerError(result.error);
      setFallbackMailtoHref(createContactMailtoHref(data));
    } catch (_error) {
      setState("error");
      setServerError("Something went wrong. Please try again.");
      setFallbackMailtoHref(createContactMailtoHref(data));
    }
  };

  return (
    <Card className="border-border/80 bg-card/95 rounded-[2rem] border shadow-sm">
      <CardHeader>
        <CardTitle>Send a message</CardTitle>
        <CardDescription>
          Ask about early access, the demo workflow, or your service-business
          use case.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {state === "success" ? (
          <div className="space-y-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
            <h2 className="text-lg font-semibold">Message received</h2>
            <p className="text-sm leading-7">
              {wasDuplicate
                ? "This message was already received; no duplicate record was created."
                : "Thanks for contacting WebMayestro. Your message was stored, and a reply will go to the email address you provided."}
            </p>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setState("idle")}
            >
              Send another message
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
            noValidate
          >
            <div className="sr-only">
              <Label htmlFor="contact-honeypot">Leave this field empty</Label>
              <Input
                id="contact-honeypot"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                {...register("honeypot")}
              />
            </div>
            <input type="hidden" {...register("turnstileToken")} />

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact-name">Name *</Label>
                <Input
                  id="contact-name"
                  placeholder="Your name"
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
                <Label htmlFor="contact-email">Email *</Label>
                <Input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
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

            <div className="space-y-2">
              <Label htmlFor="contact-subject">Subject *</Label>
              <Input
                id="contact-subject"
                placeholder="How can WebMayestro help?"
                autoComplete="off"
                aria-invalid={Boolean(errors.subject)}
                {...register("subject")}
              />
              {errors.subject ? (
                <p className="text-destructive text-sm">
                  {errors.subject.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-message">Message *</Label>
              <Textarea
                id="contact-message"
                rows={6}
                placeholder="Tell us about your workflow, goals, or questions."
                autoComplete="off"
                aria-invalid={Boolean(errors.message)}
                {...register("message")}
              />
              {errors.message ? (
                <p className="text-destructive text-sm">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            <div className="border-border/70 flex items-start gap-3 rounded-2xl border p-4">
              <input
                id="contact-consent"
                type="checkbox"
                className="border-input mt-1 h-4 w-4 rounded border"
                {...register("consent")}
              />
              <div className="space-y-1">
                <Label htmlFor="contact-consent" className="font-medium">
                  I agree to be contacted about WebMayestro and my request. *
                </Label>
                <p className="text-muted-foreground text-sm leading-6">
                  Please do not include passwords, payment data, medical
                  records, or other sensitive information.
                </p>
                {errors.consent ? (
                  <p className="text-destructive text-sm">
                    {errors.consent.message}
                  </p>
                ) : null}
              </div>
            </div>

            <TurnstileField
              action="contact"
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
                  {serverError ?? "Something went wrong. Please try again."}
                </p>
                {fallbackMailtoHref ? (
                  <div className="space-y-2">
                    <p>
                      You can still contact WebMayestro directly at{" "}
                      {publicCompanyProfile.publicEmail}.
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
                {state === "submitting" ? "Sending..." : "Send message"}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
