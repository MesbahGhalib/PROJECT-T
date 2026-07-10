"use client";

import { useCallback, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { waitlistSchema, type WaitlistInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { submitWaitlist } from "@/app/actions";
import { TurnstileField } from "@/components/forms/turnstile-field";
import { publicCompanyProfile } from "@/config/company";

const isTurnstileRequired =
  process.env.NODE_ENV === "production" ||
  Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

function createWaitlistMailtoHref(input: WaitlistInput) {
  const subject = encodeURIComponent("[WebMayestro] Early access request");
  const body = encodeURIComponent(
    [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Business type: ${input.business_type}`,
      input.website ? `Website: ${input.website}` : null,
      "",
      input.message || "I would like early access to WebMayestro.",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return `mailto:${publicCompanyProfile.publicEmail}?subject=${subject}&body=${body}`;
}

export const WaitlistForm = () => {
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
    formState: { errors },
    reset,
    setValue,
  } = useForm<WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      name: "",
      email: "",
      business_type: "clinic",
      website: "",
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

  const onSubmit = async (data: WaitlistInput) => {
    setState("submitting");
    setServerMessage(null);
    setFallbackMailtoHref(null);
    if (isTurnstileRequired && !data.turnstileToken) {
      setState("error");
      setServerMessage("Complete the Cloudflare verification and try again.");
      return;
    }

    try {
      const result = await submitWaitlist(data);
      if (result.success) {
        setWasDuplicate(result.data.duplicate);
        setState("success");
        reset();
      } else {
        setState("error");
        setServerMessage(result.error);
        setFallbackMailtoHref(createWaitlistMailtoHref(data));
      }
    } catch (_e) {
      setState("error");
      setServerMessage("Something went wrong. Please try again.");
      setFallbackMailtoHref(createWaitlistMailtoHref(data));
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Request Early Access</CardTitle>
        <CardDescription>
          Join the waitlist to get early access to WebMayestro
        </CardDescription>
      </CardHeader>
      <CardContent>
        {state === "success" ? (
          <div className="py-8 text-center">
            <h3 className="mb-2 text-2xl font-bold">Thanks for joining!</h3>
            <p className="text-muted-foreground">
              {wasDuplicate
                ? "This request was already received; no duplicate record was created."
                : "Your request was stored. We'll be in touch using the email you provided."}
            </p>
          </div>
        ) : (
          <form
            id="waitlist-form"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            {/* Honeypot field */}
            <div className="sr-only">
              <Label htmlFor="honeypot">Leave this field empty</Label>
              <Input
                id="honeypot"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                {...register("honeypot")}
              />
            </div>
            <input type="hidden" {...register("turnstileToken")} />

            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                placeholder="Your name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-destructive text-sm">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                {...register("email")}
              />
              {errors.email && (
                <p className="text-destructive text-sm">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="business_type">Business Type *</Label>
              <select
                id="business_type"
                className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                {...register("business_type")}
              >
                <option value="clinic">Clinic</option>
                <option value="salon">Salon</option>
                <option value="coaching-center">Coaching Center</option>
                <option value="repair-shop">Repair Shop</option>
                <option value="real-estate">Real Estate</option>
                <option value="other">Other</option>
              </select>
              {errors.business_type && (
                <p className="text-destructive text-sm">
                  {errors.business_type.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Website (optional)</Label>
              <Input
                id="website"
                type="url"
                placeholder="https://yourbusiness.com"
                autoComplete="url"
                {...register("website")}
              />
              {errors.website && (
                <p className="text-destructive text-sm">
                  {errors.website.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message (optional)</Label>
              <Textarea
                id="message"
                placeholder="Tell us about your needs..."
                rows={4}
                {...register("message")}
              />
              {errors.message && (
                <p className="text-destructive text-sm">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex items-start space-x-3">
              <Checkbox id="consent" {...register("consent")} />
              <div className="grid gap-1.5 leading-none">
                <Label htmlFor="consent" className="text-sm font-normal">
                  I agree to be contacted about WebMayestro updates and early
                  access. *
                </Label>
                {errors.consent && (
                  <p className="text-destructive text-sm">
                    {errors.consent.message}
                  </p>
                )}
              </div>
            </div>

            <TurnstileField
              action="waitlist"
              onTokenChange={handleTurnstileToken}
            />
            {isTurnstileRequired && !turnstileToken ? (
              <p className="text-muted-foreground text-sm" role="status">
                Complete the Cloudflare verification before submitting.
              </p>
            ) : null}

            {state === "error" && (
              <div className="text-destructive space-y-3 text-sm" role="alert">
                <p>
                  {serverMessage ?? "Something went wrong. Please try again."}
                </p>
                {fallbackMailtoHref ? (
                  <div className="space-y-2">
                    <p>
                      You can still request access directly at{" "}
                      {publicCompanyProfile.publicEmail}.
                    </p>
                    <Button asChild type="button" variant="secondary" size="sm">
                      <a href={fallbackMailtoHref}>Open email draft</a>
                    </Button>
                  </div>
                ) : null}
              </div>
            )}
          </form>
        )}
      </CardContent>
      {state !== "success" && (
        <CardFooter className="flex justify-end">
          <Button type="submit" form="waitlist-form" disabled={submitDisabled}>
            {state === "submitting" ? "Submitting..." : "Join Waitlist"}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};
