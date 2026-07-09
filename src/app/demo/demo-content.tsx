"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InlineNotice } from "@/components/ui/inline-notice";
import { DemoForm, BookingForm } from "@/components/forms/DemoForm";
import { type DemoResponse } from "@/lib/demo-ai";
import { resetDemo } from "./actions";

const businessTypes = [
  { id: "clinic", label: "Clinic", icon: "🏥" },
  { id: "salon", label: "Salon", icon: "💇" },
  { id: "coaching-center", label: "Coaching Center", icon: "🎯" },
  { id: "repair-shop", label: "Repair Shop", icon: "🔧" },
  { id: "real-estate", label: "Real Estate", icon: "🏠" },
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
          <div className="w-full max-w-4xl">
            <h2 className="text-foreground mb-8 text-center text-3xl font-semibold">
              Select your business type
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {businessTypes.map((business) => (
                <button
                  key={business.id}
                  onClick={() => {
                    setSelectedBusinessType(business.id);
                    setStep("inquiry");
                  }}
                  className="border-border bg-card flex flex-col items-center gap-2 rounded-3xl border p-6 shadow-sm transition hover:border-sky-500/40 hover:shadow-md"
                >
                  <span className="text-5xl">{business.icon}</span>
                  <span className="text-foreground text-lg font-semibold">
                    {business.label}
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
