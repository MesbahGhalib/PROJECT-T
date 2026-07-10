import { Bot, KeyRound, Server } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createPageMetadata } from "@/lib/metadata";

import { LumiEvaluationForm } from "./evaluation-form";

export const metadata = createPageMetadata({
  title: "Lumi Settings | WebMayestro",
  path: "/app/lumi",
  description: "Review secure Lumi provider configuration.",
  noIndex: true,
});

export default function LumiSettingsPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-foreground text-3xl font-semibold">
          Lumi provider settings
        </h1>
        <p className="text-muted-foreground mt-2 text-sm leading-6">
          Review the three server-side provider values. The API key is never
          displayed or stored in the browser or database.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <KeyRound className="size-5 text-sky-600" aria-hidden="true" />
            <CardTitle>API key</CardTitle>
            <CardDescription>Vercel encrypted Preview secret.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-medium">Managed in Vercel</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Bot className="size-5 text-sky-600" aria-hidden="true" />
            <CardTitle>Model name</CardTitle>
            <CardDescription>Approved Supabase profile value.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-medium break-all">
              nvidia/nemotron-3-super-120b-a12b
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Server className="size-5 text-sky-600" aria-hidden="true" />
            <CardTitle>Base URL</CardTitle>
            <CardDescription>Approved server-only endpoint.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm font-medium break-all">
              https://integrate.api.nvidia.com/v1
            </p>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Grounded Preview evaluation</CardTitle>
          <CardDescription>
            Runs only for an authenticated app user and only sends approved
            WebMayestro knowledge to the selected provider.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LumiEvaluationForm />
        </CardContent>
      </Card>
    </section>
  );
}
