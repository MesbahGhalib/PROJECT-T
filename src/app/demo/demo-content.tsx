"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { InlineNotice } from "@/components/ui/inline-notice";
import { DemoForm, BookingForm } from "@/components/forms/DemoForm";
import {
  BusinessTypeLottieIcon,
  type BusinessTypeIconId,
} from "@/components/site/business-type-lottie-icon";
import { type DemoResponse } from "@/lib/demo-ai";
import { resetDemo } from "./actions";

const businessTypes: Array<{
  id: BusinessTypeIconId;
  label: string;
  detail: string;
}> = [
  {
    id: "clinic",
    label: "Clinic",
    detail: "Patient intake and visit requests",
  },
  {
    id: "salon",
    label: "Salon",
    detail: "Booking, reminders, and follow-up",
  },
  {
    id: "coaching-center",
    label: "Coaching Center",
    detail: "Lead qualification and session requests",
  },
  {
    id: "repair-shop",
    label: "Repair Shop",
    detail: "Service inquiries and job scheduling",
  },
  {
    id: "real-estate",
    label: "Real Estate",
    detail: "Buyer and seller inquiry capture",
  },
];

type Step = "select-business" | "inquiry" | "booking" | "success";

export function DemoContent({
  persistenceAvailable,
}: {
  persistenceAvailable: boolean;
}) {
  const [selectedBusinessType, setSelectedBusinessType] = useState<
    string | null
  >(null);
  const [step, setStep] = useState<Step>("select-business");
  const [demoResponse, setDemoResponse] = useState<
    (DemoResponse & { leadId: string }) | null
  >(null);
  const [resetting, setResetting] = useState(false);

  const handleReset = async () => {
    setResetting(true);
    await resetDemo();
    setStep("select-business");
    setSelectedBusinessType(null);
    setDemoResponse(null);
    setResetting(false);
  };

  return (
    <section className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      {!persistenceAvailable ? (
        <div className="mx-auto max-w-4xl">
          <InlineNotice
            title="Interactive demo setup required"
            variant="warning"
          >
            Durable demo storage is not configured for this deployment. The
            workflow is paused to prevent temporary records from being lost
            between steps. Configure Supabase and apply the included migrations
            before using the production demo.
          </InlineNotice>
        </div>
      ) : null}
      <div className="flex justify-center">
        {persistenceAvailable && step === "select-business" && (
          <div className="w-full max-w-5xl">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <h2 className="text-foreground text-3xl font-semibold">
                Select your business type
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-6 sm:text-base">
                Pick the closest workflow and Lumi will generate a relevant
                intake, booking, and follow-up demo.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {businessTypes.map((business) => (
                <button
                  key={business.id}
                  onClick={() => {
                    setSelectedBusinessType(business.id);
                    setStep("inquiry");
                  }}
                  className="border-border/80 bg-card/80 group flex min-h-48 flex-col items-center justify-center rounded-3xl border p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/5 hover:shadow-lg hover:shadow-sky-950/20 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:outline-none sm:p-6 lg:col-span-2 [&:nth-last-child(2)]:lg:col-start-2"
                >
                  <BusinessTypeLottieIcon type={business.id} />
                  <span className="text-foreground mt-3 text-lg font-semibold">
                    {business.label}
                  </span>
                  <span className="text-muted-foreground mt-2 max-w-48 text-sm leading-5">
                    {business.detail}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "inquiry" && selectedBusinessType && (
          <DemoForm
            businessType={selectedBusinessType}
            onSuccess={(data) => {
              setDemoResponse(data);
              setStep("booking");
            }}
          />
        )}

        {step === "booking" && demoResponse && (
          <BookingForm
            leadId={demoResponse.leadId}
            appointmentTypes={demoResponse.appointmentTypes}
            serviceOptions={demoResponse.serviceOptions}
            onSuccess={() => setStep("success")}
          />
        )}

        {step === "success" && (
          <div className="w-full max-w-2xl py-16 text-center">
            <h2 className="text-foreground mb-4 text-4xl font-bold">
              Demo Complete!
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Thanks for trying out WebMayestro! Check out the demo dashboard to
              see your data in action.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/dashboard-demo">
                  View Demo Dashboard
                  <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                onClick={handleReset}
                variant="secondary"
                size="lg"
                disabled={resetting}
              >
                {resetting ? "Resetting..." : "Try Another Demo"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
