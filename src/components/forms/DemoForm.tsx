"use client";

import { bookDemoAppointment, submitDemoInquiry } from "@/app/demo/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateAppointmentSlots } from "@/lib/appointment-slots";
import { type DemoResponse } from "@/lib/demo-ai";
import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Send Inquiry"}
    </Button>
  );
}

function BookButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Booking..." : "Book Appointment"}
    </Button>
  );
}

interface DemoFormProps {
  businessType: string;
  onSuccess?: (data: DemoResponse & { leadId: string }) => void;
}

export function DemoForm({ businessType, onSuccess }: DemoFormProps) {
  const [state, formAction] = useActionState(submitDemoInquiry, null);

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Send an Inquiry</CardTitle>
        <CardDescription>
          Try out our AI front desk by sending a sample inquiry.
        </CardDescription>
      </CardHeader>
      {state?.success === true ? (
        <CardContent>
          <div className="py-8 text-center">
            <h3 className="mb-2 text-2xl font-bold">Inquiry Sent!</h3>
            <p className="text-muted-foreground mb-6">
              Here's our front desk response:
            </p>
            <div className="bg-muted/30 rounded-lg border p-4 text-left">
              <p className="whitespace-pre-line">
                {state.data?.response.responseMessage}
              </p>
            </div>
            {onSuccess && (
              <div className="mt-6">
                <Button
                  onClick={() =>
                    onSuccess({
                      ...state.data!.response,
                      leadId: state.data!.leadId,
                    })
                  }
                >
                  Book an Appointment
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      ) : (
        <form action={formAction}>
          <CardContent className="space-y-6">
            <div className="sr-only">
              <Label htmlFor="inquiry-honeypot">Leave empty</Label>
              <Input id="inquiry-honeypot" name="honeypot" />
            </div>

            <input type="hidden" name="businessType" value={businessType} />

            <div className="space-y-2">
              <Label htmlFor="customerName">Your Name *</Label>
              <Input
                id="customerName"
                name="customerName"
                placeholder="John Doe"
              />
              {state?.fieldErrors?.customerName && (
                <p className="text-destructive text-sm">
                  {Array.isArray(state.fieldErrors.customerName)
                    ? state.fieldErrors.customerName[0]
                    : state.fieldErrors.customerName}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="demo-email">Email (optional)</Label>
                <Input
                  id="demo-email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="demo-phone">Phone (optional)</Label>
                <Input
                  id="demo-phone"
                  name="phone"
                  placeholder="555-123-4567"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="demo-message">Your Inquiry *</Label>
              <Textarea
                id="demo-message"
                name="message"
                placeholder="Tell us what you're looking for..."
                rows={4}
              />
              {state?.fieldErrors?.message && (
                <p className="text-destructive text-sm">
                  {Array.isArray(state.fieldErrors.message)
                    ? state.fieldErrors.message[0]
                    : state.fieldErrors.message}
                </p>
              )}
            </div>

            {state?.success === false && (
              <div className="text-destructive text-sm">{state.error}</div>
            )}
          </CardContent>
          <CardFooter className="flex justify-end">
            <SubmitButton />
          </CardFooter>
        </form>
      )}
    </Card>
  );
}

interface BookingFormProps {
  leadId: string;
  appointmentTypes: string[];
  serviceOptions: string[];
  onSuccess?: () => void;
}

export function BookingForm({
  leadId,
  appointmentTypes,
  serviceOptions,
  onSuccess,
}: BookingFormProps) {
  const [state, formAction] = useActionState(bookDemoAppointment, null);
  const slots = generateAppointmentSlots();

  // Group slots by date for better UI
  const slotsByDate: Record<string, { time: string }[]> = {};
  for (const slot of slots) {
    if (!slotsByDate[slot.date]) {
      slotsByDate[slot.date] = [];
    }
    slotsByDate[slot.date].push({ time: slot.time });
  }

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  if (state?.success === true) {
    return (
      <Card className="w-full max-w-2xl">
        <CardContent className="pt-6">
          <div className="py-8 text-center">
            <h3 className="mb-2 text-2xl font-bold">Appointment Booked!</h3>
            <p className="text-muted-foreground mb-6">
              Here's your follow-up message:
            </p>
            <div className="bg-muted/30 rounded-lg border p-4 text-left">
              <p className="whitespace-pre-line">
                {state.data?.followup.message}
              </p>
            </div>
            {onSuccess && (
              <div className="mt-6">
                <Button onClick={onSuccess}>View Demo Dashboard</Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Book Your Appointment</CardTitle>
        <CardDescription>
          Choose an appointment type, service, and time that works for you.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-6">
          <div className="sr-only">
            <Label htmlFor="booking-honeypot">Leave empty</Label>
            <Input id="booking-honeypot" name="honeypot" />
          </div>
          <input type="hidden" name="leadId" value={leadId} />

          <div className="space-y-2">
            <Label htmlFor="appointment-type">Appointment Type *</Label>
            <select
              id="appointment-type"
              name="appointmentType"
              className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              required
            >
              {appointmentTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service">Service Provider *</Label>
            <select
              id="service"
              name="service"
              className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              required
            >
              {serviceOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <Label>Select a Date & Time *</Label>
            <input
              type="hidden"
              name="appointmentDate"
              value={selectedDate ?? ""}
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {Object.entries(slotsByDate).map(([date, times]) => (
                <div
                  key={date}
                  className={`rounded-lg border p-4 transition ${
                    selectedDate === date
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  }`}
                >
                  <button
                    type="button"
                    className="mb-2 w-full rounded text-left font-semibold focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                    onClick={() => setSelectedDate(date)}
                    aria-expanded={selectedDate === date}
                  >
                    {new Date(`${date}T12:00:00`).toLocaleDateString(
                      undefined,
                      {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </button>
                  {selectedDate === date && (
                    <div className="grid grid-cols-3 gap-2">
                      {times.map(({ time }) => (
                        <label
                          key={time}
                          className="hover:bg-muted flex cursor-pointer items-center gap-2 rounded-md border p-2 text-sm"
                        >
                          <input
                            type="radio"
                            name="appointmentTime"
                            value={time}
                            required
                            className="mr-1"
                          />
                          {time}
                        </label>
                      ))}
                    </div>
                  )}
                  {selectedDate !== date && (
                    <p className="text-muted-foreground text-sm">
                      {times.length} slots available
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {state?.success === false && (
            <div className="text-destructive text-sm">{state.error}</div>
          )}
        </CardContent>
        <CardFooter className="flex justify-end">
          <BookButton />
        </CardFooter>
      </form>
    </Card>
  );
}
