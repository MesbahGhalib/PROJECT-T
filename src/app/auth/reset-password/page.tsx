import Link from "next/link";

import { ResetPasswordForm } from "@/app/auth/reset-password/reset-password-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Choose New Password | WebMayestro",
  path: "/auth/reset-password",
  description: "Securely update your WebMayestro account password.",
  noIndex: true,
});

export default function ResetPasswordPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Choose a new password</CardTitle>
          <CardDescription>
            Set a new password for your WebMayestro account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <ResetPasswordForm />
          <Link
            href="/login"
            className="text-muted-foreground text-sm underline underline-offset-4"
          >
            Back to sign in
          </Link>
        </CardContent>
      </Card>
    </section>
  );
}
