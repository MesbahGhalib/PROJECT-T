import Link from "next/link";

import { ForgotPasswordForm } from "@/app/auth/forgot-password/forgot-password-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Password Recovery | WebMayestro",
  path: "/auth/forgot-password",
  description: "Request a WebMayestro password recovery email.",
  noIndex: true,
});

export default function ForgotPasswordPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <Card>
        <CardHeader>
          <CardTitle>Reset your password</CardTitle>
          <CardDescription>
            Enter your account email and we will send a secure recovery link.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <ForgotPasswordForm />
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
